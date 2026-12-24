const crypto = require('crypto');
const { db } = require('../database/db');

exports.listArticles = (req, res) => {
  const { category = '', q = '' } = req.query;
  const where = [];
  const params = [];

  if (category) {
    where.push('LOWER(category) = ?');
    params.push(String(category).toLowerCase());
  }
  if (q && String(q).trim()) {
    const term = `%${String(q).trim().toLowerCase()}%`;
    where.push('(LOWER(title) LIKE ? OR LOWER(summary) LIKE ?)');
    params.push(term, term);
  }
  const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';
  const articles = db.prepare(`SELECT * FROM articles ${whereSql} ORDER BY published_at DESC`).all(...params);
  res.json({ articles });
};

exports.getArticle = (req, res) => {
  const slug = String(req.params.slug || '');
  const article = db.prepare('SELECT * FROM articles WHERE slug = ? OR id = ?').get(slug, Number(slug) || -1);
  if (!article) return res.status(404).json({ error: 'Article not found.' });
  res.json({ article });
};

exports.listStores = (req, res) => {
  const q = String(req.query.q || '').trim().toLowerCase();
  let stores;
  if (q) {
    const term = `%${q}%`;
    stores = db.prepare(`
      SELECT * FROM stores
      WHERE LOWER(city) LIKE ? OR pincode LIKE ? OR LOWER(name) LIKE ? OR LOWER(address) LIKE ?
      ORDER BY city ASC
    `).all(term, term, term, term);
  } else {
    stores = db.prepare('SELECT * FROM stores ORDER BY city ASC').all();
  }
  res.json({
    stores: stores.map((s) => {
      let services = [];
      try { services = JSON.parse(s.services || '[]'); } catch {}
      return { ...s, services };
    })
  });
};

exports.createSupportTicket = (req, res) => {
  try {
    const { name, email, phone = '', category = 'General', subject, message } = req.body;
    if (!name || String(name).trim().length < 2) return res.status(400).json({ error: 'Please enter your name.' });
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())) return res.status(400).json({ error: 'Please enter a valid email.' });
    if (!subject || String(subject).trim().length < 3) return res.status(400).json({ error: 'Please enter a subject.' });
    if (!message || String(message).trim().length < 10) return res.status(400).json({ error: 'Please describe your query (at least 10 characters).' });

    const ticketCode = `PPTKT-${Math.floor(1000 + crypto.randomInt(8999))}`;
    const info = db.prepare(`
      INSERT INTO support_tickets (ticket_code, user_id, name, email, phone, category, subject, message, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'Open')
    `).run(
      ticketCode,
      req.user ? req.user.id : null,
      String(name).trim(),
      String(email).trim(),
      String(phone).trim(),
      String(category).trim(),
      String(subject).trim(),
      String(message).trim()
    );

    const ticket = db.prepare('SELECT * FROM support_tickets WHERE id = ?').get(info.lastInsertRowid);
    res.status(201).json({ message: `Support ticket ${ticketCode} submitted!`, ticket });
  } catch (err) {
    console.error('Support ticket error:', err);
    res.status(500).json({ error: 'Unable to submit support ticket.' });
  }
};

exports.getMyTickets = (req, res) => {
  const tickets = db.prepare('SELECT * FROM support_tickets WHERE user_id = ? ORDER BY created_at DESC, id DESC').all(req.user.id);
  res.json({ tickets });
};
