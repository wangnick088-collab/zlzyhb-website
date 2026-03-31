/**
 * 访问量统计控制器
 */
const { prepare } = require('../config/database');
const { success, error, paginate, notFound } = require('../utils/response');

/**
 * 获取访问量统计列表（管理后台）
 */
function getViewsStats(req, res) {
  try {
    const { type, page = 1, pageSize = 10, sortBy = 'views', order = 'desc' } = req.query;
    const offset = (page - 1) * pageSize;

    let whereClause = '1=1';
    const params = [];

    if (type) {
      whereClause += ' AND pv.content_type = ?';
      params.push(type);
    }

    // 排序字段安全处理
    const validSortFields = ['views', 'last_viewed', 'content_type'];
    const sortField = validSortFields.includes(sortBy) ? sortBy : 'views';
    const sortOrder = order.toLowerCase() === 'asc' ? 'ASC' : 'DESC';

    // 获取总数
    const countResult = prepare(
      `SELECT COUNT(*) as total FROM page_views pv WHERE ${whereClause}`
    ).get(...params);

    // 获取访问量统计
    const stats = prepare(`
      SELECT pv.*, 
             CASE 
               WHEN pv.content_type = 'article' THEN a.title
               WHEN pv.content_type = 'product' THEN p.name
               WHEN pv.content_type = 'case' THEN c.title
               ELSE ''
             END as content_title,
             CASE 
               WHEN pv.content_type = 'article' THEN a.cover_image
               WHEN pv.content_type = 'product' THEN p.images
               WHEN pv.content_type = 'case' THEN c.cover_image
               ELSE ''
             END as cover_image
      FROM page_views pv
      LEFT JOIN articles a ON pv.content_type = 'article' AND pv.content_id = a.id
      LEFT JOIN products p ON pv.content_type = 'product' AND pv.content_id = p.id
      LEFT JOIN cases c ON pv.content_type = 'case' AND pv.content_id = c.id
      WHERE ${whereClause}
      ORDER BY pv.${sortField} ${sortOrder}
      LIMIT ? OFFSET ?
    `).all(...params, parseInt(pageSize), offset);

    return paginate(res, stats, countResult.total, { page: parseInt(page), pageSize: parseInt(pageSize) });
  } catch (err) {
    console.error('获取访问量统计错误:', err);
    return error(res, '获取访问量统计失败');
  }
}

/**
 * 增加访问量（公开接口）
 */
function incrementViews(req, res) {
  try {
    const { type, id } = req.params;

    if (!type || !id) {
      return error(res, '类型和ID不能为空');
    }

    // 验证内容类型
    const validTypes = ['article', 'product', 'case'];
    if (!validTypes.includes(type)) {
      return error(res, '无效的内容类型');
    }

    // 验证内容是否存在
    let contentExists = false;
    if (type === 'article') {
      contentExists = prepare('SELECT id FROM articles WHERE id = ?').get(id);
    } else if (type === 'product') {
      contentExists = prepare('SELECT id FROM products WHERE id = ?').get(id);
    } else if (type === 'case') {
      contentExists = prepare('SELECT id FROM cases WHERE id = ?').get(id);
    }

    if (!contentExists) {
      return notFound(res, '内容不存在');
    }

    // 检查是否已有记录
    const existing = prepare(
      'SELECT * FROM page_views WHERE content_type = ? AND content_id = ?'
    ).get(type, id);

    if (existing) {
      // 更新访问量
      prepare(`
        UPDATE page_views 
        SET views = views + 1, last_viewed = datetime('now')
        WHERE content_type = ? AND content_id = ?
      `).run(type, id);
    } else {
      // 插入新记录
      prepare(`
        INSERT INTO page_views (content_type, content_id, views, last_viewed)
        VALUES (?, ?, 1, datetime('now'))
      `).run(type, id);
    }

    const updated = prepare(
      'SELECT * FROM page_views WHERE content_type = ? AND content_id = ?'
    ).get(type, id);

    return success(res, updated, '访问量更新成功');
  } catch (err) {
    console.error('增加访问量错误:', err);
    return error(res, '增加访问量失败');
  }
}

/**
 * 获取热门内容排行
 */
function getPopularContent(req, res) {
  try {
    const { type = 'article', limit = 10 } = req.query;

    const validTypes = ['article', 'product', 'case'];
    if (!validTypes.includes(type)) {
      return error(res, '无效的内容类型');
    }

    let items = [];

    if (type === 'article') {
      items = prepare(`
        SELECT pv.content_id as id, pv.views, a.title as name, a.cover_image, a.published_at,
               c.name as category_name
        FROM page_views pv
        JOIN articles a ON pv.content_id = a.id AND pv.content_type = 'article'
        LEFT JOIN categories c ON a.category_id = c.id
        WHERE a.status = 'published'
        ORDER BY pv.views DESC
        LIMIT ?
      `).all(parseInt(limit));
    } else if (type === 'product') {
      items = prepare(`
        SELECT pv.content_id as id, pv.views, p.name, p.images, p.price,
               c.name as category_name
        FROM page_views pv
        JOIN products p ON pv.content_id = p.id AND pv.content_type = 'product'
        LEFT JOIN categories c ON p.category_id = c.id
        WHERE p.status = 'active'
        ORDER BY pv.views DESC
        LIMIT ?
      `).all(parseInt(limit));
    } else if (type === 'case') {
      items = prepare(`
        SELECT pv.content_id as id, pv.views, c.title as name, c.cover_image, c.location
        FROM page_views pv
        JOIN cases c ON pv.content_id = c.id AND pv.content_type = 'case'
        ORDER BY pv.views DESC
        LIMIT ?
      `).all(parseInt(limit));
    }

    return success(res, items);
  } catch (err) {
    console.error('获取热门内容错误:', err);
    return error(res, '获取热门内容失败');
  }
}

/**
 * 获取全站访问概览
 */
function getOverview(req, res) {
  try {
    // 总访问量
    const totalViews = prepare(`
      SELECT SUM(views) as total FROM page_views
    `).get();

    // 按类型统计
    const byType = prepare(`
      SELECT content_type, SUM(views) as total_views, COUNT(*) as item_count
      FROM page_views
      GROUP BY content_type
    `).all();

    // 今日访问量
    const todayViews = prepare(`
      SELECT SUM(views) as total FROM page_views
      WHERE date(last_viewed) = date('now')
    `).get();

    // 本周访问量
    const weekViews = prepare(`
      SELECT SUM(views) as total FROM page_views
      WHERE date(last_viewed) >= date('now', '-7 days')
    `).get();

    // 本月访问量
    const monthViews = prepare(`
      SELECT SUM(views) as total FROM page_views
      WHERE date(last_viewed) >= date('now', '-30 days')
    `).get();

    return success(res, {
      total: totalViews.total || 0,
      today: todayViews.total || 0,
      week: weekViews.total || 0,
      month: monthViews.total || 0,
      byType: byType
    });
  } catch (err) {
    console.error('获取访问概览错误:', err);
    return error(res, '获取访问概览失败');
  }
}

/**
 * 获取单个内容的访问量
 */
function getContentViews(req, res) {
  try {
    const { type, id } = req.params;

    const stats = prepare(
      'SELECT * FROM page_views WHERE content_type = ? AND content_id = ?'
    ).get(type, id);

    if (!stats) {
      return success(res, { views: 0, last_viewed: null });
    }

    return success(res, stats);
  } catch (err) {
    console.error('获取内容访问量错误:', err);
    return error(res, '获取内容访问量失败');
  }
}

module.exports = {
  getViewsStats,
  incrementViews,
  getPopularContent,
  getOverview,
  getContentViews
};
