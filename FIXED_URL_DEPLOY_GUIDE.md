# 固定网址部署说明

## 交付目标

把 `app/` 目录作为网站根目录部署到 HTTPS 固定网址。

部署完成后，手机打开：

```text
https://你的域名/mobile-install.html
```

或直接打开：

```text
https://你的域名/index.html?app=mobile
```

## 推荐平台

优先推荐 Cloudflare Pages、Netlify、Vercel、GitHub Pages、宝塔/Nginx 静态站点。

## 上传内容

上传 `app/` 目录里的全部文件。不要只上传 `index.html`，因为手机应用需要这些文件：

- `manifest.webmanifest`
- `sw.js`
- `pwa-register.js`
- `icons/`
- `_headers`
- `_redirects`
- `vercel.json`

## 平台设置

如果平台问构建命令：

```text
留空
```

如果平台问输出目录：

```text
.
```

如果平台要求从项目根目录部署，则把 `app/` 目录内容作为网站根目录上传。

## 正式使用

1. 手机打开固定网址。
2. 点“打开工作台”即可使用。
3. iPhone/iPad 用 Safari 点分享按钮，选择“添加到主屏幕”。
4. 安卓用 Chrome/Edge 菜单选择“安装应用”或“添加到主屏幕”。

## 我继续部署时需要的信息

任选一种给我：

- Cloudflare 账号登录权限或 Pages 项目权限。
- Vercel/Netlify/GitHub 账号权限。
- 服务器 SSH/SFTP/宝塔面板地址、账号、密码。
- 已备案/可用域名的 DNS 管理权限。
