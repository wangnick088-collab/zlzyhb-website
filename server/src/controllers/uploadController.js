/**
 * 文件上传控制器
 */
const path = require('path');
const { prepare } = require('../config/database');
const { success, error } = require('../utils/response');

/**
 * 修复被错误编码的文件名（Latin-1误解析为UTF-8问题）
 * 例如: "æ¹èlogo.jpg" -> "湛蓝logo.jpg"
 */
function fixFilenameEncoding(filename) {
  if (!filename) return filename;
  try {
    // 如果文件名包含乱码特征（æ等Latin-1字符），尝试修复
    if (/[Ã¤Ã©Ã¨Ã¼]/.test(filename) || /æ/.test(filename)) {
      // 方法1: Buffer转换
      const fixed = Buffer.from(filename, 'latin1').toString('utf8');
      if (fixed !== filename && /[\u4e00-\u9fa5]/.test(fixed)) {
        return fixed;
      }
      // 方法2: decodeURIComponent + escape
      try {
        const decoded = decodeURIComponent(escape(filename));
        if (/[\u4e00-\u9fa5]/.test(decoded)) {
          return decoded;
        }
      } catch (e) {
        // ignore
      }
    }
  } catch (e) {
    // 修复失败，保持原样
  }
  return filename;
}

/**
 * 上传文件
 */
function uploadFile(req, res) {
  try {
    if (!req.file) {
      return error(res, '请选择要上传的文件');
    }

    const fileUrl = `/uploads/${path.basename(path.dirname(req.file.path))}/${req.file.filename}`;

    // 修复中文文件名乱码
    const originalname = fixFilenameEncoding(req.file.originalname);

    // 自动创建图片库记录
    let imageId = null;
    try {
      // 判断是否为图片类型
      const isImage = req.file.mimetype.startsWith('image/');
      const category = isImage ? 'image' : 'document';

      const result = prepare(`
        INSERT INTO images (filename, originalname, url, path, size, mimetype, uploader_id, category)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        req.file.filename,
        originalname,
        fileUrl,
        req.file.path,
        req.file.size,
        req.file.mimetype,
        req.user?.id || null,
        category
      );
      // sql.js 的 lastInsertRowid 可能不准确，使用查询获取正确ID
      const inserted = prepare('SELECT id FROM images WHERE filename = ? ORDER BY id DESC LIMIT 1').get(req.file.filename);
      imageId = inserted ? inserted.id : result.lastInsertRowid;
      console.log(`✓ 图片库记录已创建: ID=${imageId}, 文件=${originalname}`);
    } catch (dbErr) {
      console.warn('⚠️ 创建图片库记录失败:', dbErr.message);
      // 不影响上传，只记录警告
    }

    return success(res, {
      url: fileUrl,
      filename: req.file.filename,
      originalname: originalname,
      size: req.file.size,
      mimetype: req.file.mimetype,
      imageId: imageId  // 返回图片库记录ID
    }, '上传成功');
  } catch (err) {
    console.error('上传文件错误:', err);
    return error(res, '上传失败');
  }
}

/**
 * 上传多文件
 */
function uploadMultiple(req, res) {
  try {
    if (!req.files || req.files.length === 0) {
      return error(res, '请选择要上传的文件');
    }

    const files = req.files.map(file => {
      const fileUrl = `/uploads/${path.basename(path.dirname(file.path))}/${file.filename}`;
      // 修复中文文件名乱码
      const originalname = fixFilenameEncoding(file.originalname);
      let imageId = null;

      // 自动创建图片库记录
      try {
        const isImage = file.mimetype.startsWith('image/');
        const category = isImage ? 'image' : 'document';

        const result = prepare(`
          INSERT INTO images (filename, originalname, url, path, size, mimetype, uploader_id, category)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `).run(
          file.filename,
          originalname,
          fileUrl,
          file.path,
          file.size,
          file.mimetype,
          req.user?.id || null,
          category
        );
        // 使用查询获取正确ID
        const inserted = prepare('SELECT id FROM images WHERE filename = ? ORDER BY id DESC LIMIT 1').get(file.filename);
        imageId = inserted ? inserted.id : result.lastInsertRowid;
      } catch (dbErr) {
        console.warn('⚠️ 创建图片库记录失败:', dbErr.message);
      }

      return {
        url: fileUrl,
        filename: file.filename,
        originalname: originalname,
        size: file.size,
        mimetype: file.mimetype,
        imageId: imageId
      };
    });

    console.log(`✓ 批量上传成功: ${files.length} 个文件`);
    return success(res, files, '上传成功');
  } catch (err) {
    console.error('上传文件错误:', err);
    return error(res, '上传失败');
  }
}

module.exports = {
  uploadFile,
  uploadMultiple
};
