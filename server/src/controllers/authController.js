/**
 * 认证控制器
 */
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { prepare } = require('../config/database');
const { success, error, unauthorized, notFound } = require('../utils/response');

/**
 * 用户登录
 */
function login(req, res) {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return error(res, '请输入用户名和密码');
    }

    // 查询用户
    const user = prepare('SELECT * FROM users WHERE username = ?').get(username);
    
    if (!user) {
      return unauthorized(res, '用户名或密码错误');
    }

    // 验证密码
    const isValid = bcrypt.compareSync(password, user.password);
    
    if (!isValid) {
      return unauthorized(res, '用户名或密码错误');
    }

    // 生成JWT Token
    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      process.env.JWT_SECRET || 'zlzyhb_secret_key_2026',
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    return success(res, {
      token,
      user: {
        id: user.id,
        username: user.username,
        role: user.role
      }
    }, '登录成功');
  } catch (err) {
    console.error('登录错误:', err);
    return error(res, '登录失败');
  }
}

/**
 * 用户登出
 */
function logout(req, res) {
  return success(res, null, '登出成功');
}

/**
 * 获取当前用户
 */
function me(req, res) {
  try {
    const user = prepare('SELECT id, username, role, created_at FROM users WHERE id = ?')
      .get(req.user.id);
    
    if (!user) {
      return notFound(res, '用户不存在');
    }

    return success(res, user);
  } catch (err) {
    console.error('获取用户信息错误:', err);
    return error(res, '获取用户信息失败');
  }
}

/**
 * 获取用户列表
 */
function getUsers(req, res) {
  try {
    const users = prepare('SELECT id, username, role, created_at FROM users ORDER BY created_at DESC')
      .all();
    return success(res, users);
  } catch (err) {
    console.error('获取用户列表错误:', err);
    return error(res, '获取用户列表失败');
  }
}

/**
 * 创建用户
 */
function createUser(req, res) {
  try {
    const { username, password, role } = req.body;

    if (!username || !password) {
      return error(res, '用户名和密码不能为空');
    }

    // 检查用户名是否已存在
    const existing = prepare('SELECT id FROM users WHERE username = ?').get(username);
    if (existing) {
      return error(res, '用户名已存在');
    }

    // 加密密码
    const hashedPassword = bcrypt.hashSync(password, 10);

    const result = prepare(
      'INSERT INTO users (username, password, role) VALUES (?, ?, ?)'
    ).run(username, hashedPassword, role || 'editor');

    return success(res, { id: result.lastInsertRowid, username, role: role || 'editor' }, '用户创建成功', 201);
  } catch (err) {
    console.error('创建用户错误:', err);
    return error(res, '创建用户失败');
  }
}

/**
 * 更新用户
 */
function updateUser(req, res) {
  try {
    const { id } = req.params;
    const { password, role } = req.body;

    const user = prepare('SELECT * FROM users WHERE id = ?').get(id);
    if (!user) {
      return notFound(res, '用户不存在');
    }

    const updates = [];
    const values = [];

    if (password) {
      updates.push('password = ?');
      values.push(bcrypt.hashSync(password, 10));
    }
    if (role) {
      updates.push('role = ?');
      values.push(role);
    }

    if (updates.length > 0) {
      updates.push('updated_at = CURRENT_TIMESTAMP');
      values.push(id);
      
      prepare(`UPDATE users SET ${updates.join(', ')} WHERE id = ?`).run(...values);
    }

    return success(res, null, '用户更新成功');
  } catch (err) {
    console.error('更新用户错误:', err);
    return error(res, '更新用户失败');
  }
}

/**
 * 删除用户
 */
function deleteUser(req, res) {
  try {
    const { id } = req.params;

    // 不能删除自己
    if (parseInt(id) === req.user.id) {
      return error(res, '不能删除当前登录用户');
    }

    const result = prepare('DELETE FROM users WHERE id = ?').run(id);
    
    if (result.changes === 0) {
      return notFound(res, '用户不存在');
    }

    return success(res, null, '用户删除成功');
  } catch (err) {
    console.error('删除用户错误:', err);
    return error(res, '删除用户失败');
  }
}

module.exports = {
  login,
  logout,
  me,
  getUsers,
  createUser,
  updateUser,
  deleteUser
};
