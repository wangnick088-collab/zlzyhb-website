/**
 * SEO设置路由
 */
const express = require('express');
const router = express.Router();
const seoController = require('../controllers/seoController');

// 公开接口：SEO预览（需要放在/:pageType之前）
router.get('/preview', seoController.seoPreview);

// 公开接口：获取单个页面SEO设置
router.get('/:pageType', seoController.getSeoByPageType);

// 管理后台接口：获取所有SEO设置（需要放在/:pageType之前）
router.get('/', seoController.getSeoSettings);

// 管理后台接口：更新SEO设置
router.put('/:pageType', seoController.updateSeoSettings);

// 管理后台接口：批量更新
router.post('/batch', seoController.batchUpdateSeo);

module.exports = router;
