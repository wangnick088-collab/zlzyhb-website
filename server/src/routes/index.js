/**
 * 公共API路由（无需认证）
 */
const express = require('express');
const router = express.Router();
const { prepare } = require('../config/database');

// 获取前台文章列表
router.get('/articles', (req, res) => {
  try {
    const { page = 1, pageSize = 10, category_id } = req.query;
    const offset = (page - 1) * pageSize;

    let whereClause = "status = 'published'";
    const params = [];

    if (category_id) {
      whereClause += ' AND category_id = ?';
      params.push(category_id);
    }

    const countResult = prepare(
      `SELECT COUNT(*) as total FROM articles WHERE ${whereClause}`
    ).get(...params);

    const articles = prepare(`
      SELECT a.id, a.title, a.excerpt, a.cover_image, a.published_at, a.tags,
             c.name as category_name
      FROM articles a
      LEFT JOIN categories c ON a.category_id = c.id
      WHERE ${whereClause}
      ORDER BY a.published_at DESC
      LIMIT ? OFFSET ?
    `).all(...params, parseInt(pageSize), offset);

    res.json({
      success: true,
      data: {
        list: articles,
        pagination: {
          total: countResult.total,
          page: parseInt(page),
          pageSize: parseInt(pageSize),
          totalPages: Math.ceil(countResult.total / parseInt(pageSize))
        }
      }
    });
  } catch (err) {
    console.error('获取文章列表错误:', err);
    res.status(500).json({ success: false, message: '获取文章列表失败' });
  }
});

// 获取前台文章详情
router.get('/articles/:id', (req, res) => {
  try {
    const { id } = req.params;

    const article = prepare(`
      SELECT a.*, c.name as category_name, u.username as author_name
      FROM articles a
      LEFT JOIN categories c ON a.category_id = c.id
      LEFT JOIN users u ON a.author_id = u.id
      WHERE a.id = ? AND a.status = 'published'
    `).get(id);

    if (!article) {
      return res.status(404).json({ success: false, message: '文章不存在' });
    }

    res.json({ success: true, data: article });
  } catch (err) {
    console.error('获取文章详情错误:', err);
    res.status(500).json({ success: false, message: '获取文章详情失败' });
  }
});

// 获取前台产品列表
router.get('/products', (req, res) => {
  try {
    const { category_id } = req.query;

    let whereClause = "status = 'active'";
    const params = [];

    if (category_id) {
      whereClause += ' AND category_id = ?';
      params.push(category_id);
    }

    const products = prepare(`
      SELECT p.id, p.name, p.model, p.price, p.images, p.cover_image, p.featured, p.parameters, p.description,
             c.name as category_name
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE ${whereClause}
      ORDER BY p.featured DESC, p.id ASC
    `).all(...params);

    res.json({ success: true, data: products });
  } catch (err) {
    console.error('获取产品列表错误:', err);
    res.status(500).json({ success: false, message: '获取产品列表失败' });
  }
});

// 获取前台产品详情
router.get('/products/:id', (req, res) => {
  try {
    const { id } = req.params;

    const product = prepare(`
      SELECT p.*, c.name as category_name
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.id = ? AND p.status = 'active'
    `).get(id);

    if (!product) {
      return res.status(404).json({ success: false, message: '产品不存在' });
    }

    res.json({ success: true, data: product });
  } catch (err) {
    console.error('获取产品详情错误:', err);
    res.status(500).json({ success: false, message: '获取产品详情失败' });
  }
});

// 获取前台案例列表
router.get('/cases', (req, res) => {
  try {
    const cases = prepare(`
      SELECT id, title, location, cover_image, data
      FROM cases
      ORDER BY created_at DESC
    `).all();

    // 处理 cover_image 双重编码问题
    const normalized = cases.map(c => {
      if (c.cover_image && typeof c.cover_image === 'string') {
        try {
          let imgs = c.cover_image
          if (imgs.startsWith('[')) {
            imgs = JSON.parse(imgs)
          }
          if (typeof imgs === 'string' && imgs.startsWith('[')) {
            imgs = JSON.parse(imgs)
          }
          c.cover_image = imgs
        } catch (e) {}
      }
      return c
    })

    res.json({ success: true, data: normalized });
  } catch (err) {
    console.error('获取案例列表错误:', err);
    res.status(500).json({ success: false, message: '获取案例列表失败' });
  }
});

// 获取前台案例详情
router.get('/cases/:id', (req, res) => {
  try {
    const { id } = req.params;

    const caseItem = prepare('SELECT * FROM cases WHERE id = ?').get(id);

    if (!caseItem) {
      return res.status(404).json({ success: false, message: '案例不存在' });
    }

    // 处理 cover_image 双重编码问题
    if (caseItem.cover_image && typeof caseItem.cover_image === 'string') {
      try {
        let imgs = caseItem.cover_image
        if (imgs.startsWith('[')) {
          imgs = JSON.parse(imgs)
        }
        if (typeof imgs === 'string' && imgs.startsWith('[')) {
          imgs = JSON.parse(imgs)
        }
        caseItem.cover_image = imgs
      } catch (e) {}
    }

    res.json({ success: true, data: caseItem });
  } catch (err) {
    console.error('获取案例详情错误:', err);
    res.status(500).json({ success: false, message: '获取案例详情失败' });
  }
});

// 获取前台分类列表
router.get('/categories', (req, res) => {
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
    res.json({ success: true, data: categories });
  } catch (err) {
    console.error('获取分类列表错误:', err);
    res.status(500).json({ success: false, message: '获取分类列表失败' });
  }
});

module.exports = router;
