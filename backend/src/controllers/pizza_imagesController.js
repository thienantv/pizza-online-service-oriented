const pizzaImages = require('../models/pizza_images');
const pizzas = require('../models/pizzas');
const fs = require('fs');
const path = require('path');
const { absUploadDir } = require('../middlewares/upload');

async function upload(req, res) {
  try {
    const pizza_id = req.params.pizza_id;
    const pizza = await pizzas.getPizzaById(pizza_id);
    if (!pizza) return res.status(404).json({ error: 'pizza not found' });

    const files = req.files || [];
    if (!files.length) return res.status(400).json({ error: 'no files uploaded' });

    const existing = await pizzaImages.countImagesForPizza(pizza_id);
    if (existing + files.length > 5) return res.status(400).json({ error: 'maximum 5 images per pizza' });

    const urls = files.map(f => path.join('uploads', 'pizzas', path.basename(f.filename)).replace(/\\/g, '/'));
    await pizzaImages.addImages(pizza_id, urls);
    let rows = await pizzaImages.getImagesByPizza(pizza_id);
    const host = req.protocol + '://' + req.get('host');
    rows = rows.map(r => ({ ...r, full_url: host + '/public/' + (r.duong_dan || '').replace(/^\//, '') }));
    res.status(201).json(rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
}

async function list(req, res) {
  try {
    const pizza_id = req.params.pizza_id;
    let rows = await pizzaImages.getImagesByPizza(pizza_id);
    const host = req.protocol + '://' + req.get('host');
    rows = rows.map(r => ({ ...r, full_url: host + '/public/' + (r.duong_dan || '').replace(/^\//, '') }));
    res.json(rows);
  } catch (e) { res.status(500).json({ error: e.message }); }
}

async function remove(req, res) {
  try {
    const id = req.params.id;
    const rec = await pizzaImages.getImageById(id);
    if (!rec) return res.status(404).json({ error: 'not found' });
    const filePath = path.isAbsolute(rec.duong_dan || '') ? rec.duong_dan : path.join(process.cwd(), 'public', rec.duong_dan || '');
    try { if (fs.existsSync(filePath)) fs.unlinkSync(filePath); } catch (err) { console.warn('failed unlink', filePath, err.message); }
    await pizzaImages.deleteImageById(id);
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
}

module.exports = { upload, list, remove };
