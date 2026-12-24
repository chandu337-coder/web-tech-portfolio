const { db } = require('../database/db');

exports.getAddresses = (req, res) => {
  const addresses = db.prepare('SELECT * FROM addresses WHERE user_id = ? ORDER BY is_default DESC, id DESC').all(req.user.id);
  res.json({ addresses: addresses.map((a) => ({ ...a, is_default: Boolean(a.is_default) })) });
};

exports.addAddress = (req, res) => {
  try {
    const { full_name, mobile, house_flat, street, city, state, pincode, label = 'Home', is_default = false } = req.body;
    if (!full_name || !house_flat || !street || !city || !state) {
      return res.status(400).json({ error: 'Please complete all required address fields.' });
    }
    const cleanMobile = String(mobile || '').replace(/\D/g, '');
    const cleanPin = String(pincode || '').replace(/\D/g, '');
    if (cleanMobile.length !== 10) return res.status(400).json({ error: 'Enter a valid 10-digit mobile number.' });
    if (cleanPin.length !== 6) return res.status(400).json({ error: 'Enter a valid 6-digit pincode.' });

    if (is_default) {
      db.prepare('UPDATE addresses SET is_default = 0 WHERE user_id = ?').run(req.user.id);
    }

    const info = db.prepare(`
      INSERT INTO addresses (user_id, full_name, mobile, house_flat, street, city, state, pincode, label, is_default)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(req.user.id, full_name.trim(), cleanMobile, house_flat.trim(), street.trim(), city.trim(), state.trim(), cleanPin, label, is_default ? 1 : 0);

    const addresses = db.prepare('SELECT * FROM addresses WHERE user_id = ? ORDER BY is_default DESC, id DESC').all(req.user.id);
    res.status(201).json({
      message: 'Address saved.',
      addedId: info.lastInsertRowid,
      addresses: addresses.map((a) => ({ ...a, is_default: Boolean(a.is_default) }))
    });
  } catch (err) {
    console.error('Add address error:', err);
    res.status(500).json({ error: 'Failed to save address.' });
  }
};

exports.deleteAddress = (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT id FROM addresses WHERE id = ? AND user_id = ?').get(id, req.user.id);
  if (!existing) return res.status(404).json({ error: 'Address not found.' });

  db.prepare('DELETE FROM addresses WHERE id = ?').run(id);
  const addresses = db.prepare('SELECT * FROM addresses WHERE user_id = ? ORDER BY is_default DESC, id DESC').all(req.user.id);
  res.json({ message: 'Address deleted.', addresses: addresses.map((a) => ({ ...a, is_default: Boolean(a.is_default) })) });
};

exports.getNotifications = (req, res) => {
  const notifications = db.prepare('SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC, id DESC LIMIT 30').all(req.user.id);
  const unreadCount = notifications.filter((n) => !n.is_read).length;
  res.json({
    notifications: notifications.map((n) => ({ ...n, is_read: Boolean(n.is_read) })),
    unreadCount
  });
};

exports.markNotificationRead = (req, res) => {
  const id = Number(req.params.id);
  db.prepare('UPDATE notifications SET is_read = 1 WHERE id = ? AND user_id = ?').run(id, req.user.id);
  res.json({ ok: true });
};

exports.markAllRead = (req, res) => {
  db.prepare('UPDATE notifications SET is_read = 1 WHERE user_id = ?').run(req.user.id);
  res.json({ ok: true });
};
