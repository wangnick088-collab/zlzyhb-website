/**
 * SEO设置控制器
 */
const { prepare } = require('../config/database');
const { success, error, notFound } = require('../utils/response');

/**
 * 获取所有SEO设置
 */
function getSeoSettings(req, res) {
  try {
    const settings = prepare('SELECT * FROM seo_settings ORDER BY id').all();
    return success(res, settings);
  } catch (err) {
    console.error('获取SEO设置错误:', err);
    return error(res, '获取SEO设置失败');
  }
}

/**
 * 获取单个页面SEO设置
 */
function getSeoByPageType(req, res) {
  try {
    const { pageType } = req.params;

    const setting = prepare('SELECT * FROM seo_settings WHERE page_type = ?').get(pageType);

    if (!setting) {
      return notFound(res, 'SEO设置不存在');
    }

    return success(res, setting);
  } catch (err) {
    console.error('获取SEO设置错误:', err);
    return error(res, '获取SEO设置失败');
  }
}

/**
 * 更新SEO设置 (含GEO)
 */
function updateSeoSettings(req, res) {
  try {
    const { pageType } = req.params;
    const { 
      meta_title, meta_description, meta_keywords,
      og_title, og_description, og_image,
      twitter_title, twitter_description, twitter_image,
      schema_type, schema_json,
      geo_brand_name, geo_description, geo_faq, geo_eat
    } = req.body;

    // 检查设置是否存在
    const existing = prepare('SELECT * FROM seo_settings WHERE page_type = ?').get(pageType);

    if (existing) {
      // 更新
      const updates = [];
      const values = [];

      if (meta_title !== undefined) { updates.push('meta_title = ?'); values.push(meta_title); }
      if (meta_description !== undefined) { updates.push('meta_description = ?'); values.push(meta_description); }
      if (meta_keywords !== undefined) { updates.push('meta_keywords = ?'); values.push(meta_keywords); }
      if (og_title !== undefined) { updates.push('og_title = ?'); values.push(og_title); }
      if (og_description !== undefined) { updates.push('og_description = ?'); values.push(og_description); }
      if (og_image !== undefined) { updates.push('og_image = ?'); values.push(og_image); }
      if (twitter_title !== undefined) { updates.push('twitter_title = ?'); values.push(twitter_title); }
      if (twitter_description !== undefined) { updates.push('twitter_description = ?'); values.push(twitter_description); }
      if (twitter_image !== undefined) { updates.push('twitter_image = ?'); values.push(twitter_image); }
      if (schema_type !== undefined) { updates.push('schema_type = ?'); values.push(schema_type); }
      if (schema_json !== undefined) { updates.push('schema_json = ?'); values.push(schema_json); }
      if (geo_brand_name !== undefined) { updates.push('geo_brand_name = ?'); values.push(geo_brand_name); }
      if (geo_description !== undefined) { updates.push('geo_description = ?'); values.push(geo_description); }
      if (geo_faq !== undefined) { updates.push('geo_faq = ?'); values.push(geo_faq); }
      if (geo_eat !== undefined) { updates.push('geo_eat = ?'); values.push(geo_eat); }

      if (updates.length > 0) {
        updates.push('updated_at = datetime(\'now\')');
        values.push(pageType);
        
        prepare(`UPDATE seo_settings SET ${updates.join(', ')} WHERE page_type = ?`).run(...values);
      }
    } else {
      // 插入新记录
      prepare(`
        INSERT INTO seo_settings (
          page_type, meta_title, meta_description, meta_keywords,
          og_title, og_description, og_image,
          twitter_title, twitter_description, twitter_image,
          schema_type, schema_json,
          geo_brand_name, geo_description, geo_faq, geo_eat
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        pageType,
        meta_title || '',
        meta_description || '',
        meta_keywords || '',
        og_title || '',
        og_description || '',
        og_image || '',
        twitter_title || '',
        twitter_description || '',
        twitter_image || '',
        schema_type || '',
        schema_json || '',
        geo_brand_name || '',
        geo_description || '',
        geo_faq || '',
        geo_eat || ''
      );
    }

    const updated = prepare('SELECT * FROM seo_settings WHERE page_type = ?').get(pageType);
    return success(res, updated, 'SEO设置更新成功');
  } catch (err) {
    console.error('更新SEO设置错误:', err);
    return error(res, '更新SEO设置失败');
  }
}

/**
 * 批量更新SEO设置
 */
function batchUpdateSeo(req, res) {
  try {
    const { settings } = req.body;

    if (!Array.isArray(settings)) {
      return error(res, '设置数据格式错误');
    }

    for (const item of settings) {
      const { page_type, meta_title, meta_description, meta_keywords,
              og_title, og_description, og_image,
              twitter_title, twitter_description, twitter_image,
              schema_type, schema_json } = item;

      if (!page_type) continue;

      const existing = prepare('SELECT * FROM seo_settings WHERE page_type = ?').get(page_type);

      if (existing) {
        prepare(`
          UPDATE seo_settings SET 
            meta_title = ?, meta_description = ?, meta_keywords = ?,
            og_title = ?, og_description = ?, og_image = ?,
            twitter_title = ?, twitter_description = ?, twitter_image = ?,
            schema_type = ?, schema_json = ?,
            updated_at = datetime('now')
          WHERE page_type = ?
        `).run(
          meta_title, meta_description, meta_keywords,
          og_title, og_description, og_image,
          twitter_title, twitter_description, twitter_image,
          schema_type, schema_json,
          page_type
        );
      } else {
        prepare(`
          INSERT INTO seo_settings (
            page_type, meta_title, meta_description, meta_keywords,
            og_title, og_description, og_image,
            twitter_title, twitter_description, twitter_image,
            schema_type, schema_json
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `).run(
          page_type, meta_title || '', meta_description || '', meta_keywords || '',
          og_title || '', og_description || '', og_image || '',
          twitter_title || '', twitter_description || '', twitter_image || '',
          schema_type || '', schema_json || ''
        );
      }
    }

    return success(res, null, '批量更新成功');
  } catch (err) {
    console.error('批量更新SEO设置错误:', err);
    return error(res, '批量更新SEO设置失败');
  }
}

/**
 * SEO预览
 */
function seoPreview(req, res) {
  try {
    const { pageType, contentId, contentType } = req.query;

    let metaTitle = '';
    let metaDescription = '';
    let metaKeywords = '';
    let ogTitle = '';
    let ogDescription = '';
    let ogImage = '';
    let schemaJson = '';
    // GEO
    let geoBrandName = '';
    let geoDescription = '';
    let geoEat = '';
    let geoFaq = '';

    // 获取SEO设置
    if (pageType) {
      const setting = prepare('SELECT * FROM seo_settings WHERE page_type = ?').get(pageType);
      if (setting) {
        metaTitle = setting.meta_title || '';
        metaDescription = setting.meta_description || '';
        metaKeywords = setting.meta_keywords || '';
        ogTitle = setting.og_title || setting.meta_title || '';
        ogDescription = setting.og_description || setting.meta_description || '';
        ogImage = setting.og_image || '';
        schemaJson = setting.schema_json || '';
        // GEO 字段
        geoBrandName = setting.geo_brand_name || '';
        geoDescription = setting.geo_description || '';
        geoEat = setting.geo_eat || '';
        geoFaq = setting.geo_faq || '';
      }
    }

    // 如果有内容ID，获取内容详情并替换变量
    if (contentId && contentType) {
      let content = null;
      
      if (contentType === 'article') {
        content = prepare('SELECT title, excerpt, cover_image, seo_title, seo_description, seo_keywords FROM articles WHERE id = ?').get(contentId);
      } else if (contentType === 'product') {
        content = prepare('SELECT name as title, description as excerpt, images, cover_image, seo_title, seo_description, seo_keywords FROM products WHERE id = ?').get(contentId);
      } else if (contentType === 'case') {
        content = prepare('SELECT title, cover_image, seo_title, seo_description, seo_keywords FROM cases WHERE id = ?').get(contentId);
      }

      if (content) {
        // 优先使用内容中设置的SEO数据
        if (content.seo_title) {
          metaTitle = content.seo_title;
        } else {
          metaTitle = metaTitle.replace(/{title}/g, content.title || '');
        }
        
        if (content.seo_description) {
          metaDescription = content.seo_description;
        } else {
          metaDescription = metaDescription.replace(/{title}/g, content.title || '').replace(/{description}/g, content.excerpt || '');
        }
        
        if (content.seo_keywords) {
          metaKeywords = content.seo_keywords;
        }

        ogTitle = ogTitle.replace(/{title}/g, content.title || '');
        ogDescription = ogDescription.replace(/{title}/g, content.title || '').replace(/{description}/g, content.excerpt || '');
        
        // 获取图片
        let img = content.cover_image || content.images || '';
        if (!ogImage && img) {
          ogImage = img.startsWith('http') ? img : '';
        }
      }
    }

    return success(res, {
      meta: {
        title: metaTitle,
        description: metaDescription,
        keywords: metaKeywords
      },
      og: {
        title: ogTitle,
        description: ogDescription,
        image: ogImage
      },
      schema: schemaJson ? JSON.parse(schemaJson) : null,
      geo: {
        brand_name: geoBrandName,
        description: geoDescription,
        eat: geoEat,
        faq: geoFaq
      }
    });
  } catch (err) {
    console.error('SEO预览错误:', err);
    return error(res, 'SEO预览失败');
  }
}

module.exports = {
  getSeoSettings,
  getSeoByPageType,
  updateSeoSettings,
  batchUpdateSeo,
  seoPreview
};
