/**
 * 询价控制器
 */
const { prepare } = require('../config/database');
const { success, error, paginate, notFound } = require('../utils/response');

/**
 * 获取询价列表
 */
function getInquiries(req, res) {
  try {
    const { page = 1, pageSize = 10, status } = req.query;
    const offset = (page - 1) * pageSize;

    let whereClause = '1=1';
    const params = [];

    if (status) {
      whereClause += ' AND status = ?';
      params.push(status);
    }

    const countResult = prepare(
      `SELECT COUNT(*) as total FROM inquiries WHERE ${whereClause}`
    ).get(...params);

    const inquiries = prepare(`
      SELECT * FROM inquiries
      WHERE ${whereClause}
      ORDER BY created_at DESC
      LIMIT ? OFFSET ?
    `).all(...params, parseInt(pageSize), offset);

    return paginate(res, inquiries, countResult.total, { page: parseInt(page), pageSize: parseInt(pageSize) });
  } catch (err) {
    console.error('获取询价列表错误:', err);
    return error(res, '获取询价列表失败');
  }
}

/**
 * 提交询价
 */
function createInquiry(req, res) {
  try {
    const { name, company, phone, email, message, scale } = req.body;

    if (!name || !phone) {
      return error(res, '姓名和电话不能为空');
    }

    const result = prepare(`
      INSERT INTO inquiries (name, company, phone, email, message, scale)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(name, company, phone, email, message, scale);

    const inquiry = prepare('SELECT * FROM inquiries WHERE id = ?').get(result.lastInsertRowid);
    return success(res, inquiry, '询价提交成功，我们会尽快联系您', 201);
  } catch (err) {
    console.error('提交询价错误:', err);
    return error(res, '提交询价失败');
  }
}

/**
 * 更新询价状态
 */
function updateInquiry(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const inquiry = prepare('SELECT * FROM inquiries WHERE id = ?').get(id);
    if (!inquiry) {
      return notFound(res, '询价不存在');
    }

    prepare('UPDATE inquiries SET status = ? WHERE id = ?').run(status, id);

    const updated = prepare('SELECT * FROM inquiries WHERE id = ?').get(id);
    return success(res, updated, '状态更新成功');
  } catch (err) {
    console.error('更新询价错误:', err);
    return error(res, '更新询价失败');
  }
}

/**
 * 删除询价
 */
function deleteInquiry(req, res) {
  try {
    const { id } = req.params;

    const result = prepare('DELETE FROM inquiries WHERE id = ?').run(id);

    if (result.changes === 0) {
      return notFound(res, '询价不存在');
    }

    return success(res, null, '删除成功');
  } catch (err) {
    console.error('删除询价错误:', err);
    return error(res, '删除失败');
  }
}

module.exports = {
  getInquiries,
  createInquiry,
  updateInquiry,
  deleteInquiry
};
