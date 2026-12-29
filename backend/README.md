# VibeLearn 网页微信登录

仅使用微信开放平台的网站应用。云函数 wechatLogin 通过 HTTPS 路由 /wechat-login 接收表单 POST，GitHub Pages 上的 wechat.html 负责清理回调地址并回到原课程。正式回调地址为 https://carsoncff.github.io/VibeLearn/wechat.html 。更换域名时同步更新云函数中的 origin 和 redirect、浏览器端的返回路径检查和开放平台登记信息。

微信网站应用审核通过并获得网站微信登录权限后，在 CloudBase 的 wechatLogin 函数环境变量中配置 WX_APP_ID 和 WX_APP_SECRET。不要提交密钥，更新函数时保留已有变量。云函数使用 Nodejs24.11，入口 index.main，无第三方依赖。密钥轮换会让已有会话失效。

执行 node --test backend/wechat.test.js 进行离线检查。正式开放前在测试构建中启用 assets/account.js 的 enabled，真实测试首次扫码、取消授权、回到课程、刷新与退出，再开启正式开关。默认保持关闭，未获授权时不限制课程。站点和源码均公开，前端单元限制仅用于站内引导。

仅使用微信返回的应用内标识生成固定的学习身份，不读取昵称、头像或手机号。没有在数据库建立个人资料，也不保存微信令牌。课程会话只在浏览器当前标签页的 sessionStorage 中保存，两小时到期。退出清除本地会话，已复制的有效凭证到期前仍可验证。该凭证仅用于当前公开课程入口，不应用于私人数据或付费权益。
