/**
 * 湛蓝之源智慧水务网站 - Express主入口
 */
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');
const { initDatabase, initTables } = require('./config/database');

// 创建Express应用
const app = express();

// 中间件配置
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS 
    ? process.env.ALLOWED_ORIGINS.split(',') 
    : ['http://localhost:5174', 'http://localhost:3001'],
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// 静态文件服务
const uploadPath = process.env.UPLOAD_PATH || path.join(__dirname, '../uploads');
app.use('/uploads', express.static(uploadPath));

// API路由
const authRoutes = require('./routes/auth');
const articleRoutes = require('./routes/articles');
const productRoutes = require('./routes/products');
const caseRoutes = require('./routes/cases');
const inquiryRoutes = require('./routes/inquiries');
const uploadRoutes = require('./routes/upload');
const imageRoutes = require('./routes/images');
const categoryRoutes = require('./routes/categories');
const publicRoutes = require('./routes/index');
const sitemapRoutes = require('./routes/sitemap');
const configRoutes = require('./routes/config');
const statsRoutes = require('./routes/stats');
const seoRoutes = require('./routes/seo');

app.use('/api/auth', authRoutes);
app.use('/api/articles', articleRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cases', caseRoutes);
app.use('/api/inquiries', inquiryRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/images', imageRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/config', configRoutes);
app.use('/api/public', publicRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/seo', seoRoutes);
app.use('/', sitemapRoutes);

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 404处理
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'API接口不存在' });
});

// 错误处理
app.use((err, req, res, next) => {
  console.error('服务器错误:', err);
  res.status(500).json({ 
    success: false, 
    message: process.env.NODE_ENV === 'production' ? '服务器错误' : err.message 
  });
});

// 启动服务器
async function startServer() {
  try {
    // 初始化数据库
    await initDatabase();
    initTables();

    const PORT = process.env.PORT || 3001;
    app.listen(PORT, () => {
      console.log(`🚀 湛蓝之源API服务已启动: http://localhost:${PORT}`);
      console.log(`📦 数据库: ${process.env.DB_PATH || './database.sqlite'}`);
    });
  } catch (err) {
    console.error('启动服务器失败:', err);
    process.exit(1);
  }
}

startServer();

module.exports = app;
