/**
 * 文章控制器
 */
const { prepare } = require('../config/database');
const { success, error, paginate, notFound } = require('../utils/response');

/**
 * 获取文章列表
 */
function getArticles(req, res) {
  try {
    const { page = 1, pageSize = 10, category_id, status, keyword } = req.query;
    const offset = (page - 1) * pageSize;

    let whereClause = '1=1';
    const params = [];

    if (category_id) {
      whereClause += ' AND a.category_id = ?';
      params.push(category_id);
    }
    if (status) {
      whereClause += ' AND a.status = ?';
      params.push(status);
    }
    if (keyword) {
      whereClause += ' AND (a.title LIKE ? OR a.content LIKE ?)';
      params.push(`%${keyword}%`, `%${keyword}%`);
    }

    whereClause += ' AND a.status = ?';
    params.push('published');

    const countResult = prepare(
      `SELECT COUNT(*) as total FROM articles a WHERE ${whereClause}`
    ).get(...params);

    const articles = prepare(`
      SELECT a.*, c.name as category_name, u.username as author_name
      FROM articles a
      LEFT JOIN categories c ON a.category_id = c.id
      LEFT JOIN users u ON a.author_id = u.id
      WHERE ${whereClause}
      ORDER BY a.published_at DESC
      LIMIT ? OFFSET ?
    `).all(...params, parseInt(pageSize), offset);

    return paginate(res, articles, countResult.total, { page: parseInt(page), pageSize: parseInt(pageSize) });
  } catch (err) {
    console.error('获取文章列表错误:', err);
    return error(res, '获取文章列表失败');
  }
}

/**
 * 获取文章详情
 */
function getArticle(req, res) {
  try {
    const { id } = req.params;

    const article = prepare(`
      SELECT a.*, c.name as category_name, u.username as author_name
      FROM articles a
      LEFT JOIN categories c ON a.category_id = c.id
      LEFT JOIN users u ON a.author_id = u.id
      WHERE a.id = ?
    `).get(id);

    if (!article) {
      return notFound(res, '文章不存在');
    }

    return success(res, article);
  } catch (err) {
    console.error('获取文章详情错误:', err);
    return error(res, '获取文章详情失败');
  }
}

/**
 * 创建文章
 */
function createArticle(req, res) {
  try {
    const { title, content, excerpt, cover_image, category_id, tags, seo_title, seo_description, seo_keywords } = req.body;

    if (!title) {
      return error(res, '文章标题不能为空');
    }

    const result = prepare(`
      INSERT INTO articles (title, content, excerpt, cover_image, category_id, tags, author_id, status, seo_title, seo_description, seo_keywords)
      VALUES (?, ?, ?, ?, ?, ?, ?, 'draft', ?, ?, ?)
    `).run(title, content, excerpt, cover_image, category_id, tags, req.user?.id, seo_title, seo_description, seo_keywords);

    const article = prepare('SELECT * FROM articles WHERE id = ?').get(result.lastInsertRowid);

    return success(res, article, '文章创建成功', 201);
  } catch (err) {
    console.error('创建文章错误:', err);
    return error(res, '创建文章失败');
  }
}

/**
 * 更新文章
 */
function updateArticle(req, res) {
  try {
    const { id } = req.params;
    const { title, content, excerpt, cover_image, category_id, tags, status, seo_title, seo_description, seo_keywords } = req.body;

    const article = prepare('SELECT * FROM articles WHERE id = ?').get(id);
    if (!article) {
      return notFound(res, '文章不存在');
    }

    const updates = [];
    const values = [];

    if (title !== undefined) { updates.push('title = ?'); values.push(title); }
    if (content !== undefined) { updates.push('content = ?'); values.push(content); }
    if (excerpt !== undefined) { updates.push('excerpt = ?'); values.push(excerpt); }
    if (cover_image !== undefined) { updates.push('cover_image = ?'); values.push(cover_image); }
    if (category_id !== undefined) { updates.push('category_id = ?'); values.push(category_id); }
    if (tags !== undefined) { updates.push('tags = ?'); values.push(tags); }
    if (status !== undefined) { updates.push('status = ?'); values.push(status); }
    if (seo_title !== undefined) { updates.push('seo_title = ?'); values.push(seo_title); }
    if (seo_description !== undefined) { updates.push('seo_description = ?'); values.push(seo_description); }
    if (seo_keywords !== undefined) { updates.push('seo_keywords = ?'); values.push(seo_keywords); }

    if (updates.length > 0) {
      updates.push('updated_at = CURRENT_TIMESTAMP');
      values.push(id);
      prepare(`UPDATE articles SET ${updates.join(', ')} WHERE id = ?`).run(...values);
    }

    const updated = prepare('SELECT * FROM articles WHERE id = ?').get(id);
    return success(res, updated, '文章更新成功');
  } catch (err) {
    console.error('更新文章错误:', err);
    return error(res, '更新文章失败');
  }
}

/**
 * 删除文章
 */
function deleteArticle(req, res) {
  try {
    const { id } = req.params;

    const result = prepare('DELETE FROM articles WHERE id = ?').run(id);

    if (result.changes === 0) {
      return notFound(res, '文章不存在');
    }

    return success(res, null, '文章删除成功');
  } catch (err) {
    console.error('删除文章错误:', err);
    return error(res, '删除文章失败');
  }
}

/**
 * 发布文章
 */
function publishArticle(req, res) {
  try {
    const { id } = req.params;

    const article = prepare('SELECT * FROM articles WHERE id = ?').get(id);
    if (!article) {
      return notFound(res, '文章不存在');
    }

    prepare(`
      UPDATE articles 
      SET status = 'published', published_at = datetime('now'), updated_at = datetime('now')
      WHERE id = ?
    `).run(id);

    const updated = prepare('SELECT * FROM articles WHERE id = ?').get(id);
    return success(res, updated, '文章发布成功');
  } catch (err) {
    console.error('发布文章错误:', err);
    return error(res, '文章发布失败');
  }
}

/**
 * 获取分类列表
 */
function getCategories(req, res) {
  try {
    const { type } = req.query;
    let sql = 'SELECT * FROM categories';
    const params = [];

    if (type) {
      sql += ' WHERE type = ?';
      params.push(type);
    }

    sql += ' ORDER BY sort_order ASC, id ASC';

    const categories = prepare(sql).all(...params);
    return success(res, categories);
  } catch (err) {
    console.error('获取分类列表错误:', err);
    return error(res, '获取分类列表失败');
  }
}

/**
 * 创建分类
 */
function createCategory(req, res) {
  try {
    const { name, slug, type, parent_id, sort_order } = req.body;

    if (!name || !slug || !type) {
      return error(res, '分类名称、别名和类型不能为空');
    }

    const result = prepare(`
      INSERT INTO categories (name, slug, type, parent_id, sort_order)
      VALUES (?, ?, ?, ?, ?)
    `).run(name, slug, type, parent_id || null, sort_order || 0);

    const category = prepare('SELECT * FROM categories WHERE id = ?').get(result.lastInsertRowid);
    return success(res, category, '分类创建成功', 201);
  } catch (err) {
    console.error('创建分类错误:', err);
    return error(res, '创建分类失败');
  }
}

module.exports = {
  getArticles,
  getArticle,
  createArticle,
  updateArticle,
  deleteArticle,
  publishArticle,
  getCategories,
  createCategory
};
