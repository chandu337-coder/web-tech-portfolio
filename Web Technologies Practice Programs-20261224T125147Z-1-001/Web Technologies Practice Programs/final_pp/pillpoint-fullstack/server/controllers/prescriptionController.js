const path = require('path');
const fs = require('fs');
const { db } = require('../database/db');
const { UPLOAD_DIR } = require('../middleware/upload');

exports.listMyPrescriptions = (req, res) => {
  const rows = db.prepare('SELECT * FROM prescriptions WHERE user_id = ? ORDER BY created_at DESC, id DESC').all(req.user.id);
  res.json({ prescriptions: rows });
};

exports.uploadPrescription = (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Please choose a prescription image or PDF file to upload.' });
    }
    const { patientName = '', notes = '', submitNow = 'true' } = req.body;
    const status = submitNow === 'true' || submitNow === true ? 'Under Review' : 'Uploaded';

    const info = db.prepare(`
      INSERT INTO prescriptions (user_id, file_name, original_name, file_path, mime_type, file_size, patient_name, notes, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      req.user.id,
      req.file.filename,
      req.file.originalname,
      `/api/prescriptions/file/${req.file.filename}`,
      req.file.mimetype,
      req.file.size,
      String(patientName || req.user.name).trim(),
      String(notes || '').trim(),
      status
    );

    db.prepare(`
      INSERT INTO notifications (user_id, title, message, type, link)
      VALUES (?, ?, ?, 'prescription', '/prescriptions')
    `).run(
      req.user.id,
      'Prescription Received',
      `Document "${req.file.originalname}" is ${status}. A pharmacist will review it shortly.`
    );

    const prescription = db.prepare('SELECT * FROM prescriptions WHERE id = ?').get(info.lastInsertRowid);
    res.status(201).json({
      message: `Prescription ${status === 'Under Review' ? 'uploaded and submitted for pharmacist review' : 'uploaded'}.`,
      prescription
    });
  } catch (err) {
    console.error('Upload prescription error:', err);
    res.status(500).json({ error: 'Failed to save prescription upload.' });
  }
};

exports.submitForReview = (req, res) => {
  const id = Number(req.params.id);
  const rx = db.prepare('SELECT * FROM prescriptions WHERE id = ? AND user_id = ?').get(id, req.user.id);
  if (!rx) return res.status(404).json({ error: 'Prescription document not found.' });

  if (rx.status === 'Verified') {
    return res.status(400).json({ error: 'This prescription is already verified.' });
  }

  db.prepare("UPDATE prescriptions SET status = 'Under Review', updated_at = CURRENT_TIMESTAMP WHERE id = ?").run(id);
  const updated = db.prepare('SELECT * FROM prescriptions WHERE id = ?').get(id);
  res.json({ message: 'Submitted for pharmacist verification.', prescription: updated });
};

exports.deletePrescription = (req, res) => {
  const id = Number(req.params.id);
  const rx = db.prepare('SELECT * FROM prescriptions WHERE id = ? AND user_id = ?').get(id, req.user.id);
  if (!rx) return res.status(404).json({ error: 'Prescription document not found.' });

  if (!rx.file_path.startsWith('/api/assets/')) {
    const diskPath = path.join(UPLOAD_DIR, path.basename(rx.file_name));
    if (fs.existsSync(diskPath)) {
      try { fs.unlinkSync(diskPath); } catch {}
    }
  }
  db.prepare('DELETE FROM prescriptions WHERE id = ?').run(id);
  res.json({ message: 'Uploaded document deleted.' });
};

exports.getFile = (req, res) => {
  const fileName = path.basename(String(req.params.filename || ''));
  const rx = db.prepare('SELECT * FROM prescriptions WHERE file_name = ?').get(fileName);
  if (!rx) return res.status(404).json({ error: 'File not found.' });

  if (rx.user_id !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Unauthorized to view this document.' });
  }

  const diskPath = path.join(UPLOAD_DIR, fileName);
  if (!fs.existsSync(diskPath)) {
    return res.status(404).json({ error: 'File no longer exists on server.' });
  }
  res.sendFile(diskPath);
};
