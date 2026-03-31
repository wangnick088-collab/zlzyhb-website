/**
 * 数据库切换脚本
 * 用于在开发和生产数据库之间切换
 * 
 * 用法: 
 *   node switch-database.js dev   - 切换到开发数据库
 *   node switch-database.js prod  - 切换到生产数据库
 */

const fs = require('fs');
const path = require('path');

const DB_CONFIG = {
  dev: {
    path: './database_local_dev.sqlite',
    env: '.env.development'
  },
  prod: {
    path: './database.sqlite',
    env: '.env.production'
  }
};

function switchDatabase(mode) {
  const config = DB_CONFIG[mode];
  if (!config) {
    console.log('❌ 无效的模式！请使用: dev 或 prod');
    console.log('示例: node switch-database.js dev');
    process.exit(1);
  }

  const serverPath = path.join(__dirname);
  const dbFile = path.join(serverPath, config.path);
  const envFile = path.join(serverPath, 'database.env');

  // 检查数据库文件是否存在
  if (!fs.existsSync(dbFile)) {
    console.log(`❌ 数据库文件不存在: ${config.path}`);
    console.log('请先运行备份和创建开发数据库');
    process.exit(1);
  }

  // 写入当前数据库配置 (使用后端识别的 DB_PATH 变量)
  fs.writeFileSync(envFile, `DB_PATH=${path.resolve(serverPath, config.path)}\n`, 'utf8');
  
  console.log(`✅ 已切换到 ${mode === 'dev' ? '开发' : '生产'} 数据库`);
  console.log(`   数据库文件: ${config.path}`);
  console.log(`   需要重启后端服务使配置生效`);
}

// 获取命令行参数
const mode = process.argv[2] || 'dev';
switchDatabase(mode);
