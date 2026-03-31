/**
 * 统一响应工具
 */

/**
 * 成功响应
 * @param {object} res - Express响应对象
 * @param {object} data - 响应数据
 * @param {string} message - 成功消息
 * @param {number} statusCode - HTTP状态码
 */
function success(res, data = null, message = '操作成功', statusCode = 200) {
  return res.status(statusCode).json({
    success: true,
    message,
    data
  });
}

/**
 * 分页响应
 * @param {object} res - Express响应对象
 * @param {array} list - 数据列表
 * @param {number} total - 总数
 * @param {object} pagination - 分页信息
 */
function paginate(res, list, total, pagination = {}) {
  return res.status(200).json({
    success: true,
    data: {
      list,
      pagination: {
        total,
        page: pagination.page || 1,
        pageSize: pagination.pageSize || 10,
        totalPages: Math.ceil(total / (pagination.pageSize || 10))
      }
    }
  });
}

/**
 * 错误响应
 * @param {object} res - Express响应对象
 * @param {string} message - 错误消息
 * @param {number} statusCode - HTTP状态码
 */
function error(res, message = '操作失败', statusCode = 400) {
  return res.status(statusCode).json({
    success: false,
    message
  });
}

/**
 * 未授权响应
 */
function unauthorized(res, message = '未授权访问') {
  return res.status(401).json({
    success: false,
    message
  });
}

/**
 * 禁止访问响应
 */
function forbidden(res, message = '权限不足') {
  return res.status(403).json({
    success: false,
    message
  });
}

/**
 * 未找到响应
 */
function notFound(res, message = '资源不存在') {
  return res.status(404).json({
    success: false,
    message
  });
}

module.exports = {
  success,
  paginate,
  error,
  unauthorized,
  forbidden,
  notFound
};
