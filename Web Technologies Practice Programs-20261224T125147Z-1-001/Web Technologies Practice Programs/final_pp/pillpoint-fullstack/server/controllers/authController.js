const bcrypt = require('bcryptjs');
const { db } = require('../database/db');
const { signToken } = require('../middleware/auth');

function sanitizeUser(u) {
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    mobile: u.mobile,
    dob: u.dob || '',
    role: u.role,
    is_active: u.is_active,
    created_at: u.created_at
  };
}

exports.register = (req, res) => {
  try {
    const { name, email, mobile, password, termsAccepted } = req.body;

    if (!name || String(name).trim().length < 2) {
      return res.status(400).json({ error: 'Please enter your full name (at least 2 characters).' });
    }
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }
    const cleanMobile = String(mobile || '').replace(/\D/g, '');
    if (cleanMobile.length !== 10) {
      return res.status(400).json({ error: 'Please enter a valid 10-digit Indian mobile number.' });
    }
    if (!password || String(password).length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters long.' });
    }
    if (!termsAccepted) {
      return res.status(400).json({ error: 'Please accept the Terms & Conditions to create an account.' });
    }

    const existing = db.prepare('SELECT id FROM users WHERE email = ? OR mobile = ?').get(cleanEmail, cleanMobile);
    if (existing) {
      return res.status(409).json({ error: 'An account with this email or mobile number already exists.' });
    }

    const hash = bcrypt.hashSync(String(password), 10);
    const info = db.prepare(`
      INSERT INTO users (name, email, mobile, password_hash, role)
      VALUES (?, ?, ?, ?, 'customer')
    `).run(String(name).trim(), cleanEmail, cleanMobile, hash);

    const user = db.prepare('SELECT * FROM users WHERE id = ?').get(info.lastInsertRowid);

    db.prepare(`
      INSERT INTO notifications (user_id, title, message, type, link)
      VALUES (?, ?, ?, 'system', '/products')
    `).run(user.id, 'Welcome to PILLPOINT!', 'Your account is ready. Explore everyday wellness and medicines.');

    const token = signToken(user);
    return res.status(201).json({
      message: 'Account created successfully.',
      token,
      user: sanitizeUser(user)
    });
  } catch (err) {
    console.error('Register error:', err);
    return res.status(500).json({ error: 'Unable to register account right now. Please try again.' });
  }
};

exports.login = (req, res) => {
  try {
    const { identifier, password, rememberMe } = req.body;
    const cleanId = String(identifier || '').trim().toLowerCase();

    if (!cleanId || !password) {
      return res.status(400).json({ error: 'Please enter your email/mobile and password.' });
    }

    const mobileDigits = cleanId.replace(/\D/g, '');
    const user = db.prepare(
      'SELECT * FROM users WHERE LOWER(email) = ? OR (mobile != \'\' AND mobile = ?)'
    ).get(cleanId, mobileDigits || '__none__');

    if (!user || !bcrypt.compareSync(String(password), user.password_hash)) {
      return res.status(401).json({ error: 'Invalid email/mobile or password. Please check and try again.' });
    }

    if (!user.is_active) {
      return res.status(403).json({ error: 'This account has been deactivated. Please contact support.' });
    }

    const token = signToken(user, Boolean(rememberMe));
    return res.json({
      message: 'Signed in successfully.',
      token,
      user: sanitizeUser(user)
    });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ error: 'Unable to sign in right now. Please try again.' });
  }
};

exports.logout = (_req, res) => {
  return res.json({ message: 'Signed out successfully.' });
};

exports.me = (req, res) => {
  return res.json({ user: sanitizeUser(req.user) });
};

exports.forgotPassword = (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  return res.json({
    message: 'Demo Notice: If an account matches this email, password reset instructions would be sent in a production email integration.'
  });
};

exports.updateProfile = (req, res) => {
  try {
    const { name, mobile, dob } = req.body;
    if (!name || String(name).trim().length < 2) {
      return res.status(400).json({ error: 'Name must be at least 2 characters.' });
    }
    const cleanMobile = String(mobile || '').replace(/\D/g, '');
    if (cleanMobile.length !== 10) {
      return res.status(400).json({ error: 'Please enter a valid 10-digit mobile number.' });
    }
    const conflict = db.prepare('SELECT id FROM users WHERE mobile = ? AND id != ?').get(cleanMobile, req.user.id);
    if (conflict) {
      return res.status(409).json({ error: 'This mobile number is already linked to another account.' });
    }

    db.prepare('UPDATE users SET name = ?, mobile = ?, dob = ? WHERE id = ?')
      .run(String(name).trim(), cleanMobile, String(dob || '').trim(), req.user.id);

    const updated = db.prepare('SELECT * FROM users WHERE id = ?').get(req.user.id);
    return res.json({ message: 'Profile updated successfully.', user: sanitizeUser(updated) });
  } catch (err) {
    console.error('Update profile error:', err);
    return res.status(500).json({ error: 'Failed to update profile.' });
  }
};
