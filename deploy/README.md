# 自动部署指南

## 服务器信息
- **IP**: 8.163.58.189
- **系统**: CentOS 7.9 64位
- **域名**: www.zlzyhb.com
- **部署方式**: 多站点共存（现有网站 + 新网站）

## 部署架构

```
用户访问 www.zlzyhb.com
         ↓
    Nginx (80端口)
         ↓
    ┌─────────────────┐
    │  根据域名路由    │
    └─────────────────┘
         ↓
   /var/www/html/zlzyhb (前端)
         ↓
   127.0.0.1:3001 (后端API)
```

## 快速开始

### 第一步：在服务器上执行初始化脚本

```bash
# 登录服务器
ssh root@8.163.58.189

# 上传 setup-server.sh 到服务器，然后执行：
bash setup-server.sh
```

### 第二步：配置Git仓库

```bash
# 进入项目目录
cd /var/www/zlzyhb-website

# 初始化Git仓库（如果没有）
git init
git add .
git commit -m "Initial commit"

# 推送到GitHub/GitLab
git remote add origin [你的仓库地址]
git push -u origin main
```

### 第三步：运行部署

```bash
# 在服务器上执行
/var/www/zlzyhb-website/deploy.sh
```

### 第四步：配置域名解析

在域名注册商后台，将 `www.zlzyhb.com` 的A记录指向 `8.163.58.189`

### 第五步：申请SSL证书（HTTPS）

```bash
# 安装Certbot
yum install -y certbot python3-certbot-nginx

# 申请证书
certbot --nginx -d www.zlzyhb.com -d zlzyhb.com

# 自动续期测试
certbot renew --dry-run
```

## 目录结构

```
/var/www/
├── html/
│   └── zlzyhb/          # 前端构建文件
│       ├── index.html
│       └── assets/
└── zlzyhb-website/      # 应用根目录
    ├── client/          # 前端源码
    ├── server/          # 后端源码
    ├── uploads/         # 上传文件
    ├── logs/            # 日志文件
    ├── deploy.sh        # 部署脚本
    └── ecosystem.config.js  # PM2配置
```

## 常用命令

```bash
# 查看后端日志
pm2 logs zlzyhb-api

# 重启后端服务
pm2 restart zlzyhb-api

# 查看服务状态
pm2 status

# 手动部署
/var/www/zlzyhb-website/deploy.sh

# 重启Nginx
systemctl reload nginx

# 查看Nginx错误日志
tail -f /var/log/nginx/zlzyhb-error.log
```

## GitHub Actions自动部署

已配置 `.github/workflows/deploy.yml`，需要在GitHub仓库设置以下Secrets：

| Secret | 说明 |
|--------|------|
| `SERVER_HOST` | 8.163.58.189 |
| `SERVER_USER` | root |
| `SSH_PRIVATE_KEY` | 服务器SSH私钥 |
| `SERVER_PORT` | 22 |

### 配置SSH密钥

```bash
# 在服务器上生成密钥（如果没有）
ssh-keygen -t rsa -b 4096 -C "deploy@zlzyhb.com"

# 查看公钥
cat ~/.ssh/id_rsa.pub >> ~/.ssh/authorized_keys

# 查看私钥（复制到GitHub Secrets）
cat ~/.ssh/id_rsa
```

## 注意事项

1. **现有网站不受影响** - Nginx配置使用域名区分，现有网站保持原样
2. **数据库** - SQLite文件位于 `server/data/database.sqlite`，会自动创建
3. **上传文件** - 上传的图片保存在 `uploads/` 目录
4. **防火墙** - 脚本会自动开放80/443端口
5. **密码安全** - 部署完成后建议修改服务器root密码

## 故障排查

### 网站无法访问
```bash
# 检查Nginx状态
systemctl status nginx

# 检查后端服务
pm2 status
pm2 logs zlzyhb-api

# 检查端口监听
netstat -tlnp | grep 3001
```

### 域名解析问题
```bash
# 检查域名解析
dig www.zlzyhb.com

# 本地hosts测试（在本地电脑）
# 添加: 8.163.58.189 www.zlzyhb.com
```

### 权限问题
```bash
# 修复目录权限
chown -R root:root /var/www/zlzyhb-website
chmod -R 755 /var/www/zlzyhb-website
```
