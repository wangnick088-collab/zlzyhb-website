/**
 * 配置控制器
 */
const { prepare } = require('../config/database');
const { success, error, notFound } = require('../utils/response');

/**
 * 获取配置项
 */
function getConfig(req, res) {
  try {
    const { key } = req.params;

    if (key) {
      const config = prepare('SELECT * FROM config WHERE key = ?').get(key);
      if (!config) {
        return notFound(res, '配置项不存在');
      }
      return success(res, config);
    }

    // 获取所有配置
    const configs = prepare('SELECT * FROM config ORDER BY key').all();
    const configObj = {};
    configs.forEach(c => {
      try {
        configObj[c.key] = JSON.parse(c.value);
      } catch {
        configObj[c.key] = c.value;
      }
    });
    return success(res, configObj);
  } catch (err) {
    console.error('获取配置错误:', err);
    return error(res, '获取配置失败');
  }
}

/**
 * 设置配置项
 */
function setConfig(req, res) {
  try {
    const { key, value } = req.body;

    if (!key) {
      return error(res, '配置键不能为空');
    }

    const configValue = typeof value === 'object' ? JSON.stringify(value) : String(value);

    const existing = prepare('SELECT * FROM config WHERE key = ?').get(key);
    if (existing) {
      prepare('UPDATE config SET value = ? WHERE key = ?').run(configValue, key);
    } else {
      prepare('INSERT INTO config (key, value) VALUES (?, ?)').run(key, configValue);
    }

    return success(res, { key, value }, '配置保存成功');
  } catch (err) {
    console.error('设置配置错误:', err);
    return error(res, '设置配置失败');
  }
}

/**
 * 批量设置配置项
 */
function setConfigs(req, res) {
  try {
    const { configs } = req.body;

    if (!configs || typeof configs !== 'object') {
      return error(res, '配置数据格式错误');
    }

    for (const [key, value] of Object.entries(configs)) {
      const configValue = typeof value === 'object' ? JSON.stringify(value) : String(value);
      const existing = prepare('SELECT * FROM config WHERE key = ?').get(key);
      if (existing) {
        prepare('UPDATE config SET value = ? WHERE key = ?').run(configValue, key);
      } else {
        prepare('INSERT INTO config (key, value) VALUES (?, ?)').run(key, configValue);
      }
    }

    return success(res, null, '配置保存成功');
  } catch (err) {
    console.error('批量设置配置错误:', err);
    return error(res, '批量设置配置失败');
  }
}

/**
 * 删除配置项
 */
function deleteConfig(req, res) {
  try {
    const { key } = req.params;

    const result = prepare('DELETE FROM config WHERE key = ?').run(key);

    if (result.changes === 0) {
      return notFound(res, '配置项不存在');
    }

    return success(res, null, '配置删除成功');
  } catch (err) {
    console.error('删除配置错误:', err);
    return error(res, '删除配置失败');
  }
}

module.exports = {
  getConfig,
  setConfig,
  setConfigs,
  deleteConfig
};
