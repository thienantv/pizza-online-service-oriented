const db = require('../db');

async function addImages(pizza_id, images = []) {
  if (!images.length) return [];
  const vals = images.map(img => [pizza_id, img]);
  const [res] = await db.query('INSERT INTO pizza_images (pizza_id, duong_dan) VALUES ?', [vals]);
  return res.insertId;
}

async function getImagesByPizza(pizza_id) {
  const [rows] = await db.query(
    'SELECT id, pizza_id, duong_dan, la_chinh FROM pizza_images WHERE pizza_id = ? ORDER BY la_chinh DESC',
    [pizza_id]
  );
  return rows;
}

async function getImageById(id) {
  const [rows] = await db.query('SELECT * FROM pizza_images WHERE id = ?', [id]);
  return rows[0] || null;
}

async function deleteImageById(id) {
  await db.query('DELETE FROM pizza_images WHERE id = ?', [id]);
  return true;
}

async function countImagesForPizza(pizza_id) {
  const [rows] = await db.query('SELECT COUNT(*) AS cnt FROM pizza_images WHERE pizza_id = ?', [pizza_id]);
  return rows[0] ? Number(rows[0].cnt) : 0;
}

module.exports = { addImages, getImagesByPizza, getImageById, deleteImageById, countImagesForPizza };
