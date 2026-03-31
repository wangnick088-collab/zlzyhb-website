@echo off
chcp 65001 >nul
title 湛蓝之源网站部署助手
color 0A

echo ==========================================
echo    湛蓝之源网站部署助手
echo ==========================================
echo.

:: 检查是否安装了Git
where git >nul 2>nul
if %errorlevel% neq 0 (
    echo [错误] 未检测到Git，请先安装Git
    echo 下载地址：https://git-scm.com/download/win
    pause
    exit /b 1
)

:: 检查GitHub仓库地址
if not exist ..\.git (
    echo [提示] 检测到代码未提交到Git仓库
    echo.
    echo 请按以下步骤操作：
    echo 1. 访问 https://github.com/new 创建新仓库
    echo 2. 仓库名称：zlzyhb-website
    echo 3. 创建后复制仓库地址（如：https://github.com/用户名/zlzyhb-website.git）
    echo.
    set /p repo_url="请输入GitHub仓库地址："
    
    cd ..
    git init
    git add .
    git commit -m "Initial commit"
    git branch -M main
    git remote add origin %repo_url%
    git push -u origin main
    
    if %errorlevel% neq 0 (
        echo [错误] 代码上传失败，请检查GitHub仓库地址
        pause
        exit /b 1
    )
    
    echo [成功] 代码已上传到GitHub！
    cd deploy
)

echo.
echo ==========================================
echo 步骤1：准备服务器部署脚本
echo ==========================================
echo.

:: 创建服务器部署脚本
echo @echo off > server_deploy.bat
echo echo ========================================== >> server_deploy.bat
echo echo 服务器部署脚本 >> server_deploy.bat
echo echo ========================================== >> server_deploy.bat
echo echo. >> server_deploy.bat
echo echo 请在服务器上执行以下命令： >> server_deploy.bat
echo echo. >> server_deploy.bat
echo echo 1. 登录服务器： >> server_deploy.bat
echo echo    ssh root@8.163.58.189 >> server_deploy.bat
echo echo. >> server_deploy.bat
echo echo 2. 执行初始化（复制以下全部内容粘贴执行）： >> server_deploy.bat
echo echo. >> server_deploy.bat
echo type install_server.sh >> server_deploy.bat

echo [成功] 服务器部署脚本已生成：server_deploy.bat
echo.

:: 创建服务器初始化脚本
echo #!/bin/bash > install_server.sh
echo # 湛蓝之源网站服务器初始化脚本 >> install_server.sh
echo # 在CentOS 7.9上执行 >> install_server.sh
echo. >> install_server.sh
echo echo "========== 开始安装环境 ==========" >> install_server.sh
echo. >> install_server.sh
echo # 更新系统 >> install_server.sh
echo yum update -y >> install_server.sh
echo. >> install_server.sh
echo # 安装Node.js 18 >> install_server.sh
echo curl -fsSL https://rpm.nodesource.com/setup_18.x ^| bash - >> install_server.sh
echo yum install -y nodejs >> install_server.sh
echo. >> install_server.sh
echo # 安装PM2 >> install_server.sh
echo npm install -g pm2 >> install_server.sh
echo. >> install_server.sh
echo # 安装Nginx >> install_server.sh
echo yum install -y epel-release >> install_server.sh
echo yum install -y nginx >> install_server.sh
echo. >> install_server.sh
echo # 启动Nginx >> install_server.sh
echo systemctl start nginx >> install_server.sh
echo systemctl enable nginx >> install_server.sh
echo. >> install_server.sh
echo # 创建目录 >> install_server.sh
echo mkdir -p /var/www/zlzyhb-website >> install_server.sh
echo mkdir -p /var/www/zlzyhb-website/server/uploads >> install_server.sh
echo chmod 755 /var/www/zlzyhb-website >> install_server.sh
echo. >> install_server.sh
echo # 配置Nginx >> install_server.sh
echo cat ^> /etc/nginx/conf.d/zlzyhb.conf ^<^< 'EOF' >> install_server.sh
echo server { >> install_server.sh
echo     listen 80; >> install_server.sh
echo     server_name www.zlzyhb.com zlzyhb.com; >> install_server.sh
echo. >> install_server.sh
echo     location / { >> install_server.sh
echo         root /usr/share/nginx/html/zlzyhb; >> install_server.sh
echo         index index.html; >> install_server.sh
echo         try_files \$uri \$uri/ /index.html; >> install_server.sh
echo     } >> install_server.sh
echo. >> install_server.sh
echo     location /api/ { >> install_server.sh
echo         proxy_pass http://localhost:3001; >> install_server.sh
echo         proxy_set_header Host \$host; >> install_server.sh
echo         proxy_set_header X-Real-IP \$remote_addr; >> install_server.sh
echo     } >> install_server.sh
echo. >> install_server.sh
echo     location /uploads/ { >> install_server.sh
echo         alias /var/www/zlzyhb-website/server/uploads/; >> install_server.sh
echo     } >> install_server.sh
echo } >> install_server.sh
echo EOF >> install_server.sh
echo. >> install_server.sh
echo nginx -t ^&^& systemctl restart nginx >> install_server.sh
echo. >> install_server.sh
echo # 开放防火墙 >> install_server.sh
echo firewall-cmd --permanent --add-service=http >> install_server.sh
echo firewall-cmd --permanent --add-service=https >> install_server.sh
echo firewall-cmd --reload >> install_server.sh
echo. >> install_server.sh
echo echo "========== 环境安装完成 ==========" >> install_server.sh
echo echo "Node版本: $(node --version)" >> install_server.sh
echo echo "请继续执行部署步骤" >> install_server.sh

echo [成功] 服务器初始化脚本已生成：install_server.sh
echo.

echo ==========================================
echo 部署步骤说明
echo ==========================================
echo.
echo 【第一步】上传代码到GitHub
echo ------------------------------
echo 1. 访问 https://github.com/new
echo 2. 创建仓库：zlzyhb-website
echo 3. 使用GitHub Desktop上传代码
echo    或执行：git push origin main
echo.
echo 【第二步】初始化服务器
echo ------------------------------
echo 1. 下载 install_server.sh 到本地
echo 2. 使用WinSCP或scp上传到服务器 /root 目录
echo 3. SSH登录服务器：ssh root@8.163.58.189
echo 4. 执行：bash /root/install_server.sh
echo    等待安装完成（约5-10分钟）
echo.
echo 【第三步】部署网站
echo ------------------------------
echo 1. SSH登录服务器
echo 2. 克隆代码：
echo    cd /var/www/zlzyhb-website
echo    git clone https://github.com/你的用户名/zlzyhb-website.git .
echo 3. 部署后端：
echo    cd server
echo    npm install
echo    pm2 start app.js --name zlzyhb-api
echo 4. 部署前端：
echo    cd ../client
echo    npm install
echo    npm run build
echo    cp -r dist /usr/share/nginx/html/zlzyhb
echo.
echo 【第四步】配置域名
echo ------------------------------
echo 1. 登录域名管理后台
echo 2. 修改A记录：www -^> 8.163.58.189
echo 3. 等待10-30分钟生效
echo 4. 访问 http://www.zlzyhb.com 测试
echo.
echo 【第五步】配置HTTPS
echo ------------------------------
echo 1. SSH登录服务器
echo 2. 执行：yum install -y certbot python3-certbot-nginx
echo 3. 执行：certbot --nginx -d www.zlzyhb.com
echo 4. 按提示完成配置
echo.
echo ==========================================
echo.
echo 详细说明请查看：小白部署指南.md
echo.
pause
