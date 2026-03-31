# 湛蓝之源智慧水务网站

湛蓝之源（广东）环保技术有限公司官网，农村生活污水在线监测设备B2B营销型网站。

## 技术栈

- **前端**: Vue 3 + Element Plus + Vite + Vue Router + Pinia
- **后端**: Node.js + Express + SQLite
- **文件存储**: 本地uploads目录

## 项目结构

```
zlzyhb-website/
├── client/                 # 前端项目
│   ├── src/
│   │   ├── api/           # API封装
│   │   ├── assets/        # 静态资源
│   │   ├── components/    # 公共组件
│   │   ├── router/        # 路由配置
│   │   ├── stores/         # 状态管理
│   │   ├── views/         # 页面组件
│   │   ├── App.vue
│   │   └── main.js
│   ├── package.json
│   └── vite.config.js
│
├── server/                 # 后端项目
│   ├── src/
│   │   ├── config/        # 配置文件
│   │   ├── controllers/   # 控制器
│   │   ├── middleware/    # 中间件
│   │   ├── routes/        # 路由
│   │   ├── utils/         # 工具函数
│   │   └── app.js         # 主入口
│   ├── uploads/           # 上传目录
│   ├── package.json
│   └── .env
│
└── README.md
```

## 快速启动

### 1. 安装依赖

```bash
# 安装后端依赖
cd server
npm install

# 安装前端依赖
cd ../client
npm install
```

### 2. 初始化数据库

```bash
cd server
npm run init-db
```

这将创建：
- 管理员账号: `admin / admin123`
- 编辑器账号: `editor / editor123`
- 示例产品、文章、案例数据

### 3. 启动服务

```bash
# 启动后端 (端口3001)
cd server
PORT=3001 npm run dev

# 启动前端 (端口5174)
cd client
npm run dev
```

### 4. 访问网站

- 前台网站: http://localhost:5174
- 管理后台: http://localhost:5174/admin
- API接口: http://localhost:3001/api

## 功能特性

### 前台功能
- 首页（Hero、产品展示、解决方案、案例、新闻）
- 产品中心（分类筛选、产品详情）
- 新闻中心（文章列表、详情）
- 成功案例
- 关于我们
- 联系报价（在线询价表单）

### 后台功能
- 仪表盘（数据统计）
- 文章管理（创建、编辑、发布）
- 产品管理（创建、编辑、上下架）
- 案例管理
- 询价管理（查看、标记处理）

## API接口

### 认证
- POST `/api/auth/login` - 用户登录
- POST `/api/auth/logout` - 用户登出
- GET `/api/auth/me` - 获取当前用户

### 文章
- GET `/api/articles` - 获取文章列表
- POST `/api/articles` - 创建文章
- GET/PUT/DELETE `/api/articles/:id` - 文章CRUD
- POST `/api/articles/:id/publish` - 发布文章

### 产品
- GET `/api/products` - 获取产品列表
- POST `/api/products` - 创建产品
- GET/PUT/DELETE `/api/products/:id` - 产品CRUD

### 案例
- GET `/api/cases` - 获取案例列表
- POST `/api/cases` - 创建案例
- GET/PUT/DELETE `/api/cases/:id` - 案例CRUD

### 询价
- GET `/api/inquiries` - 获取询价列表
- POST `/api/inquiries` - 提交询价
- PUT `/api/inquiries/:id` - 更新状态

### 公共接口（无需认证）
- GET `/api/public/articles` - 前台文章
- GET `/api/public/products` - 前台产品
- GET `/api/public/cases` - 前台案例

## 数据库

使用SQLite数据库，文件位于 `server/database.sqlite`

主要表：
- `users` - 用户表
- `categories` - 分类表
- `articles` - 文章表
- `products` - 产品表
- `cases` - 案例表
- `inquiries` - 询价表
- `config` - 配置表

## 部署

### 开发环境
```bash
# 后端
cd server && npm run dev

# 前端
cd client && npm run dev
```

### 生产环境
```bash
# 1. 构建前端
cd client && npm run build

# 2. 配置Nginx反向代理
# 将前端dist目录设为静态文件目录
# 将/api请求代理到Node.js后端

# 3. 使用PM2启动后端
npm install -g pm2
cd server && pm2 start src/app.js --name zlzyhb-api
```

## License

© 2026 湛蓝之源（广东）环保技术有限公司
