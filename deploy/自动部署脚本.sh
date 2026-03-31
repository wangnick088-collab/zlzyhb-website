#!/bin/bash
# 湛蓝之源网站 - 服务器自动部署脚本
# 在阿里云服务器 CentOS 7.9 上执行
# 执行方式：bash 自动部署脚本.sh

set -e  # 遇到错误立即退出

echo "=========================================="
echo "  湛蓝之源网站自动部署脚本"
echo "=========================================="
echo ""
echo "服务器: 8.163.58.189"
echo "域名: www.zlzyhb.com"
echo ""

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 检查是否root用户
if [ "$EUID" -ne 0 ]; then 
    echo -e "${RED}[错误] 请使用root用户执行此脚本${NC}"
    exit 1
fi

echo -e "${GREEN}[1/8] 检查系统环境...${NC}"
# 检查系统版本
cat /etc/redhat-release

# 检查网络
echo "测试网络连接..."
ping -c 1 www.baidu.com > /dev/null 2>&1 && echo -e "${GREEN}网络正常${NC}" || echo -e "${YELLOW}警告：网络可能受限${NC}"

echo ""
echo -e "${GREEN}[2/8] 安装基础工具...${NC}"
yum update -y
yum install -y curl wget git vim

echo ""
echo -e "${GREEN}[3/8] 安装Node.js 18...${NC}"
if command -v node &> /dev/null; then
    echo "Node.js已安装: $(node --version)"
else
    curl -fsSL https://rpm.nodesource.com/setup_18.x | bash -
    yum install -y nodejs
    echo -e "${GREEN}Node.js安装完成: $(node --version)${NC}"
fi

echo ""
echo -e "${GREEN}[4/8] 安装PM2...${NC}"
if command -v pm2 &> /dev/null; then
    echo "PM2已安装: $(pm2 --version)"
else
    npm install -g pm2
    echo -e "${GREEN}PM2安装完成${NC}"
fi

echo ""
echo -e "${GREEN}[5/8] 安装Nginx...${NC}"
if command -v nginx &> /dev/null; then
    echo "Nginx已安装: $(nginx -v 2>&1)"
    systemctl start nginx
    systemctl enable nginx
else
    yum install -y epel-release
    yum install -y nginx
    systemctl start nginx
    systemctl enable nginx
    echo -e "${GREEN}Nginx安装并启动完成${NC}"
fi

echo ""
echo -e "${GREEN}[6/8] 配置防火墙...${NC}"
firewall-cmd --permanent --add-service=http 2>/dev/null || true
firewall-cmd --permanent --add-service=https 2>/dev/null || true
firewall-cmd --reload 2>/dev/null || true
echo -e "${GREEN}防火墙配置完成${NC}"

echo ""
echo -e "${GREEN}[7/8] 创建网站目录...${NC}"
mkdir -p /var/www/zlzyhb-website
mkdir -p /var/www/zlzyhb-website/server/uploads
chmod -R 755 /var/www/zlzyhb-website
chown -R nginx:nginx /var/www/zlzyhb-website 2>/dev/null || chown -R root:root /var/www/zlzyhb-website
echo -e "${GREEN}目录创建完成${NC}"

echo ""
echo -e "${GREEN}[8/8] 配置Nginx站点...${NC}"

# 备份现有配置
if [ -f /etc/nginx/conf.d/zlzyhb.conf ]; then
    cp /etc/nginx/conf.d/zlzyhb.conf /etc/nginx/conf.d/zlzyhb.conf.backup.$(date +%Y%m%d%H%M%S)
fi

# 创建Nginx配置
cat > /etc/nginx/conf.d/zlzyhb.conf << 'EOF'
# 湛蓝之源环保网站配置
server {
    listen 80;
    server_name www.zlzyhb.com zlzyhb.com 8.163.58.189;
    
    # 日志
    access_log /var/log/nginx/zlzyhb-access.log;
    error_log /var/log/nginx/zlzyhb-error.log;
    
    # 前端静态文件
    location / {
        root /usr/share/nginx/html/zlzyhb;
        index index.html;
        try_files $uri $uri/ /index.html;
    }
    
    # 后端API代理
    location /api/ {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
    
    # 上传文件
    location /uploads/ {
        alias /var/www/zlzyhb-website/server/uploads/;
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
    
    # Gzip压缩
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;
}
EOF

# 测试Nginx配置
nginx -t && echo -e "${GREEN}Nginx配置测试通过${NC}" || echo -e "${RED}Nginx配置有误${NC}"

# 重启Nginx
systemctl restart nginx
echo -e "${GREEN}Nginx重启完成${NC}"

echo ""
echo "=========================================="
echo -e "${GREEN}  环境初始化完成！${NC}"
echo "=========================================="
echo ""
echo "接下来请执行以下步骤："
echo ""
echo -e "${YELLOW}步骤1：上传代码到服务器${NC}"
echo "  1. 确保代码已推送到GitHub"
echo "  2. 在服务器执行："
echo "     cd /var/www/zlzyhb-website"
echo "     git clone https://github.com/你的用户名/zlzyhb-website.git ."
echo ""
echo -e "${YELLOW}步骤2：部署后端${NC}"
echo "     cd /var/www/zlzyhb-website/server"
echo "     npm install"
echo "     pm2 start app.js --name zlzyhb-api"
echo ""
echo -e "${YELLOW}步骤3：部署前端${NC}"
echo "     cd /var/www/zlzyhb-website/client"
echo "     npm install"
echo "     npm run build"
echo "     cp -r dist /usr/share/nginx/html/zlzyhb"
echo ""
echo -e "${YELLOW}步骤4：验证部署${NC}"
echo "     访问 http://8.163.58.189 查看网站"
echo ""
echo "=========================================="
