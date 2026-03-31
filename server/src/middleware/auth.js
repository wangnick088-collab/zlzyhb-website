/**
 * JWT认证中间件
 */
const jwt = require('jsonwebtoken');
const { unauthorized } = require('../utils/response');

/**
 * 验证JWT Token中间件
 */
function authMiddleware(req, res, next) {
  try {
    // 从请求头获取Token
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return unauthorized(res, '请先登录');
    }

    const token = authHeader.substring(7);
    
    // 验证Token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'zlzyhb_secret_key_2026');
    
    // 将用户信息挂载到req对象
    req.user = decoded;
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return unauthorized(res, '登录已过期，请重新登录');
    }
    if (err.name === 'JsonWebTokenError') {
      return unauthorized(res, 'Token无效');
    }
    return unauthorized(res, '认证失败');
  }
}

/**
 * 可选认证中间件（不强制要求登录）
 */
function optionalAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.substring(7);
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'zlzyhb_secret_key_2026');
      req.user = decoded;
    }
    next();
  } catch (err) {
    // 忽略错误，继续执行
    next();
  }
}

/**
 * 管理员权限中间件
 */
function adminOnly(req, res, next) {
  if (!req.user) {
    return unauthorized(res, '请先登录');
  }
  
  if (req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: '需要管理员权限'
    });
  }
  
  next();
}

module.exports = {
  authMiddleware,
  optionalAuth,
  adminOnly
};
