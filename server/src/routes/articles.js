/**
 * 文章路由
 */
const express = require('express');
const router = express.Router();
const articleController = require('../controllers/articleController');
const { authMiddleware } = require('../middleware/auth');

// 分类路由
router.get('/categories', articleController.getCategories);
router.post('/categories', authMiddleware, articleController.createCategory);

// 文章路由
router.get('/', articleController.getArticles);
router.get('/:id', articleController.getArticle);
router.post('/', authMiddleware, articleController.createArticle);
router.put('/:id', authMiddleware, articleController.updateArticle);
router.delete('/:id', authMiddleware, articleController.deleteArticle);
router.post('/:id/publish', authMiddleware, articleController.publishArticle);

module.exports = router;
