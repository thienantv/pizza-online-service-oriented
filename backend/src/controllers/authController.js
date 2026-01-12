const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const usersModel = require('../models/users');
require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

function userSafe(u) {
  if (!u) return null;
  const { mat_khau, password, ...rest } = u;
  return rest;
}

async function register(req, res) {
  try {
    const { email, ten, mat_khau, so_dien_thoai = null, dia_chi = null, vai_tro = 'customer' } = req.body || {};
    if (!email || !ten || !mat_khau) return res.status(400).json({ error: 'email, ten and mat_khau are required' });

    const normalizedEmail = String(email).trim().toLowerCase();
    const existing = await usersModel.getUserByEmail(normalizedEmail);
    if (existing) return res.status(409).json({ error: 'email exists' });

    const hash = bcrypt.hashSync(mat_khau, 12);
    
    const insertId = await usersModel.createUser({ 
      email: normalizedEmail, 
      ten: String(ten).trim(), 
      mat_khau: hash, 
      vai_tro, 
      so_dien_thoai, 
      dia_chi
    });
    const user = await usersModel.getUserById(insertId);
    const token = jwt.sign({ id: user.id, vai_tro: user.vai_tro, email: user.email, ten: user.ten }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
    res.status(201).json({ token, user: userSafe(user) });
  } catch (err) {
    console.error('register error:', err);
    res.status(500).json({ error: 'server error' });
  }
}

async function login(req, res) {
  try {
    const { email, mat_khau } = req.body || {};
    if (!email || !mat_khau) return res.status(400).json({ error: 'email and mat_khau required' });

    const userRaw = await usersModel.getUserByEmail(String(email).trim().toLowerCase());
    if (!userRaw) return res.status(401).json({ error: 'invalid credentials' });

    const stored = userRaw.mat_khau || null;
    const ok = stored && typeof stored === 'string' && /^\$2[aby]\$/.test(stored)
      ? bcrypt.compareSync(mat_khau, stored)
      : mat_khau === stored;

    if (!ok) return res.status(401).json({ error: 'invalid credentials' });

    const user = await usersModel.getUserById(userRaw.id);
    const token = jwt.sign({ id: user.id, vai_tro: user.vai_tro, email: user.email, ten: user.ten }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
    res.json({ token, user: userSafe(user) });
  } catch (err) {
    console.error('login error:', err);
    res.status(500).json({ error: 'server error' });
  }
}

async function changePassword(req, res) {
  try {
    const userId = req.user?.id;
    const { mat_khau_cu, mat_khau_moi } = req.body || {};

    if (!userId) {
      return res.status(401).json({ error: 'not authenticated' });
    }

    if (!mat_khau_cu || !mat_khau_moi) {
      return res.status(400).json({ error: 'mat_khau_cu and mat_khau_moi required' });
    }

    const user = await usersModel.getUserById(userId);
    if (!user) {
      return res.status(404).json({ error: 'user not found' });
    }

    const stored = user.mat_khau || null;
    const isBcrypt = typeof stored === 'string' && /^\$2[aby]\$/.test(stored);
    const ok = isBcrypt
      ? bcrypt.compareSync(mat_khau_cu, stored)
      : mat_khau_cu === stored;

    if (!ok) {
      return res.status(401).json({ error: 'old password incorrect' });
    }

    const newHash = bcrypt.hashSync(mat_khau_moi, 12);
    await usersModel.updateUser(userId, { mat_khau: newHash });

    res.json({ ok: true });
  } catch (err) {
    console.error('changePassword error:', err);
    res.status(500).json({ error: 'server error' });
  }
}

module.exports = { register, login, changePassword };
