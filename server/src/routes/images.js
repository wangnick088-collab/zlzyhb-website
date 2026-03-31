/**
 * 图片库路由
 */
const express = require('express');
const router = express.Router();
const path = require('path');
const imageController = require('../controllers/imageController');
const upload = require('../middleware/upload');
const { authMiddleware } = require('../middleware/auth');
const { prepare } = require('../config/database');
const { fixFilenameEncoding } = require('../utils/filename');

// 获取图片列表（需认证）
router.get('/', authMiddleware, imageController.getImages);

// 获取图片分类
router.get('/categories', authMiddleware, imageController.getCategories);

// 获取单个图片
router.get('/:id', authMiddleware, imageController.getImage);

// 上传图片（批量）
router.post('/upload', authMiddleware, upload.array('files', 20), async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ success: false, message: '请选择要上传的图片' });
    }

    const images = req.files.map(file => ({
      filename: file.filename,
      originalname: fixFilenameEncoding(file.originalname),
      url: `/uploads/${path.basename(path.dirname(file.path))}/${file.filename}`,
      path: file.path,
      size: file.size,
      mimetype: file.mimetype,
      category: req.body.category || 'general',
      uploader_id: req.user?.id
    }));

    // 批量插入数据库记录
    const insertedImages = [];
    for (const img of images) {
      prepare(`
        INSERT INTO images (filename, originalname, url, path, size, mimetype, category, uploader_id)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `).run(img.filename, img.originalname, img.url, img.path, img.size, img.mimetype, img.category, img.uploader_id);

      // 获取最新插入的记录（通过文件名查询，因为filename是唯一的UUID）
      const image = prepare('SELECT * FROM images WHERE filename = ? ORDER BY id DESC LIMIT 1').get(img.filename);
      insertedImages.push(image);
    }

    return res.status(201).json({
      success: true,
      message: `成功上传 ${insertedImages.length} 张图片`,
      data: insertedImages
    });
  } catch (err) {
    console.error('批量上传图片错误:', err);
    return res.status(500).json({ success: false, message: '上传失败' });
  }
});

// 更新图片信息
router.put('/:id', authMiddleware, imageController.updateImage);

// 重命名图片
router.put('/:id/rename', authMiddleware, imageController.renameImage);

// 删除图片
router.delete('/:id', authMiddleware, imageController.deleteImage);

// 批量删除图片
router.post('/batch-delete', authMiddleware, imageController.deleteImages);

module.exports = router;
