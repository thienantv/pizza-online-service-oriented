const pizzas = require('../models/pizzas');

async function create(req, res) {
  try { const id = await pizzas.createPizza(req.body || {}); res.status(201).json({ id }); } catch (e) { res.status(500).json({ error: e.message }); }
}

async function list(req, res) {
  try { const rows = await pizzas.listPizzas({ limit: req.query.limit, offset: req.query.offset }); res.json(rows); } catch (e) { res.status(500).json({ error: e.message }); }
}

async function listActive(req, res) {
  try { const rows = await pizzas.listActivePizzas({ limit: req.query.limit, offset: req.query.offset }); res.json(rows); } catch (e) { res.status(500).json({ error: e.message }); }
}

async function getOne(req, res) {
  try { const p = await pizzas.getPizzaById(req.params.id); if (!p) return res.status(404).json({ error: 'not found' }); res.json(p); } catch (e) { res.status(500).json({ error: e.message }); }
}

async function update(req, res) {
  try { const ok = await pizzas.updatePizza(req.params.id, req.body || {}); if (!ok) return res.status(400).json({ error: 'nothing to update' }); res.json({ ok: true }); } catch (e) { res.status(500).json({ error: e.message }); }
}

async function remove(req, res) {
  try { await pizzas.deletePizza(req.params.id); res.json({ ok: true }); } catch (e) { res.status(500).json({ error: e.message }); }
}

module.exports = { create, list, listActive, getOne, update, remove };
