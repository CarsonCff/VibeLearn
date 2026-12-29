-- Replace the marker with the SHA-256 hex digest of a random function-only key.
begin;
create schema if not exists vl_private;
revoke all on schema vl_private from public, anon, authenticated;
create table if not exists vl_private.users(
 username text primary key check(username ~ '^[a-z][a-z0-9_]{3,19}$'),
 salt text not null, digest text not null, created_at timestamptz default now());
create table if not exists vl_private.sessions(
 sid text primary key, username text references vl_private.users not null, expires timestamptz not null);
create index if not exists vl_expiry on vl_private.sessions(expires);
create table if not exists vl_private.throttles(
 bucket text primary key, hits integer not null, until_at timestamptz not null);
-- 每个账号每个科目一张订单。claimed_at 记第一次点“我已付款”的时间，24 小时内先开通，核对后长期有效。
create table if not exists vl_private.orders(
 code text primary key, username text references vl_private.users not null,
 subject text not null check(subject in ('yuwen','math','english')),
 status text not null default 'new' check(status in ('new','claimed','paid','rejected')),
 created_at timestamptz not null default now(), claimed_at timestamptz, unique(username,subject));
-- 网页上收到的建议。不登录也能提，username 可为空。done 表示已处理，不再列出。
create table if not exists vl_private.suggestions(
 id int generated always as identity primary key, username text references vl_private.users,
 page text not null, body text not null, created_at timestamptz not null default now(), done boolean not null default false);
revoke all on all tables in schema vl_private from public, anon, authenticated;
create or replace function public.vl_account(payload jsonb) returns jsonb
language plpgsql security definer set search_path=pg_catalog,vl_private as $fn$
declare
 op text :=payload->>'op';
 u text :=payload->>'name';
 s text :=payload->>'sid';
 n int;
 rec record;
 b text;
 fresh boolean :=false;
begin
 if encode(sha256(convert_to(coalesce(payload->>'key',''),'UTF8')),'hex') <> '__KEY_HASH__' then
   raise insufficient_privilege;
 end if;
 if op in ('begin','suggest') then
   delete from throttles where until_at<=now();
   delete from sessions where expires<=now();
   foreach b in array case when op='begin' then array['all','client:'||(payload->>'client'),'user:'||u]
     else array['tip:'||(payload->>'client'),'tips'] end loop
     insert into throttles values(b,1,now()+case b when 'all' then interval '1 minute' when 'tips' then interval '1 day' else interval '10 minutes' end)
     on conflict(bucket) do update set hits=throttles.hits+1 returning hits into n;
     if n>(case when b='all' then 150 when b='tips' then 500 when b like 'client:%' then 45 else 10 end) then
       return '{"limited":true}'::jsonb;
     end if;
   end loop;
   -- 每天前 30 条发邮件，再多只存不发，免得邮箱被刷屏
   if op='suggest' then
     insert into suggestions(username,page,body)
       values((select username from sessions where sid=s),payload->>'page',payload->>'text') returning username into u;
     return jsonb_build_object('name',u,'mail',n<=30);
   end if;
   select salt,digest into rec from users where username=u;
   return jsonb_build_object('salt',rec.salt,'digest',rec.digest);
 elsif op in ('register','login') then
   if op='register' then
     insert into users(username,salt,digest) values(u,payload->>'salt',payload->>'digest')
       on conflict do nothing;
     if not found then return '{"rejected":true}'::jsonb; end if;
   elsif not exists(select 1 from users where username=u and digest=payload->>'digest') then
     return '{"rejected":true}'::jsonb;
   end if;
   delete from throttles where bucket='user:'||u;
   insert into sessions values(s,u,now()+interval '2 hours');
 elsif op='logout' then
   delete from sessions where sid=s;
   return '{"ok":true}'::jsonb;
 elsif op in ('order','claim','orders','review','suggestions','resolve') then
   select username into u from sessions where sid=s and expires>now();
   if u is null then return '{}'::jsonb; end if;
   if op not in ('order','claim') and u is distinct from payload->>'admin' then
     return '{"denied":true}'::jsonb;
   end if;
   if op='order' then
     insert into orders(code,username,subject)
       values(lpad(floor(random()*1000000)::int::text,6,'0'),u,payload->>'subject') on conflict do nothing;
   elsif op='claim' then
     update orders set status='claimed',claimed_at=coalesce(claimed_at,now())
       where username=u and subject=payload->>'subject' and status in ('new','rejected');
     fresh:=found;
   elsif op in ('suggestions','resolve') then
     update suggestions set done=true where op='resolve' and id=(payload->>'id')::int;
     return jsonb_build_object('list',(select coalesce(jsonb_agg(t),'[]') from (
       select id,username as name,page,body,floor(extract(epoch from created_at)*1000) as at
       from suggestions where not done order by id desc limit 200) t));
   else
     if op='review' then
       update orders set status=payload->>'status' where code=payload->>'code' and status<>'new';
     end if;
     return jsonb_build_object('list',(select coalesce(jsonb_agg(o),'[]') from (
       select code,username as name,subject,status,floor(extract(epoch from claimed_at)*1000) as at
       from orders where status<>'new' order by status='claimed' desc,claimed_at desc limit 200) o));
   end if;
 elsif op is distinct from 'verify' then
   raise invalid_parameter_value;
 end if;
 select username,expires into rec from sessions where sid=s and expires>now();
 return jsonb_build_object('name',rec.username,'expires',floor(extract(epoch from rec.expires)*1000),
   'fresh',fresh,'admin',rec.username is not distinct from payload->>'admin',
   'orders',(select coalesce(jsonb_object_agg(subject,jsonb_build_object('code',code,'status',status,
     'open',status='paid' or (status='claimed' and claimed_at>now()-interval '24 hours'))),'{}')
     from orders where username=rec.username));
end
$fn$;
revoke all on function public.vl_account(jsonb) from public, authenticated;
grant execute on function public.vl_account(jsonb) to anon;
notify pgrst, 'reload schema';
commit;
