const wishlists = require('../models/wishlists');

async function add(req, res) {
  try { 
    const { user_id, pizza_id } = req.body || {}; 
    if (!user_id || !pizza_id) return res.status(400).json({ error: 'user_id and pizza_id required' }); 
    await wishlists.addToWishlist(user_id, pizza_id); 
    res.json({ ok: true }); 
  } catch (e) { res.status(500).json({ error: e.message }); }
}

async function list(req, res) {
  try { const rows = await wishlists.listWishlist(req.params.user_id); res.json(rows); } catch (e) { res.status(500).json({ error: e.message }); }
}

async function remove(req, res) {
  try { await wishlists.removeFromWishlist(req.params.user_id, req.params.pizza_id); res.json({ ok: true }); } catch (e) { res.status(500).json({ error: e.message }); }
}

module.exports = { add, list, remove };
