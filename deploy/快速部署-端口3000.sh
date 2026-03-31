#!/bin/bash
# 湛蓝之源网站快速部署脚本（使用3000端口，避免与现有网站冲突）
# 在阿里云服务器执行

echo "=========================================="
echo "  湛蓝之源网站快速部署"
echo "  端口: 3000（前端）/ 3001（后端）"
echo "=========================================="
echo ""

# 设置颜色
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

# 检查是否root
if [ "$EUID" -ne 0 ]; then 
    echo "请使用root用户执行"
    exit 1
fi

# 检查现有Nginx
echo -e "${GREEN}[1/6] 检查现有Nginx配置...${NC}"
nginx -v
echo "Nginx已在运行（PID: $(pgrep nginx | head -1)）"
echo "现有网站继续使用80端口"
echo ""

# 安装Node.js和PM2
echo -e "${GREEN}[2/6] 检查Node.js环境...${NC}"
if ! command -v node &> /dev/null; then
    echo "安装Node.js..."
    curl -fsSL https://rpm.nodesource.com/setup_18.x | bash -
    yum install -y nodejs
fi
echo "Node.js版本: $(node --version)"

if ! command -v pm2 &> /dev/null; then
    echo "安装PM2..."
    npm install -g pm2
fi
echo "PM2版本: $(pm2 --version)"
echo ""

# 创建目录
echo -e "${GREEN}[3/6] 创建网站目录...${NC}"
mkdir -p /var/www/zlzyhb-website
mkdir -p /var/www/zlzyhb-website/server/uploads
chmod -R 755 /var/www/zlzyhb-website
echo "目录创建完成"
echo ""

# 配置防火墙
echo -e "${GREEN}[4/6] 开放3000和3001端口...${NC}"
firewall-cmd --permanent --add-port=3000/tcp 2>/dev/null || iptables -I INPUT -p tcp --dport 3000 -j ACCEPT
firewall-cmd --permanent --add-port=3001/tcp 2>/dev/null || iptables -I INPUT -p tcp --dport 3001 -j ACCEPT
firewall-cmd --reload 2>/dev/null || service iptables save
echo "端口开放完成"
echo ""

echo -e "${GREEN}[5/6] 准备部署...${NC}"
echo ""
echo "=========================================="
echo -e "${YELLOW}接下来需要您执行：${NC}"
echo "=========================================="
echo ""
echo "1. 上传代码到GitHub"
echo "   访问: https://github.com/new"
echo "   创建仓库: zlzyhb-website"
echo ""
echo "2. 在服务器克隆代码:"
echo "   cd /var/www/zlzyhb-website"
echo "   git clone https://github.com/你的用户名/zlzyhb-website.git ."
echo ""
echo "3. 部署后端:"
echo "   cd /var/www/zlzyhb-website/server"
echo "   npm install"
echo "   pm2 start app.js --name zlzyhb-api"
echo ""
echo "4. 部署前端:"
echo "   cd /var/www/zlzyhb-website/client"
echo "   npm install"
echo "   npm run build"
echo "   nohup python3 -m http.server 3000 --bind 0.0.0.0 &"
echo ""
echo "5. 访问测试:"
echo "   http://8.163.58.189:3000"
echo "   http://8.163.58.189:3001/api/public/articles"
echo ""
echo "=========================================="
