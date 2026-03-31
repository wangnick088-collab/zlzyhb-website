/**
 * SEO路由 - 生成sitemap.xml和其他SEO相关接口
 */
const express = require('express');
const router = express.Router();
const { prepare } = require('../config/database');

// 生成sitemap.xml
router.get('/sitemap.xml', async (req, res) => {
  try {
    const baseUrl = process.env.BASE_URL || 'https://www.zlzyhb.com';
    
    // 获取所有数据
    const articles = prepare('SELECT id, updated_at FROM articles WHERE status = ?').all('published');
    const products = prepare('SELECT id, updated_at FROM products WHERE status = ?').all('active');
    const cases = prepare('SELECT id, updated_at FROM cases').all();
    
    // 静态页面
    const staticPages = [
      { loc: '', priority: '1.0', changefreq: 'daily' },
      { loc: '/products', priority: '0.9', changefreq: 'weekly' },
      { loc: '/news', priority: '0.8', changefreq: 'daily' },
      { loc: '/cases', priority: '0.8', changefreq: 'weekly' },
      { loc: '/solutions', priority: '0.7', changefreq: 'monthly' },
      { loc: '/support', priority: '0.6', changefreq: 'monthly' },
      { loc: '/about', priority: '0.6', changefreq: 'monthly' },
      { loc: '/contact', priority: '0.7', changefreq: 'monthly' }
    ];
    
    let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
    xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
    
    // 添加静态页面
    for (const page of staticPages) {
      xml += '  <url>\n';
      xml += `    <loc>${baseUrl}${page.loc}</loc>\n`;
      xml += `    <changefreq>${page.changefreq}</changefreq>\n`;
      xml += `    <priority>${page.priority}</priority>\n`;
      xml += '  </url>\n';
    }
    
    // 添加产品页面
    for (const product of products) {
      const lastmod = product.updated_at ? new Date(product.updated_at).toISOString().split('T')[0] : new Date().toISOString().split('T')[0];
      xml += '  <url>\n';
      xml += `    <loc>${baseUrl}/products/${product.id}</loc>\n`;
      xml += `    <lastmod>${lastmod}</lastmod>\n`;
      xml += '    <changefreq>weekly</changefreq>\n';
      xml += '    <priority>0.8</priority>\n';
      xml += '  </url>\n';
    }
    
    // 添加文章页面
    for (const article of articles) {
      const lastmod = article.updated_at ? new Date(article.updated_at).toISOString().split('T')[0] : new Date().toISOString().split('T')[0];
      xml += '  <url>\n';
      xml += `    <loc>${baseUrl}/news/${article.id}</loc>\n`;
      xml += `    <lastmod>${lastmod}</lastmod>\n`;
      xml += '    <changefreq>weekly</changefreq>\n';
      xml += '    <priority>0.7</priority>\n';
      xml += '  </url>\n';
    }
    
    // 添加案例页面
    for (const caseItem of cases) {
      const lastmod = caseItem.updated_at ? new Date(caseItem.updated_at).toISOString().split('T')[0] : new Date().toISOString().split('T')[0];
      xml += '  <url>\n';
      xml += `    <loc>${baseUrl}/cases</loc>\n`;
      xml += `    <lastmod>${lastmod}</lastmod>\n`;
      xml += '    <changefreq>monthly</changefreq>\n';
      xml += '    <priority>0.7</priority>\n';
      xml += '  </url>\n';
    }
    
    xml += '</urlset>';
    
    res.header('Content-Type', 'application/xml');
    res.send(xml);
  } catch (error) {
    console.error('生成sitemap失败:', error);
    res.status(500).send('Error generating sitemap');
  }
});

// robots.txt
router.get('/robots.txt', (req, res) => {
  const baseUrl = process.env.BASE_URL || 'https://www.zlzyhb.com';
  const robots = `User-agent: *
Allow: /
Disallow: /admin/

# Sitemap
Sitemap: ${baseUrl}/api/sitemap.xml
`;
  res.type('text/plain');
  res.send(robots);
});

module.exports = router;
