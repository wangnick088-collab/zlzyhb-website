import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 15000
})

// 请求拦截器
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// 响应拦截器
api.interceptors.response.use(
  response => response.data,
  error => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/admin'
    }
    return Promise.reject(error)
  }
)

export default {
  // 认证
  login: (data) => api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
  getMe: () => api.get('/auth/me'),

  // 文章
  getArticles: (params) => api.get('/articles', { params }),
  getArticle: (id) => api.get(`/articles/${id}`),
  createArticle: (data) => api.post('/articles', data),
  updateArticle: (id, data) => api.put(`/articles/${id}`, data),
  deleteArticle: (id) => api.delete(`/articles/${id}`),
  publishArticle: (id) => api.post(`/articles/${id}/publish`),

  // 文章分类
  getArticleCategories: (type) => api.get('/articles/categories', { params: { type } }),
  createArticleCategory: (data) => api.post('/articles/categories', data),

  // 产品
  getProducts: (params) => api.get('/products', { params }),
  getProduct: (id) => api.get(`/products/${id}`),
  createProduct: (data) => api.post('/products', data),
  updateProduct: (id, data) => api.put(`/products/${id}`, data),
  deleteProduct: (id) => api.delete(`/products/${id}`),

  // 案例
  getCases: (params) => api.get('/cases', { params }),
  getCase: (id) => api.get(`/cases/${id}`),
  createCase: (data) => api.post('/cases', data),
  updateCase: (id, data) => api.put(`/cases/${id}`, data),
  deleteCase: (id) => api.delete(`/cases/${id}`),

  // 询价
  getInquiries: (params) => api.get('/inquiries', { params }),
  createInquiry: (data) => api.post('/inquiries', data),
  updateInquiry: (id, data) => api.put(`/inquiries/${id}`, data),

  // 分类管理
  getCategories: (params) => api.get('/categories', { params }),
  getCategory: (id) => api.get(`/categories/${id}`),
  createCategory: (data) => api.post('/categories', data),
  updateCategory: (id, data) => api.put(`/categories/${id}`, data),
  deleteCategory: (id) => api.delete(`/categories/${id}`),

  // 图片库
  getImages: (params) => api.get('/images', { params }),
  getImage: (id) => api.get(`/images/${id}`),
  uploadImages: (formData, onProgress) => {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      const token = localStorage.getItem('token');

      xhr.open('POST', '/api/images/upload');

      if (token) {
        xhr.setRequestHeader('Authorization', `Bearer ${token}`);
      }

      if (onProgress) {
        xhr.upload.onprogress = (e) => {
          if (e.lengthComputable) {
            const percent = Math.round((e.loaded / e.total) * 100);
            onProgress(percent);
          }
        };
      }

      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          try {
            resolve(JSON.parse(xhr.responseText));
          } catch (e) {
            resolve(xhr.responseText);
          }
        } else if (xhr.status === 401) {
          localStorage.removeItem('token');
          window.location.href = '/admin';
          reject(new Error('Unauthorized'));
        } else {
          try {
            reject(JSON.parse(xhr.responseText));
          } catch (e) {
            reject(new Error('Upload failed'));
          }
        }
      };

      xhr.onerror = () => reject(new Error('Network error'));
      xhr.send(formData);
    });
  },
  updateImage: (id, data) => api.put(`/images/${id}`, data),
  renameImage: (id, originalname) => api.put(`/images/${id}/rename`, { originalname }),
  deleteImage: (id) => api.delete(`/images/${id}`),
  deleteImages: (ids) => api.post('/images/batch-delete', { ids }),
  getImageCategories: () => api.get('/images/categories'),

  // 公共API（无需认证）
  getPublicArticles: (params) => api.get('/public/articles', { params }),
  getPublicArticle: (id) => api.get(`/public/articles/${id}`),
  getPublicProducts: (params) => api.get('/public/products', { params }),
  getPublicProduct: (id) => api.get(`/public/products/${id}`),
  getPublicCases: () => api.get('/public/cases'),
  getPublicCase: (id) => api.get(`/public/cases/${id}`),
  getPublicCategories: (type) => api.get('/public/categories', { params: { type } }),

  // 上传
  uploadFile: (formData) => api.post('/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),

  // 配置管理
  getConfig: (key) => api.get(`/config${key ? '/' + key : ''}`),
  setConfig: (key, value) => api.post('/config', { key, value }),
  setConfigs: (configs) => api.post('/config/batch', { configs }),
  deleteConfig: (key) => api.delete(`/config/${key}`),

  // 访问量统计
  getViewsStats: (params) => api.get('/stats/views', { params }),
  incrementViews: (type, id) => api.post(`/stats/views/${type}/${id}`),
  getPopularContent: (params) => api.get('/stats/popular', { params }),
  getStatsOverview: () => api.get('/stats/overview'),

  // SEO设置
  getSeoSettings: () => api.get('/seo'),
  getSeoByPageType: (pageType) => api.get(`/seo/${pageType}`),
  updateSeoSettings: (pageType, data) => api.put(`/seo/${pageType}`, data),
  batchUpdateSeo: (settings) => api.post('/seo/batch', { settings }),
  seoPreview: (params) => api.get('/seo/preview', { params })
}
