/**
 * 图片库控制器
 */
const path = require('path');
const fs = require('fs');
const { prepare } = require('../config/database');
const { success, error, paginate, notFound } = require('../utils/response');

/**
 * 获取图片列表
 */
function getImages(req, res) {
  try {
    const { page = 1, pageSize = 20, category, keyword } = req.query;
    const offset = (page - 1) * pageSize;

    let whereClause = '1=1';
    const params = [];

    if (category) {
      whereClause += ' AND i.category = ?';
      params.push(category);
    }
    if (keyword) {
      whereClause += ' AND (i.originalname LIKE ? OR i.alt LIKE ?)';
      params.push(`%${keyword}%`, `%${keyword}%`);
    }

    const countResult = prepare(
      `SELECT COUNT(*) as total FROM images i WHERE ${whereClause}`
    ).get(...params);

    const images = prepare(`
      SELECT i.*, u.username as uploader_name
      FROM images i
      LEFT JOIN users u ON i.uploader_id = u.id
      WHERE ${whereClause}
      ORDER BY i.id DESC
      LIMIT ? OFFSET ?
    `).all(...params, parseInt(pageSize), offset);

    return paginate(res, images, countResult.total, { page: parseInt(page), pageSize: parseInt(pageSize) });
  } catch (err) {
    console.error('获取图片列表错误:', err);
    return error(res, '获取图片列表失败');
  }
}

/**
 * 获取单个图片
 */
function getImage(req, res) {
  try {
    const { id } = req.params;
    const image = prepare(`
      SELECT i.*, u.username as uploader_name
      FROM images i
      LEFT JOIN users u ON i.uploader_id = u.id
      WHERE i.id = ?
    `).get(id);

    if (!image) {
      return notFound(res, '图片不存在');
    }

    return success(res, image);
  } catch (err) {
    console.error('获取图片详情错误:', err);
    return error(res, '获取图片详情失败');
  }
}

/**
 * 创建图片记录（上传后调用）
 */
function createImage(req, res) {
  try {
    const { filename, originalname, url, path: filePath, size, mimetype, width, height, alt, category, tags } = req.body;

    if (!filename || !originalname || !url) {
      return error(res, '缺少必要的图片信息');
    }

    const result = prepare(`
      INSERT INTO images (filename, originalname, url, path, size, mimetype, width, height, alt, category, tags, uploader_id)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(filename, originalname, url, filePath, size, mimetype, width, height, alt, category || 'general', tags, req.user?.id);

    const image = prepare('SELECT * FROM images WHERE id = ?').get(result.lastInsertRowid);
    return success(res, image, '图片记录创建成功', 201);
  } catch (err) {
    console.error('创建图片记录错误:', err);
    return error(res, '创建图片记录失败');
  }
}

/**
 * 更新图片信息
 */
function updateImage(req, res) {
  try {
    const { id } = req.params;
    const { alt, category, tags } = req.body;

    const image = prepare('SELECT * FROM images WHERE id = ?').get(id);
    if (!image) {
      return notFound(res, '图片不存在');
    }

    const updates = [];
    const values = [];

    if (alt !== undefined) { updates.push('alt = ?'); values.push(alt); }
    if (category !== undefined) { updates.push('category = ?'); values.push(category); }
    if (tags !== undefined) { updates.push('tags = ?'); values.push(tags); }

    if (updates.length > 0) {
      updates.push('updated_at = CURRENT_TIMESTAMP');
      values.push(id);
      prepare(`UPDATE images SET ${updates.join(', ')} WHERE id = ?`).run(...values);
    }

    const updated = prepare('SELECT * FROM images WHERE id = ?').get(id);
    return success(res, updated, '图片更新成功');
  } catch (err) {
    console.error('更新图片错误:', err);
    return error(res, '更新图片失败');
  }
}

/**
 * 删除图片
 */
function deleteImage(req, res) {
  try {
    const { id } = req.params;

    const image = prepare('SELECT * FROM images WHERE id = ?').get(id);
    if (!image) {
      return notFound(res, '图片不存在');
    }

    // 删除物理文件
    try {
      const fullPath = path.join(__dirname, '../../uploads', image.url.replace('/uploads/', ''));
      if (fs.existsSync(fullPath)) {
        fs.unlinkSync(fullPath);
      }
    } catch (e) {
      console.warn('删除物理文件失败:', e.message);
    }

    prepare('DELETE FROM images WHERE id = ?').run(id);
    return success(res, null, '图片删除成功');
  } catch (err) {
    console.error('删除图片错误:', err);
    return error(res, '删除图片失败');
  }
}

/**
 * 批量删除图片
 */
function deleteImages(req, res) {
  try {
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return error(res, '请选择要删除的图片');
    }

    const placeholders = ids.map(() => '?').join(',');
    const images = prepare(`SELECT * FROM images WHERE id IN (${placeholders})`).all(...ids);

    // 删除物理文件
    for (const image of images) {
      try {
        const fullPath = path.join(__dirname, '../../uploads', image.url.replace('/uploads/', ''));
        if (fs.existsSync(fullPath)) {
          fs.unlinkSync(fullPath);
        }
      } catch (e) {
        console.warn('删除物理文件失败:', e.message);
      }
    }

    prepare(`DELETE FROM images WHERE id IN (${placeholders})`).run(...ids);
    return success(res, { deleted: ids.length }, `成功删除 ${ids.length} 张图片`);
  } catch (err) {
    console.error('批量删除图片错误:', err);
    return error(res, '批量删除图片失败');
  }
}

/**
 * 重命名图片
 */
function renameImage(req, res) {
  try {
    const { id } = req.params;
    const { originalname } = req.body;

    if (!originalname) {
      return error(res, '请输入新的文件名');
    }

    const image = prepare('SELECT * FROM images WHERE id = ?').get(id);
    if (!image) {
      return notFound(res, '图片不存在');
    }

    prepare(`UPDATE images SET originalname = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`).run(originalname, id);

    const updated = prepare('SELECT * FROM images WHERE id = ?').get(id);
    return success(res, updated, '图片重命名成功');
  } catch (err) {
    console.error('重命名图片错误:', err);
    return error(res, '重命名图片失败');
  }
}

/**
 * 获取图片分类列表
 */
function getCategories(req, res) {
  try {
    const categories = prepare(`
      SELECT category, COUNT(*) as count
      FROM images
      GROUP BY category
      ORDER BY count DESC
    `).all();

    return success(res, categories);
  } catch (err) {
    console.error('获取图片分类错误:', err);
    return error(res, '获取图片分类失败');
  }
}

module.exports = {
  getImages,
  getImage,
  createImage,
  updateImage,
  deleteImage,
  deleteImages,
  renameImage,
  getCategories
};
