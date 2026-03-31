/**
 * 文件上传路由
 */
const express = require('express');
const router = express.Router();
const uploadController = require('../controllers/uploadController');
const upload = require('../middleware/upload');
const { authMiddleware } = require('../middleware/auth');

router.post('/', authMiddleware, upload.single('file'), uploadController.uploadFile);
router.post('/multiple', authMiddleware, upload.array('files', 10), uploadController.uploadMultiple);

module.exports = router;
