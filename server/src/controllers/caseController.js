/**
 * 案例控制器
 */
const { prepare } = require('../config/database');
const { success, error, paginate, notFound } = require('../utils/response');

/**
 * 获取案例列表
 */
function getCases(req, res) {
  try {
    const { page = 1, pageSize = 10 } = req.query;
    const offset = (page - 1) * pageSize;

    const countResult = prepare('SELECT COUNT(*) as total FROM cases').get();

    const cases = prepare(`
      SELECT * FROM cases
      ORDER BY created_at DESC
      LIMIT ? OFFSET ?
    `).all(parseInt(pageSize), offset);

    return paginate(res, cases, countResult.total, { page: parseInt(page), pageSize: parseInt(pageSize) });
  } catch (err) {
    console.error('获取案例列表错误:', err);
    return error(res, '获取案例列表失败');
  }
}

/**
 * 获取案例详情
 */
function getCase(req, res) {
  try {
    const { id } = req.params;

    const caseItem = prepare('SELECT * FROM cases WHERE id = ?').get(id);

    if (!caseItem) {
      return notFound(res, '案例不存在');
    }

    return success(res, caseItem);
  } catch (err) {
    console.error('获取案例详情错误:', err);
    return error(res, '获取案例详情失败');
  }
}

/**
 * 创建案例
 */
function createCase(req, res) {
  try {
    const { title, location, cover_image, content, data, seo_title, seo_description, seo_keywords } = req.body;

    if (!title) {
      return error(res, '案例标题不能为空');
    }

    const result = prepare(`
      INSERT INTO cases (title, location, cover_image, content, data, seo_title, seo_description, seo_keywords)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(title, location, cover_image, content, data, seo_title, seo_description, seo_keywords);

    const caseItem = prepare('SELECT * FROM cases WHERE id = ?').get(result.lastInsertRowid);
    return success(res, caseItem, '案例创建成功', 201);
  } catch (err) {
    console.error('创建案例错误:', err);
    return error(res, '创建案例失败');
  }
}

/**
 * 更新案例
 */
function updateCase(req, res) {
  try {
    const { id } = req.params;
    const { title, location, cover_image, content, data, seo_title, seo_description, seo_keywords } = req.body;

    const caseItem = prepare('SELECT * FROM cases WHERE id = ?').get(id);
    if (!caseItem) {
      return notFound(res, '案例不存在');
    }

    const updates = [];
    const values = [];

    if (title !== undefined) { updates.push('title = ?'); values.push(title); }
    if (location !== undefined) { updates.push('location = ?'); values.push(location); }
    if (cover_image !== undefined) { updates.push('cover_image = ?'); values.push(cover_image); }
    if (content !== undefined) { updates.push('content = ?'); values.push(content); }
    if (data !== undefined) { updates.push('data = ?'); values.push(data); }
    if (seo_title !== undefined) { updates.push('seo_title = ?'); values.push(seo_title); }
    if (seo_description !== undefined) { updates.push('seo_description = ?'); values.push(seo_description); }
    if (seo_keywords !== undefined) { updates.push('seo_keywords = ?'); values.push(seo_keywords); }

    if (updates.length > 0) {
      updates.push('updated_at = CURRENT_TIMESTAMP');
      values.push(id);
      prepare(`UPDATE cases SET ${updates.join(', ')} WHERE id = ?`).run(...values);
    }

    const updated = prepare('SELECT * FROM cases WHERE id = ?').get(id);
    return success(res, updated, '案例更新成功');
  } catch (err) {
    console.error('更新案例错误:', err);
    return error(res, '更新案例失败');
  }
}

/**
 * 删除案例
 */
function deleteCase(req, res) {
  try {
    const { id } = req.params;

    const result = prepare('DELETE FROM cases WHERE id = ?').run(id);

    if (result.changes === 0) {
      return notFound(res, '案例不存在');
    }

    return success(res, null, '案例删除成功');
  } catch (err) {
    console.error('删除案例错误:', err);
    return error(res, '删除案例失败');
  }
}

module.exports = {
  getCases,
  getCase,
  createCase,
  updateCase,
  deleteCase
};
