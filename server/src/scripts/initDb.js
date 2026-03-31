/**
 * 数据库初始化脚本
 * 创建管理员账号和示例数据
 */
require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });

const bcrypt = require('bcryptjs');
const { initDatabase, initTables, prepare, saveDatabase } = require('../config/database');

console.log('='.repeat(50));
console.log('🌊 湛蓝之源数据库初始化脚本');
console.log('='.repeat(50));

async function init() {
  // 初始化数据库
  console.log('\n📦 初始化数据库...');
  await initDatabase();
  initTables();

  // 创建管理员账号
  console.log('\n👤 创建管理员账号...');
  const adminPassword = bcrypt.hashSync('admin123', 10);
  try {
    prepare(`
      INSERT INTO users (username, password, role)
      VALUES (?, ?, ?)
    `).run('admin', adminPassword, 'admin');
    console.log('✓ 管理员账号已创建: admin / admin123');
  } catch (err) {
    if (err.message.includes('UNIQUE')) {
      console.log('ℹ️ 管理员账号已存在');
    } else {
      throw err;
    }
  }

  // 创建编辑器账号
  console.log('\n👤 创建编辑器账号...');
  const editorPassword = bcrypt.hashSync('editor123', 10);
  try {
    prepare(`
      INSERT INTO users (username, password, role)
      VALUES (?, ?, ?)
    `).run('editor', editorPassword, 'editor');
    console.log('✓ 编辑器账号已创建: editor / editor123');
  } catch (err) {
    if (err.message.includes('UNIQUE')) {
      console.log('ℹ️ 编辑器账号已存在');
    } else {
      console.log('注意: ' + err.message);
    }
  }

  // 创建分类
  console.log('\n📂 创建分类...');
  const categories = [
    { name: '行业动态', slug: 'industry-news', type: 'article', sort_order: 1 },
    { name: '技术文章', slug: 'technical-articles', type: 'article', sort_order: 2 },
    { name: '公司新闻', slug: 'company-news', type: 'article', sort_order: 3 },
    { name: '常见问题', slug: 'faq', type: 'article', sort_order: 4 },
    { name: '在线监测设备', slug: 'online-monitoring', type: 'product', sort_order: 1 },
    { name: '专用监测仪', slug: 'special-monitor', type: 'product', sort_order: 2 },
    { name: '水质传感器', slug: 'water-sensor', type: 'product', sort_order: 3 },
    { name: '辅助设备', slug: 'auxiliary-equipment', type: 'product', sort_order: 4 },
    { name: '解决方案监测', slug: 'solution-monitoring', type: 'product', sort_order: 5 },
  ];

  categories.forEach(cat => {
    try {
      prepare(`
        INSERT INTO categories (name, slug, type, sort_order)
        VALUES (?, ?, ?, ?)
      `).run(cat.name, cat.slug, cat.type, cat.sort_order);
      console.log(`✓ 分类: ${cat.name}`);
    } catch (err) {
      if (err.message.includes('UNIQUE')) {
        console.log(`ℹ️ 分类已存在: ${cat.name}`);
      } else {
        console.error(`✗ 分类创建失败: ${cat.name}`, err.message);
      }
    }
  });

  // 创建示例产品
  console.log('\n📦 创建示例产品...');
  const products = [
    {
      name: '农村生活污水在线一体化监测设备',
      category: '在线监测设备',
      model: 'ZL-CN-0011',
      price: 19999,
      description: '集成式农村生活污水在线监测设备，支持COD、氨氮、总磷、总氮、pH等关键参数实时监测。采用免试剂测量技术，运维周期长达60天。',
      parameters: JSON.stringify([
        { name: '型号', value: 'ZL-CN-0011' },
        { name: '监测参数', value: 'COD、氨氮、总磷、总氮、pH、溶解氧' },
        { name: '运维周期', value: '60天' },
        { name: '防护等级', value: 'IP54' }
      ])
    },
    {
      name: '立杆式农村污水在线监测设备',
      category: '在线监测设备',
      model: 'ZL-CN-0012',
      price: 19800,
      description: '立杆式安装的农村污水在线监测设备，结构紧凑，安装方便。',
      parameters: JSON.stringify([
        { name: '型号', value: 'ZL-CN-0012' },
        { name: '监测参数', value: 'COD、氨氮、pH' },
        { name: '防护等级', value: 'IP66' }
      ])
    },
    {
      name: '总磷总氮在线监测微化学',
      category: '专用监测仪',
      model: 'ZL-TPTN2000',
      price: 30000,
      description: '高精度总磷总氮在线监测仪，采用微化学分析技术。',
      parameters: JSON.stringify([
        { name: '型号', value: 'ZL-TPTN2000' },
        { name: '监测参数', value: '总磷、总氮' }
      ])
    },
    {
      name: '氨氮水质传感器',
      category: '水质传感器',
      model: 'ZL-NH3N',
      price: 2800,
      description: '氨氮水质传感器，采用离子选择电极法。',
      parameters: JSON.stringify([
        { name: '型号', value: 'ZL-NH3N' },
        { name: '测量原理', value: '离子选择电极法' }
      ])
    },
    {
      name: 'COD水质传感器',
      category: '水质传感器',
      model: 'ZL-COD',
      price: 3200,
      description: 'COD水质传感器，采用紫外吸收法，无需试剂。',
      parameters: JSON.stringify([
        { name: '型号', value: 'ZL-COD' },
        { name: '测量原理', value: '紫外吸收法' }
      ])
    },
    {
      name: '氧化还原电位水质传感器',
      category: '水质传感器',
      model: 'ZL-ORP',
      price: 1800,
      description: 'ORP水质传感器，用于监测水的氧化还原电位。',
      parameters: JSON.stringify([
        { name: '型号', value: 'ZL-ORP' }
      ])
    }
  ];

  products.forEach(p => {
    try {
      const cat = prepare('SELECT id FROM categories WHERE name = ?').get(p.category);
      prepare(`
        INSERT INTO products (name, category_id, model, price, description, parameters)
        VALUES (?, ?, ?, ?, ?, ?)
      `).run(p.name, cat?.id, p.model, p.price, p.description, p.parameters);
      console.log(`✓ 产品: ${p.name}`);
    } catch (err) {
      if (err.message.includes('UNIQUE')) {
        console.log(`ℹ️ 产品已存在: ${p.name}`);
      } else {
        console.error(`✗ 产品创建失败: ${p.name}`, err.message);
      }
    }
  });

  // 创建示例案例
  console.log('\n🏆 创建示例案例...');
  const cases = [
    {
      title: '广东惠来200个村级监测站项目',
      location: '广东省揭阳市惠来县',
      content: '## 项目背景\n\n广东省揭阳市惠来县积极推进农村人居环境整治工作，计划在全县200个行政村建设污水处理设施。\n\n## 解决方案\n\n湛蓝之源为该项目提供了200套微型水质监测站，实现对COD、氨氮、pH等关键指标的实时监测。\n\n## 项目效果\n\n- 数据准确率≥95%\n- 运维成本降低70%\n- 故障响应时间<2小时',
      data: JSON.stringify({ scale: '200个村', equipment: '微型水质监测站', accuracy: '≥95%' })
    },
    {
      title: '广东江门镇级监测站项目',
      location: '广东省江门市',
      content: '## 项目背景\n\n江门市某镇级污水处理厂日处理规模50吨，需要对处理后的出水进行在线监测。\n\n## 解决方案\n\n配置了立杆式水质在线监测设备，监测COD、氨氮、pH等关键指标。\n\n## 项目效果\n\n- 运维成本降低70%\n- 达标排放率100%',
      data: JSON.stringify({ scale: '50吨/日', equipment: '立杆式在线监测设备', effect: '运维成本降低70%' })
    }
  ];

  cases.forEach(c => {
    try {
      prepare(`
        INSERT INTO cases (title, location, content, data)
        VALUES (?, ?, ?, ?)
      `).run(c.title, c.location, c.content, c.data);
      console.log(`✓ 案例: ${c.title}`);
    } catch (err) {
      console.error(`✗ 案例创建失败: ${c.title}`, err.message);
    }
  });

  // 创建示例文章
  console.log('\n📝 创建示例文章...');
  const articles = [
    {
      title: '农村生活污水在线监测设备选型指南',
      category: '技术文章',
      content: `## 概述\n\n农村生活污水监测设备如何选型？本文从监测参数、设备类型等方面进行详细分析。\n\n## 监测参数选择\n\n- COD（化学需氧量）\n- 氨氮\n- 总磷、总氮\n- pH值\n\n## 设备类型\n\n### 微型水质监测站\n适用于村级污水处理设施，特点：集成度高、免试剂、运维周期长。\n\n### 小型水质监测站\n适用于镇级污水处理厂，特点：测量参数多、精度高。`,
      excerpt: '农村生活污水在线监测设备选型指南',
      tags: '选型指南,技术文章'
    },
    {
      title: 'HJ212协议在水污染监测领域的应用',
      category: '技术文章',
      content: `## HJ212协议概述\n\nHJ212是中国环境保护行业标准《污染物在线监控系统数据传输标准》。\n\n## 协议主要特点\n\n- 统一数据格式\n- 支持多种污染物\n- 实时数据上报\n- 设备状态监控\n\n## 应用价值\n\n通过HJ212协议，可以实现监测数据自动上传、异常数据自动报警等功能。`,
      excerpt: '详细介绍HJ212协议在水污染监测领域的应用',
      tags: 'HJ212,技术协议'
    },
    {
      title: '农村污水治理迎政策利好，千亿级市场加速释放',
      category: '行业动态',
      content: `## 政策要点\n\n近日，生态环境部联合多部门发布《关于进一步推进农村生活污水治理的指导意见》。\n\n### 治理目标\n\n- 2025年：农村生活污水治理率达到40%以上\n- 2030年：农村生活污水治理率达到60%以上\n\n## 市场规模预测\n\n据相关机构测算，十四五期间，农村污水治理市场空间将超过5000亿元。`,
      excerpt: '农村污水治理政策持续加码，千亿级市场加速释放',
      tags: '行业动态,政策解读'
    }
  ];

  const adminUser = prepare('SELECT id FROM users WHERE username = ?').get('admin');
  const techCat = prepare('SELECT id FROM categories WHERE slug = ?').get('technical-articles');
  const industryCat = prepare('SELECT id FROM categories WHERE slug = ?').get('industry-news');

  articles.forEach(a => {
    try {
      let catId = null;
      if (a.category === '行业动态') catId = industryCat?.id;
      if (a.category === '技术文章') catId = techCat?.id;
      
      prepare(`
        INSERT INTO articles (title, content, excerpt, category_id, tags, author_id, status, published_at)
        VALUES (?, ?, ?, ?, ?, ?, 'published', datetime('now', '-' || (ABS(RANDOM()) % 30) || ' days'))
      `).run(a.title, a.content, a.excerpt, catId, a.tags, adminUser?.id);
      console.log(`✓ 文章: ${a.title}`);
    } catch (err) {
      console.error(`✗ 文章创建失败: ${a.title}`, err.message);
    }
  });

  saveDatabase();
  
  console.log('\n' + '='.repeat(50));
  console.log('✅ 数据库初始化完成！');
  console.log('='.repeat(50));
  console.log('\n📋 账号信息:');
  console.log('   管理员: admin / admin123');
  console.log('   编辑器: editor / editor123');
  console.log('\n🚀 运行命令: npm run dev');
  console.log('='.repeat(50));
}

init().catch(console.error);
