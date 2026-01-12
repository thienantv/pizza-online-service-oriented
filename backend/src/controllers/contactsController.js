const contacts = require('../models/contacts');

async function create(req, res) {
  try {
    const { ten, email, dien_thoai, tieu_de, noi_dung } = req.body || {};
    if (!ten || !email || !noi_dung) {
      return res.status(400).json({ error: 'ten, email, noi_dung required' });
    }
    const id = await contacts.createContact({ ten, email, dien_thoai, tieu_de, noi_dung });
    res.status(201).json({ id });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
}

async function list(req, res) {
  try {
    const rows = await contacts.listContacts({ limit: req.query.limit, offset: req.query.offset });
    res.json(rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}

async function getOne(req, res) {
  try {
    const c = await contacts.getContactById(req.params.id);
    if (!c) return res.status(404).json({ error: 'not found' });
    res.json(c);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}

async function remove(req, res) {
  try {
    await contacts.deleteContact(req.params.id);
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}

module.exports = { create, list, getOne, remove };
