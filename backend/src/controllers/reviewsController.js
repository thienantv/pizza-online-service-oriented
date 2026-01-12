const reviews = require('../models/reviews');

async function createOrUpdate(req, res) {
  try { const id = await reviews.createOrUpdateReview(req.body || {}); res.json({ ok: true, id }); } catch (e) { res.status(500).json({ error: e.message }); }
}

async function listByProduct(req, res) {
  try { const rows = await reviews.getReviewsByPizza(req.params.pizza_id); res.json(rows); } catch (e) { res.status(500).json({ error: e.message }); }
}

async function remove(req, res) {
  try { await reviews.deleteReview(req.params.pizza_id, req.params.user_id); res.json({ ok: true }); } catch (e) { res.status(500).json({ error: e.message }); }
}

async function getPending(req, res) {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    const rows = await reviews.getPendingReviewsForUser(req.user.id);
    res.json(rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}

module.exports = { createOrUpdate, listByProduct, remove, getPending };
