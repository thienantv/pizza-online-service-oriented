const db = require('../db');

async function createContact({ ten, email, dien_thoai, tieu_de, noi_dung }) {
  const [res] = await db.query(
    'INSERT INTO contacts (ten, email, dien_thoai, tieu_de, noi_dung) VALUES (?, ?, ?, ?, ?)',
    [ten, email, dien_thoai || null, tieu_de || null, noi_dung]
  );
  return res.insertId;
}

async function getContactById(id) {
  const [rows] = await db.query('SELECT * FROM contacts WHERE id = ?', [id]);
  return rows[0] || null;
}

async function listContacts({ limit = 100, offset = 0 } = {}) {
  const [rows] = await db.query(
    'SELECT * FROM contacts ORDER BY tao_luc DESC LIMIT ? OFFSET ?',
    [Number(limit), Number(offset)]
  );
  return rows;
}

async function deleteContact(id) {
  const [res] = await db.query('DELETE FROM contacts WHERE id = ?', [id]);
  return res.affectedRows > 0;
}

module.exports = { createContact, getContactById, listContacts, deleteContact };
