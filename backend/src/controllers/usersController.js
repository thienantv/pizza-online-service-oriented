const users = require('../models/users');
const bcrypt = require('bcryptjs');

async function create(req, res) {
  try {
    const { email, ten, mat_khau, so_dien_thoai, dia_chi, vai_tro } = req.body || {};
    if (!email || !ten || !mat_khau) return res.status(400).json({ error: 'email, ten and mat_khau required' });

    const normalizedEmail = String(email).trim().toLowerCase();
    const existing = await users.getUserByEmail(normalizedEmail);
    if (existing) return res.status(409).json({ error: 'email exists' });

    const hash = bcrypt.hashSync(mat_khau, 12);
    const insertId = await users.createUser({ 
      email: normalizedEmail, 
      ten: String(ten).trim(), 
      mat_khau: hash, 
      vai_tro: vai_tro || 'customer',
      so_dien_thoai,
      dia_chi
    });
    res.status(201).json({ id: insertId });
  } catch (e) { console.error(e); res.status(500).json({ error: e.message }); }
}

async function getOne(req, res) {
  try {
    const id = req.params.id;
    const user = await users.getUserById(id);
    if (!user) return res.status(404).json({ error: 'not found' });
    res.json(user);
  } catch (e) { res.status(500).json({ error: e.message }); }
}

async function list(req, res) {
  try {
    const all = await users.listUsers();
    res.json(all || []);
  } catch (e) { console.error('users.list error', e); res.status(500).json({ error: e.message }); }
}

async function update(req, res) {
  try {
    const id = req.params.id;
    const body = { ...req.body };
    if (body.mat_khau) {
      body.mat_khau = bcrypt.hashSync(body.mat_khau, 12);
    }
    const ok = await users.updateUser(id, body);
    if (!ok) return res.status(400).json({ error: 'nothing to update' });
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
}

async function remove(req, res) {
  try {
    const id = req.params.id;
    await users.deactivateUser(id);
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
}

module.exports = { create, list, getOne, update, remove };
