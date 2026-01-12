const sizes = require('../models/pizza_sizes');

async function list(req, res) {
  try {
    const rows = await sizes.listSizes();
    res.json(rows);
  } catch (e) { res.status(500).json({ error: e.message }); }
}

async function getOne(req, res) {
  try {
    const s = await sizes.getSizeById(req.params.id);
    if (!s) return res.status(404).json({ error: 'not found' });
    res.json(s);
  } catch (e) { res.status(500).json({ error: e.message }); }
}

async function create(req, res) {
  try {
    const { ten, he_so_gia } = req.body || {};
    if (!ten || he_so_gia === undefined) {
      return res.status(400).json({ error: 'ten and he_so_gia required' });
    }
    const id = await sizes.createSize(ten, he_so_gia);
    res.status(201).json({ id });
  } catch (e) { res.status(500).json({ error: e.message }); }
}

async function update(req, res) {
  try {
    const { ten, he_so_gia } = req.body || {};
    if (!ten || he_so_gia === undefined) {
      return res.status(400).json({ error: 'ten and he_so_gia required' });
    }
    const ok = await sizes.updateSize(req.params.id, ten, he_so_gia);
    if (!ok) return res.status(404).json({ error: 'not found' });
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
}

async function remove(req, res) {
  try {
    const ok = await sizes.deleteSize(req.params.id);
    if (!ok) return res.status(404).json({ error: 'not found' });
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
}

module.exports = { list, getOne, create, update, remove };
