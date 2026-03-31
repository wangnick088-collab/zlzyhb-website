/**
 * 配置路由
 */
const express = require('express');
const router = express.Router();
const configController = require('../controllers/configController');
const { authMiddleware } = require('../middleware/auth');

// 获取所有配置（公开）
router.get('/', configController.getConfig);

// 获取单个配置
router.get('/:key', configController.getConfig);

// 设置配置（需认证）
router.post('/', authMiddleware, configController.setConfig);

// 批量设置配置（需认证）
router.post('/batch', authMiddleware, configController.setConfigs);

// 更新配置（需认证）
router.put('/:key', authMiddleware, configController.setConfig);

// 删除配置（需认证）
router.delete('/:key', authMiddleware, configController.deleteConfig);

module.exports = router;
