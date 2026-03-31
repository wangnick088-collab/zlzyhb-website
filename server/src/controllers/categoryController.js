/**
 * 分类控制器
 */
const { prepare } = require('../config/database');
const { success, error, paginate, notFound } = require('../utils/response');

/**
 * 获取分类列表
 */
function getCategories(req, res) {
  try {
    const { type } = req.query;

    let whereClause = '1=1';
    const params = [];

    if (type) {
      whereClause += ' AND c.type = ?';
      params.push(type);
    }

    const categories = prepare(`
      SELECT c.*, p.name as parent_name
      FROM categories c
      LEFT JOIN categories p ON c.parent_id = p.id
      WHERE ${whereClause}
      ORDER BY c.sort_order ASC, c.id ASC
    `).all(...params);

    return success(res, categories);
  } catch (err) {
    console.error('获取分类列表错误:', err);
    return error(res, '获取分类列表失败');
  }
}

/**
 * 获取单个分类
 */
function getCategory(req, res) {
  try {
    const { id } = req.params;

    const category = prepare(`
      SELECT c.*, p.name as parent_name
      FROM categories c
      LEFT JOIN categories p ON c.parent_id = p.id
      WHERE c.id = ?
    `).get(id);

    if (!category) {
      return notFound(res, '分类不存在');
    }

    return success(res, category);
  } catch (err) {
    console.error('获取分类详情错误:', err);
    return error(res, '获取分类详情失败');
  }
}

/**
 * 创建分类
 */
function createCategory(req, res) {
  try {
    const { name, slug, type, parent_id, sort_order } = req.body;

    if (!name || !type) {
      return error(res, '分类名称和类型不能为空');
    }

    // 生成slug
    const categorySlug = slug || name.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');

    const result = prepare(`
      INSERT INTO categories (name, slug, type, parent_id, sort_order)
      VALUES (?, ?, ?, ?, ?)
    `).run(name, categorySlug, type, parent_id || null, sort_order || 0);

    const category = prepare('SELECT * FROM categories WHERE id = ?').get(result.lastInsertRowid);
    return success(res, category, '分类创建成功', 201);
  } catch (err) {
    console.error('创建分类错误:', err);
    return error(res, '创建分类失败');
  }
}

/**
 * 更新分类
 */
function updateCategory(req, res) {
  try {
    const { id } = req.params;
    const { name, slug, type, parent_id, sort_order } = req.body;

    const category = prepare('SELECT * FROM categories WHERE id = ?').get(id);
    if (!category) {
      return notFound(res, '分类不存在');
    }

    const updates = [];
    const values = [];

    if (name !== undefined) { updates.push('name = ?'); values.push(name); }
    if (slug !== undefined) { updates.push('slug = ?'); values.push(slug); }
    if (type !== undefined) { updates.push('type = ?'); values.push(type); }
    if (parent_id !== undefined) { updates.push('parent_id = ?'); values.push(parent_id); }
    if (sort_order !== undefined) { updates.push('sort_order = ?'); values.push(sort_order); }

    if (updates.length > 0) {
      values.push(id);
      prepare(`UPDATE categories SET ${updates.join(', ')} WHERE id = ?`).run(...values);
    }

    const updated = prepare('SELECT * FROM categories WHERE id = ?').get(id);
    return success(res, updated, '分类更新成功');
  } catch (err) {
    console.error('更新分类错误:', err);
    return error(res, '更新分类失败');
  }
}

/**
 * 删除分类
 */
function deleteCategory(req, res) {
  try {
    const { id } = req.params;

    // 检查是否有子分类
    const children = prepare('SELECT COUNT(*) as count FROM categories WHERE parent_id = ?').get(id);
    if (children.count > 0) {
      return error(res, '请先删除子分类');
    }

    // 检查是否有关联内容
    const articles = prepare('SELECT COUNT(*) as count FROM articles WHERE category_id = ?').get(id);
    const products = prepare('SELECT COUNT(*) as count FROM products WHERE category_id = ?').get(id);

    if (articles.count > 0 || products.count > 0) {
      return error(res, '该分类下有关联内容，无法删除');
    }

    const result = prepare('DELETE FROM categories WHERE id = ?').run(id);

    if (result.changes === 0) {
      return notFound(res, '分类不存在');
    }

    return success(res, null, '分类删除成功');
  } catch (err) {
    console.error('删除分类错误:', err);
    return error(res, '删除分类失败');
  }
}

module.exports = {
  getCategories,
  getCategory,
  createCategory,
  updateCategory,
  deleteCategory
};
