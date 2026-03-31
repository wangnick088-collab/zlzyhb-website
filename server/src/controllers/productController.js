/**
 * 产品控制器
 */
const { prepare } = require('../config/database');
const { success, error, paginate, notFound } = require('../utils/response');

/**
 * 获取产品列表
 */
function getProducts(req, res) {
  try {
    const { page = 1, pageSize = 12, category_id, keyword } = req.query;
    const offset = (page - 1) * pageSize;

    let whereClause = "p.status = 'active'";
    const params = [];

    if (category_id) {
      whereClause += ' AND p.category_id = ?';
      params.push(category_id);
    }
    if (keyword) {
      whereClause += ' AND (p.name LIKE ? OR p.model LIKE ?)';
      params.push(`%${keyword}%`, `%${keyword}%`);
    }

    const countResult = prepare(
      `SELECT COUNT(*) as total FROM products p WHERE ${whereClause}`
    ).get(...params);

    const products = prepare(`
      SELECT p.*, c.name as category_name
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE ${whereClause}
      ORDER BY p.featured DESC, p.id ASC
      LIMIT ? OFFSET ?
    `).all(...params, parseInt(pageSize), offset);

    return paginate(res, products, countResult.total, { page: parseInt(page), pageSize: parseInt(pageSize) });
  } catch (err) {
    console.error('获取产品列表错误:', err);
    return error(res, '获取产品列表失败');
  }
}

/**
 * 获取产品详情
 */
function getProduct(req, res) {
  try {
    const { id } = req.params;

    const product = prepare(`
      SELECT p.*, c.name as category_name
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.id = ?
    `).get(id);

    if (!product) {
      return notFound(res, '产品不存在');
    }

    return success(res, product);
  } catch (err) {
    console.error('获取产品详情错误:', err);
    return error(res, '获取产品详情失败');
  }
}

/**
 * 创建产品
 */
function createProduct(req, res) {
  try {
    const { name, category_id, model, price, images, cover_image, featured, parameters, description, seo_title, seo_description, seo_keywords } = req.body;

    if (!name) {
      return error(res, '产品名称不能为空');
    }

    // 首页展示检查：最多6个
    if (featured) {
      const count = prepare("SELECT COUNT(*) as cnt FROM products WHERE featured = 1").get();
      if (count.cnt >= 6) {
        return error(res, '首页展示产品已达上限6个，请先取消其他产品的首页展示');
      }
    }

    const result = prepare(`
      INSERT INTO products (name, category_id, model, price, images, cover_image, featured, parameters, description, seo_title, seo_description, seo_keywords)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(name, category_id, model, price, images, cover_image, featured ? 1 : 0, parameters, description, seo_title, seo_description, seo_keywords);

    const product = prepare('SELECT * FROM products WHERE id = ?').get(result.lastInsertRowid);
    return success(res, product, '产品创建成功', 201);
  } catch (err) {
    console.error('创建产品错误:', err);
    return error(res, '创建产品失败');
  }
}

/**
 * 更新产品
 */
function updateProduct(req, res) {
  try {
    const { id } = req.params;
    const { name, category_id, model, price, images, cover_image, featured, parameters, description, status, seo_title, seo_description, seo_keywords } = req.body;

    const product = prepare('SELECT * FROM products WHERE id = ?').get(id);
    if (!product) {
      return notFound(res, '产品不存在');
    }

    // 首页展示检查：最多6个（仅在开启时检查，且排除当前产品）
    if (featured && !product.featured) {
      const count = prepare("SELECT COUNT(*) as cnt FROM products WHERE featured = 1 AND id != ?").get(id);
      if (count.cnt >= 6) {
        return error(res, '首页展示产品已达上限6个，请先取消其他产品的首页展示');
      }
    }

    const updates = [];
    const values = [];

    if (name !== undefined) { updates.push('name = ?'); values.push(name); }
    if (category_id !== undefined) { updates.push('category_id = ?'); values.push(category_id); }
    if (model !== undefined) { updates.push('model = ?'); values.push(model); }
    if (price !== undefined) { updates.push('price = ?'); values.push(price); }
    if (images !== undefined) { updates.push('images = ?'); values.push(images); }
    if (cover_image !== undefined) { updates.push('cover_image = ?'); values.push(cover_image); }
    if (featured !== undefined) { updates.push('featured = ?'); values.push(featured ? 1 : 0); }
    if (parameters !== undefined) { updates.push('parameters = ?'); values.push(parameters); }
    if (description !== undefined) { updates.push('description = ?'); values.push(description); }
    if (status !== undefined) { updates.push('status = ?'); values.push(status); }
    if (seo_title !== undefined) { updates.push('seo_title = ?'); values.push(seo_title); }
    if (seo_description !== undefined) { updates.push('seo_description = ?'); values.push(seo_description); }
    if (seo_keywords !== undefined) { updates.push('seo_keywords = ?'); values.push(seo_keywords); }

    if (updates.length > 0) {
      updates.push('updated_at = CURRENT_TIMESTAMP');
      values.push(id);
      prepare(`UPDATE products SET ${updates.join(', ')} WHERE id = ?`).run(...values);
    }

    const updated = prepare('SELECT * FROM products WHERE id = ?').get(id);
    return success(res, updated, '产品更新成功');
  } catch (err) {
    console.error('更新产品错误:', err);
    return error(res, '更新产品失败');
  }
}

/**
 * 删除产品
 */
function deleteProduct(req, res) {
  try {
    const { id } = req.params;

    const result = prepare('DELETE FROM products WHERE id = ?').run(id);

    if (result.changes === 0) {
      return notFound(res, '产品不存在');
    }

    return success(res, null, '产品删除成功');
  } catch (err) {
    console.error('删除产品错误:', err);
    return error(res, '删除产品失败');
  }
}

module.exports = {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct
};
