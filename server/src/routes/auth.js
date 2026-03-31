/**
 * 认证路由
 */
const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { authMiddleware, adminOnly } = require('../middleware/auth');

// 公开路由
router.post('/login', authController.login);
router.post('/logout', authController.logout);

// 需要认证的路由
router.get('/me', authMiddleware, authController.me);

// 用户管理（仅管理员）
router.get('/users', authMiddleware, adminOnly, authController.getUsers);
router.post('/users', authMiddleware, adminOnly, authController.createUser);
router.put('/users/:id', authMiddleware, adminOnly, authController.updateUser);
router.delete('/users/:id', authMiddleware, adminOnly, authController.deleteUser);

module.exports = router;
