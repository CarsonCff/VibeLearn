# VibeLearn 网页账号

GitHub Pages 负责课件和表单。用户名账号由上海 CloudBase 环境中的 webAccount 云函数及 PostgreSQL 的 vl_private 架构管理。没有启用邮箱、手机号、微信或密码找回。请使用昵称，不要在用户名中填写个人信息。学习记录仍由原课程保存在本机。

- 入口脚本为 assets/account.js。游客可访问每册前半部分，奇数向上取整。课程源码是公开的，限制仅用于站内入口。
- 云函数使用 Nodejs24.11，入口 index.main，通过 HTTPS 路由 /web-account 接收表单 POST。只允许 https://carsoncff.github.io 读取跨域响应。更换域名时需同步更新允许来源。
- 部署时在云函数环境变量中保存 VL_PUB（Publishable Key）及 VL_AUTH（32 个随机字节转成十六进制）。将 VL_AUTH 文本的 SHA-256 小写十六进制摘要替换 webAccount.sql 的 __KEY_HASH__ 后执行 SQL。不要把真实配置或用户凭据提交到仓库。轮换时同步更新数据库摘要与函数变量。
- 服务端使用随机盐和 scrypt 存储密码摘要，随机会话凭据有效期两小时。前端仅使用 sessionStorage，退出会在数据库注销当前会话。数据库只保存会话摘要。注册及登录按用户名、来源和总量限流。过期记录在下次登录或注册请求时清理。
- 付 1 元解锁一个科目（语文、数学、英语）的全部年级和单元。使用个人收款码，系统收不到到账通知，需要人工核对：用户按订单号备注付款并点“我已付款”，先开通 24 小时；管理员在“我的账号 → 核对付款”里点“已收到”后长期有效，点“没收到”则收回。收回后再次提交不会重新获得 24 小时。
- 收款码放在 assets/pay/wechat.png 和 assets/pay/alipay.png，只放一个也可以。
- 有人点“我已付款”时会发邮件提醒，用自己的邮箱发给自己。云函数环境变量 VL_MAIL_USER 填邮箱地址，VL_MAIL_PASS 填邮箱设置里生成的 SMTP 授权码（不是登录密码）。QQ、163、126 邮箱不用再配；其他邮箱另设 VL_MAIL_HOST。不设则不发。部署时要安装 package.json 里的依赖。云函数超时时间保持 15 秒即可。
- 管理员由云函数环境变量 VL_ADMIN 指定（小写用户名）。先注册好这个用户名，再设置变量。
- 更新时先执行 webAccount.sql（可重复执行，不会清空账号），再更新云函数，最后发布网页。
- 首次测试前先在 backend/webAccount 里执行 npm ci。测试命令为 node --test backend/*.test.js。微信网站应用暂未启用，旧回调仅为后续接入保留。
