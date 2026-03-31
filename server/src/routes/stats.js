/**
 * 访问量统计路由
 */
const express = require('express');
const router = express.Router();
const statsController = require('../controllers/statsController');

// 公开接口：增加访问量
router.post('/views/:type/:id', statsController.incrementViews);

// 公开接口：获取单个内容访问量
router.get('/views/:type/:id', statsController.getContentViews);

// 公开接口：获取热门内容
router.get('/popular', statsController.getPopularContent);

// 管理后台接口：获取访问量统计列表
router.get('/views', statsController.getViewsStats);

// 管理后台接口：获取全站访问概览
router.get('/overview', statsController.getOverview);

module.exports = router;
