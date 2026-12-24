const crypto = require('crypto');
const { db } = require('../database/db');

function parseTest(row) {
  let params = [];
  try { params = JSON.parse(row.parameters_list || '[]'); } catch {}
  return { ...row, parameters_list: params, is_popular: Boolean(row.is_popular) };
}

exports.listTests = (req, res) => {
  const { category = '', q = '' } = req.query;
  const where = [];
  const params = [];

  if (category) {
    where.push('LOWER(category) = ?');
    params.push(String(category).toLowerCase());
  }
  if (q && String(q).trim()) {
    const term = `%${String(q).trim().toLowerCase()}%`;
    where.push('(LOWER(name) LIKE ? OR LOWER(short_description) LIKE ? OR LOWER(category) LIKE ?)');
    params.push(term, term, term);
  }

  const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';
  const tests = db.prepare(`SELECT * FROM lab_tests ${whereSql} ORDER BY is_popular DESC, id ASC`).all(...params);
  res.json({ tests: tests.map(parseTest) });
};

exports.bookTest = (req, res) => {
  try {
    const { testId, bookingDate, bookingTime, patientName, patientAge, patientGender, mobile, address } = req.body;
    const test = db.prepare('SELECT * FROM lab_tests WHERE id = ?').get(Number(testId));
    if (!test) return res.status(404).json({ error: 'Selected lab test not found.' });

    if (!bookingDate || !bookingTime) {
      return res.status(400).json({ error: 'Please select both a preferred date and time slot.' });
    }
    if (!patientName || String(patientName).trim().length < 2) {
      return res.status(400).json({ error: 'Please enter the patient name.' });
    }
    const ageNum = parseInt(patientAge, 10);
    if (!ageNum || ageNum < 1 || ageNum > 120) {
      return res.status(400).json({ error: 'Please enter a valid patient age.' });
    }
    const cleanMobile = String(mobile || '').replace(/\D/g, '');
    if (cleanMobile.length !== 10) {
      return res.status(400).json({ error: 'Please enter a valid 10-digit mobile number.' });
    }
    if (!address || String(address).trim().length < 5) {
      return res.status(400).json({ error: 'Please enter a sample collection address.' });
    }

    const bookingCode = `PPLAB-2026-${Math.floor(1000 + crypto.randomInt(8999))}`;
    const info = db.prepare(`
      INSERT INTO lab_bookings (
        booking_code, user_id, test_id, test_name, booking_date, booking_time,
        patient_name, patient_age, patient_gender, mobile, address, amount, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Confirmed')
    `).run(
      bookingCode, req.user.id, test.id, test.name,
      String(bookingDate), String(bookingTime),
      String(patientName).trim(), ageNum, String(patientGender || 'Other'),
      cleanMobile, String(address).trim(), test.price
    );

    db.prepare(`
      INSERT INTO notifications (user_id, title, message, type, link)
      VALUES (?, ?, ?, 'lab', '/account')
    `).run(
      req.user.id,
      'Lab Test Booking Confirmed (Demo)',
      `Booking ${bookingCode} for ${test.name} is scheduled on ${bookingDate} (${bookingTime}).`
    );

    const booking = db.prepare('SELECT * FROM lab_bookings WHERE id = ?').get(info.lastInsertRowid);
    res.status(201).json({ message: 'Lab test booking confirmed!', booking });
  } catch (err) {
    console.error('Lab booking error:', err);
    res.status(500).json({ error: 'Unable to book lab test right now.' });
  }
};

exports.getMyBookings = (req, res) => {
  const bookings = db.prepare('SELECT * FROM lab_bookings WHERE user_id = ? ORDER BY created_at DESC, id DESC').all(req.user.id);
  res.json({ bookings });
};

exports.cancelBooking = (req, res) => {
  const id = Number(req.params.id);
  const booking = db.prepare('SELECT * FROM lab_bookings WHERE id = ? AND user_id = ?').get(id, req.user.id);
  if (!booking) return res.status(404).json({ error: 'Lab booking not found.' });

  db.prepare("UPDATE lab_bookings SET status = 'Cancelled' WHERE id = ?").run(id);
  res.json({ message: 'Lab booking cancelled.' });
};
