#!/bin/bash
# 服务器部署脚本 - 湛蓝之源智慧水务网站
# 适用于阿里云ECS CentOS 7.9

set -e

echo "=========================================="
echo "  湛蓝之源智慧水务网站 - 服务器部署脚本"
echo "=========================================="

# 配置
DOMAIN="www.zlzyhb.com"
SERVER_IP="8.163.58.189"
APP_DIR="/var/www/zlzyhb-website"
BACKEND_PORT="3001"

# 颜色输出
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

log_info() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

log_warn() {
    echo -e "${YELLOW}[WARN]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# 1. 检查是否为root用户
if [ "$EUID" -ne 0 ]; then
    log_error "请使用root用户运行此脚本"
    exit 1
fi

# 2. 安装必要软件
log_info "安装必要软件..."
yum update -y
yum install -y nginx git curl wget vim

# 3. 安装Node.js 18
log_info "安装Node.js 18..."
if ! command -v node &> /dev/null || [ "$(node -v | cut -d'v' -f2 | cut -d'.' -f1)" != "18" ]; then
    curl -fsSL https://rpm.nodesource.com/setup_18.x | bash -
    yum install -y nodejs
fi
node -v
npm -v

# 4. 安装PM2
log_info "安装PM2..."
if ! command -v pm2 &> /dev/null; then
    npm install -g pm2
fi
pm2 --version

# 5. 创建应用目录
log_info "创建应用目录..."
mkdir -p $APP_DIR
mkdir -p $APP_DIR/uploads
mkdir -p /var/www/html/zlzyhb

# 6. 配置Nginx多站点
log_info "配置Nginx..."

cat > /etc/nginx/conf.d/zlzyhb.conf << 'EOF'
# 湛蓝之源智慧水务网站配置
server {
    listen 80;
    server_name www.zlzyhb.com zlzyhb.com;
    
    # 日志
    access_log /var/log/nginx/zlzyhb-access.log;
    error_log /var/log/nginx/zlzyhb-error.log;
    
    # 前端静态文件
    location / {
        root /var/www/html/zlzyhb;
        index index.html;
        try_files $uri $uri/ /index.html;
        
        # 缓存静态资源
        location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
    }
    
    # 后端API代理
    location /api/ {
        proxy_pass http://127.0.0.1:3001/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        
        # 超时设置
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }
    
    # 上传文件
    location /uploads/ {
        alias /var/www/zlzyhb-website/uploads/;
        expires 30d;
        add_header Cache-Control "public";
    }
    
    # Gzip压缩
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;
}
EOF

# 测试Nginx配置
nginx -t

# 7. 防火墙配置
log_info "配置防火墙..."
if command -v firewall-cmd &> /dev/null; then
    firewall-cmd --permanent --add-service=http
    firewall-cmd --permanent --add-service=https
    firewall-cmd --reload
fi

# 8. 创建部署脚本
cat > $APP_DIR/deploy.sh << 'EOF'
#!/bin/bash
# 手动部署脚本

cd /var/www/zlzyhb-website

echo "拉取最新代码..."
git pull origin main

echo "安装后端依赖..."
cd server
npm install --production

echo "重启后端服务..."
pm2 reload zlzyhb-api || pm2 start app.js --name zlzyhb-api

echo "安装前端依赖并构建..."
cd ../client
npm install
npm run build

echo "复制到Nginx目录..."
cp -r dist/* /var/www/html/zlzyhb/

echo "重启Nginx..."
systemctl reload nginx

echo "部署完成！"
EOF

chmod +x $APP_DIR/deploy.sh

# 9. 创建PM2配置文件
cat > $APP_DIR/ecosystem.config.js << EOF
module.exports = {
  apps: [{
    name: 'zlzyhb-api',
    cwd: '${APP_DIR}/server',
    script: 'app.js',
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '500M',
    env: {
      NODE_ENV: 'production',
      PORT: 3001,
      JWT_SECRET: 'your-jwt-secret-change-this',
      DB_PATH: '${APP_DIR}/server/data/database.sqlite'
    },
    log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
    error_file: '${APP_DIR}/logs/err.log',
    out_file: '${APP_DIR}/logs/out.log',
    log_file: '${APP_DIR}/logs/combined.log',
    time: true
  }]
};
EOF

mkdir -p $APP_DIR/logs

# 10. 保存部署信息
cat > $APP_DIR/DEPLOY_INFO.txt << EOF
部署信息
========
域名: www.zlzyhb.com
服务器IP: 8.163.58.189
应用目录: /var/www/zlzyhb-website
前端目录: /var/www/html/zlzyhb
后端端口: 3001

常用命令:
- 查看日志: pm2 logs zlzyhb-api
- 重启服务: pm2 restart zlzyhb-api
- 手动部署: /var/www/zlzyhb-website/deploy.sh
- 重启Nginx: systemctl reload nginx

注意:
1. 请将代码推送到Git仓库
2. 在服务器上克隆代码到 $APP_DIR
3. 运行 deploy.sh 完成部署
4. 配置域名解析到 8.163.58.189
5. 申请SSL证书启用HTTPS
EOF

log_info "服务器配置完成！"
echo ""
echo "=========================================="
echo "  下一步操作:"
echo "=========================================="
echo "1. 将代码推送到GitHub/GitLab仓库"
echo "2. 在服务器上克隆代码:"
echo "   cd /var/www/zlzyhb-website"
echo "   git clone [你的仓库地址] ."
echo "3. 运行部署脚本:"
echo "   /var/www/zlzyhb-website/deploy.sh"
echo "4. 配置域名解析到 8.163.58.189"
echo "5. 申请SSL证书启用HTTPS"
echo ""
echo "配置文件位置:"
echo "- Nginx: /etc/nginx/conf.d/zlzyhb.conf"
echo "- PM2: /var/www/zlzyhb-website/ecosystem.config.js"
echo "=========================================="
