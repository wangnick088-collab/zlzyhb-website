/**
 * SQLite 数据库配置
 * 使用 sql.js 实现浏览器端SQLite
 */
const initSqlJs = require('sql.js');
const fs = require('fs');
const path = require('path');

let db = null;
let dbPath = null;

/**
 * 初始化数据库
 */
async function initDatabase() {
  dbPath = process.env.DB_PATH || path.join(__dirname, '../../database.sqlite');
  
  // 确保目录存在
  const dbDir = path.dirname(dbPath);
  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
  }

  const SQL = await initSqlJs();

  // 尝试加载现有数据库
  if (fs.existsSync(dbPath)) {
    const fileBuffer = fs.readFileSync(dbPath);
    db = new SQL.Database(fileBuffer);
  } else {
    db = new SQL.Database();
  }

  return db;
}

/**
 * 保存数据库到文件
 */
function saveDatabase() {
  if (db && dbPath) {
    const data = db.export();
    const buffer = Buffer.from(data);
    fs.writeFileSync(dbPath, buffer);
  }
}

/**
 * 执行SQL查询（同步风格）
 */
function prepare(sql) {
  return {
    all: (...params) => {
      try {
        const stmt = db.prepare(sql);
        if (params.length > 0) {
          stmt.bind(params);
        }
        const results = [];
        while (stmt.step()) {
          results.push(stmt.getAsObject());
        }
        stmt.free();
        return results;
      } catch (err) {
        console.error('SQL Error:', err.message);
        return [];
      }
    },
    get: (...params) => {
      try {
        const stmt = db.prepare(sql);
        if (params.length > 0) {
          stmt.bind(params);
        }
        let result = null;
        if (stmt.step()) {
          result = stmt.getAsObject();
        }
        stmt.free();
        return result;
      } catch (err) {
        console.error('SQL Error:', err.message);
        return null;
      }
    },
    run: (...params) => {
      try {
        db.run(sql, params);
        saveDatabase();
        // sql.js 中需要单独查询获取 lastInsertRowid
        const lastIdResult = db.exec("SELECT last_insert_rowid()");
        const lastInsertRowid = lastIdResult.length > 0 && lastIdResult[0].values.length > 0
          ? lastIdResult[0].values[0][0]
          : 0;
        return {
          lastInsertRowid,
          changes: db.getRowsModified()
        };
      } catch (err) {
        console.error('SQL Error:', err.message);
        throw err;
      }
    }
  };
}

/**
 * 执行SQL语句
 */
function exec(sql) {
  try {
    db.exec(sql);
    saveDatabase();
  } catch (err) {
    console.error('SQL Error:', err.message);
    throw err;
  }
}

/**
 * 初始化数据库表结构
 */
function initTables() {
  // 用户表
  exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role TEXT DEFAULT 'editor',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 分类表
  exec(`
    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      type TEXT NOT NULL,
      parent_id INTEGER DEFAULT NULL,
      sort_order INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 文章表
  exec(`
    CREATE TABLE IF NOT EXISTS articles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      content TEXT,
      excerpt TEXT,
      cover_image TEXT,
      category_id INTEGER,
      tags TEXT,
      author_id INTEGER,
      status TEXT DEFAULT 'draft',
      published_at DATETIME,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 产品表
  exec(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category_id INTEGER,
      model TEXT,
      price REAL,
      images TEXT,
      cover_image TEXT,
      featured INTEGER DEFAULT 0,
      parameters TEXT,
      description TEXT,
      status TEXT DEFAULT 'active',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 兼容性迁移：确保已有products表也有cover_image和featured字段
  try {
    const cols = prepare("PRAGMA table_info(products)").all();
    const hasCoverImage = cols.some(c => c.name === 'cover_image');
    const hasFeatured = cols.some(c => c.name === 'featured');
    if (!hasCoverImage) {
      exec('ALTER TABLE products ADD COLUMN cover_image TEXT');
      console.log('✓ products表已添加cover_image字段');
    }
    if (!hasFeatured) {
      exec('ALTER TABLE products ADD COLUMN featured INTEGER DEFAULT 0');
      console.log('✓ products表已添加featured字段');
    }
  } catch (e) {
    console.error('检查products表字段失败:', e.message);
  }

  // 案例表
  exec(`
    CREATE TABLE IF NOT EXISTS cases (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      location TEXT,
      cover_image TEXT,
      content TEXT,
      data TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 询价表
  exec(`
    CREATE TABLE IF NOT EXISTS inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      company TEXT,
      phone TEXT,
      email TEXT,
      message TEXT,
      scale TEXT,
      status TEXT DEFAULT 'pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 图片库表
  exec(`
    CREATE TABLE IF NOT EXISTS images (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      filename TEXT NOT NULL,
      originalname TEXT NOT NULL,
      url TEXT NOT NULL,
      path TEXT,
      size INTEGER,
      mimetype TEXT,
      width INTEGER,
      height INTEGER,
      alt TEXT,
      category TEXT DEFAULT 'general',
      tags TEXT,
      uploader_id INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 配置表
  exec(`
    CREATE TABLE IF NOT EXISTS config (
      key TEXT PRIMARY KEY,
      value TEXT
    )
  `);

  // 访问量统计表
  exec(`
    CREATE TABLE IF NOT EXISTS page_views (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      content_type TEXT NOT NULL,
      content_id INTEGER NOT NULL,
      views INTEGER DEFAULT 0,
      last_viewed DATETIME,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(content_type, content_id)
    )
  `);

  // SEO设置表 (扩展支持GEO)
  exec(`
    CREATE TABLE IF NOT EXISTS seo_settings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      page_type TEXT NOT NULL UNIQUE,
      meta_title TEXT,
      meta_description TEXT,
      meta_keywords TEXT,
      og_title TEXT,
      og_description TEXT,
      og_image TEXT,
      twitter_title TEXT,
      twitter_description TEXT,
      twitter_image TEXT,
      schema_type TEXT,
      schema_json TEXT,
      -- GEO 扩展字段
      geo_brand_name TEXT,
      geo_description TEXT,
      geo_faq TEXT,
      geo_eat TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 初始化默认SEO设置（含GEO）
  const defaultSeoSettings = [
    { 
      page_type: 'home', 
      meta_title: '湛蓝之源（广东）环保技术有限公司', 
      meta_description: '专业农村污水处理设备供应商，提供在线监测设备、小型站、微型站等解决方案', 
      meta_keywords: '农村污水处理,在线监测设备,小型站,微型站',
      schema_type: 'LocalBusiness',
      geo_brand_name: '湛蓝之源环保',
      geo_description: '湛蓝之源（广东）环保技术有限公司是一家专业从事农村污水处理的高新技术企业，提供污水处理设备、在线监测系统等综合解决方案。',
      geo_eat: '公司拥有多年环保行业经验，专注农村污水处理领域，提供一体化解决方案'
    },
    { page_type: 'articles', meta_title: '新闻中心 - 湛蓝之源环保', meta_description: '了解农村污水处理行业动态、技术文章和解决方案', meta_keywords: '污水处理新闻,环保技术', schema_type: 'Article' },
    { page_type: 'article_detail', meta_title: '文章详情 - 湛蓝之源环保', meta_description: '', meta_keywords: '', schema_type: 'Article' },
    { page_type: 'products', meta_title: '产品中心 - 湛蓝之源环保', meta_description: '我们的产品包括在线监测设备、污水处理器材等', meta_keywords: '污水处理设备,监测设备', schema_type: 'Product' },
    { page_type: 'product_detail', meta_title: '产品详情 - 湛蓝之源环保', meta_description: '', meta_keywords: '', schema_type: 'Product' },
    { page_type: 'cases', meta_title: '成功案例 - 湛蓝之源环保', meta_description: '查看我们的农村污水处理成功案例', meta_keywords: '污水处理案例,成功案例', schema_type: 'Article' },
    { page_type: 'case_detail', meta_title: '案例详情 - 湛蓝之源环保', meta_description: '', meta_keywords: '', schema_type: 'Article' },
    { page_type: 'about', meta_title: '关于我们 - 湛蓝之源环保', meta_description: '湛蓝之源（广东）环保技术有限公司是一家专业从事农村污水处理的企业', meta_keywords: '关于我们,环保公司', schema_type: 'Organization' },
    { page_type: 'contact', meta_title: '联系我们 - 湛蓝之源环保', meta_description: '欢迎联系我们获取农村污水处理解决方案', meta_keywords: '联系我们,联系方式', schema_type: 'LocalBusiness' }
  ];

  for (const seo of defaultSeoSettings) {
    const existing = prepare('SELECT id FROM seo_settings WHERE page_type = ?').get(seo.page_type);
    if (!existing) {
      prepare(`
        INSERT INTO seo_settings (page_type, meta_title, meta_description, meta_keywords)
        VALUES (?, ?, ?, ?)
      `).run(seo.page_type, seo.meta_title, seo.meta_description, seo.meta_keywords);
    }
  }

  console.log('✓ 数据库表初始化完成');
}

module.exports = { 
  initDatabase, 
  saveDatabase,
  prepare, 
  exec,
  initTables,
  getDatabase: () => db
};
