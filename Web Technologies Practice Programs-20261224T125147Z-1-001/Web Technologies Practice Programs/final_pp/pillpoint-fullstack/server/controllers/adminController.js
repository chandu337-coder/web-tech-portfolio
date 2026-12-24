const { db } = require('../database/db');

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

exports.getDashboardStats = (_req, res) => {
  const totalOrders = db.prepare('SELECT COUNT(*) as c FROM orders').get().c;
  const pendingOrders = db.prepare("SELECT COUNT(*) as c FROM orders WHERE order_status IN ('Order Placed', 'Order Confirmed', 'Preparing')").get().c;
  const totalProducts = db.prepare('SELECT COUNT(*) as c FROM products').get().c;
  const lowStockProducts = db.prepare('SELECT id, name, stock, category_name FROM products WHERE stock <= 35 ORDER BY stock ASC LIMIT 10').all();
  const totalCustomers = db.prepare("SELECT COUNT(*) as c FROM users WHERE role = 'customer'").get().c;
  const revenueRow = db.prepare("SELECT COALESCE(SUM(total_amount), 0) as rev FROM orders WHERE order_status != 'Cancelled'").get();
  const pendingRx = db.prepare("SELECT COUNT(*) as c FROM prescriptions WHERE status IN ('Uploaded', 'Under Review')").get().c;
  const totalLabBookings = db.prepare('SELECT COUNT(*) as c FROM lab_bookings').get().c;

  const ordersByStatus = db.prepare(`
    SELECT order_status as status, COUNT(*) as count
    FROM orders
    GROUP BY order_status
  `).all();

  const categoryBreakdown = db.prepare(`
    SELECT category_name as category, COUNT(*) as products, COALESCE(SUM(stock), 0) as total_stock
    FROM products
    GROUP BY category_name
    ORDER BY products DESC
    LIMIT 8
  `).all();

  res.json({
    stats: {
      totalOrders,
      pendingOrders,
      totalProducts,
      lowStockCount: lowStockProducts.length,
      totalCustomers,
      revenue: Math.round(revenueRow.rev || 0),
      pendingRx,
      totalLabBookings
    },
    lowStockProducts,
    ordersByStatus,
    categoryBreakdown
  });
};

// Products CRUD
exports.createProduct = (req, res) => {
  try {
    const {
      name, brand, category_id, health_condition = '', product_type = 'Wellness',
      short_description, description, ingredients = '', usage_info = '',
      storage_info = 'Store in a cool, dry place.', manufacturer = 'PILLPOINT Partner Labs',
      mrp, discount_percent = 0, stock = 20, prescription_required = false,
      is_featured = false, is_offer = false, offer_label = ''
    } = req.body;

    if (!name || !brand || !category_id || !short_description || !mrp) {
      return res.status(400).json({ error: 'Name, brand, category, short description, and MRP are required.' });
    }
    const category = db.prepare('SELECT id, name FROM categories WHERE id = ?').get(Number(category_id));
    if (!category) return res.status(400).json({ error: 'Invalid category selected.' });

    const mrpNum = Number(mrp);
    const discNum = Math.min(90, Math.max(0, Number(discount_percent) || 0));
    const sellingPrice = Math.round(mrpNum * (1 - discNum / 100));
    const baseSlug = slugify(name) || `product-${Date.now()}`;
    const existingSlug = db.prepare('SELECT id FROM products WHERE slug = ?').get(baseSlug);
    const slug = existingSlug ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;
    const imageUrl = `/api/assets/product/${slug}.svg`;

    const info = db.prepare(`
      INSERT INTO products (
        name, slug, brand, category_id, category_name, health_condition, product_type,
        short_description, description, key_features, ingredients, usage_info, storage_info,
        manufacturer, mrp, discount_percent, selling_price, stock, rating, review_count,
        image_url, gallery, prescription_required, is_featured, is_offer, offer_label
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, '[]', ?, ?, ?, ?, ?, ?, ?, ?, 4.5, 1, ?, ?, ?, ?, ?, ?)
    `).run(
      name.trim(), slug, brand.trim(), category.id, category.name, health_condition, product_type,
      short_description.trim(), (description || short_description).trim(), ingredients, usage_info,
      storage_info, manufacturer, mrpNum, discNum, sellingPrice, Math.max(0, parseInt(stock, 10) || 0),
      imageUrl, JSON.stringify([imageUrl]), prescription_required ? 1 : 0,
      is_featured ? 1 : 0, is_offer ? 1 : 0, offer_label
    );

    const product = db.prepare('SELECT * FROM products WHERE id = ?').get(info.lastInsertRowid);
    res.status(201).json({ message: 'Product added.', product });
  } catch (err) {
    console.error('Admin create product error:', err);
    res.status(500).json({ error: 'Failed to create product.' });
  }
};

exports.updateProduct = (req, res) => {
  try {
    const id = Number(req.params.id);
    const existing = db.prepare('SELECT * FROM products WHERE id = ?').get(id);
    if (!existing) return res.status(404).json({ error: 'Product not found.' });

    const {
      name = existing.name,
      brand = existing.brand,
      category_id = existing.category_id,
      health_condition = existing.health_condition,
      product_type = existing.product_type,
      short_description = existing.short_description,
      description = existing.description,
      mrp = existing.mrp,
      discount_percent = existing.discount_percent,
      stock = existing.stock,
      prescription_required = Boolean(existing.prescription_required),
      is_featured = Boolean(existing.is_featured),
      is_offer = Boolean(existing.is_offer),
      offer_label = existing.offer_label
    } = req.body;

    const category = db.prepare('SELECT id, name FROM categories WHERE id = ?').get(Number(category_id));
    const catId = category ? category.id : existing.category_id;
    const catName = category ? category.name : existing.category_name;

    const mrpNum = Number(mrp);
    const discNum = Math.min(90, Math.max(0, Number(discount_percent) || 0));
    const sellingPrice = Math.round(mrpNum * (1 - discNum / 100));

    db.prepare(`
      UPDATE products SET
        name = ?, brand = ?, category_id = ?, category_name = ?, health_condition = ?,
        product_type = ?, short_description = ?, description = ?, mrp = ?, discount_percent = ?,
        selling_price = ?, stock = ?, prescription_required = ?, is_featured = ?, is_offer = ?, offer_label = ?
      WHERE id = ?
    `).run(
      name.trim(), brand.trim(), catId, catName, health_condition, product_type,
      short_description.trim(), description.trim(), mrpNum, discNum, sellingPrice,
      Math.max(0, parseInt(stock, 10) || 0), prescription_required ? 1 : 0,
      is_featured ? 1 : 0, is_offer ? 1 : 0, offer_label, id
    );

    const updated = db.prepare('SELECT * FROM products WHERE id = ?').get(id);
    res.json({ message: 'Product updated.', product: updated });
  } catch (err) {
    console.error('Admin update product error:', err);
    res.status(500).json({ error: 'Failed to update product.' });
  }
};

exports.deleteProduct = (req, res) => {
  const id = Number(req.params.id);
  const info = db.prepare('DELETE FROM products WHERE id = ?').run(id);
  if (info.changes === 0) return res.status(404).json({ error: 'Product not found.' });
  res.json({ message: 'Product deleted.' });
};

// Orders Management
exports.listAllOrders = (_req, res) => {
  const orders = db.prepare(`
    SELECT o.*, u.name as customer_name, u.email as customer_email, u.mobile as customer_mobile
    FROM orders o
    JOIN users u ON o.user_id = u.id
    ORDER BY o.created_at DESC, o.id DESC
  `).all().map((o) => {
    let address = {};
    try { address = JSON.parse(o.address_snapshot || '{}'); } catch {}
    const items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(o.id);
    return { ...o, address, items };
  });
  res.json({ orders });
};

exports.updateOrderStatus = (req, res) => {
  const id = Number(req.params.id);
  const { order_status } = req.body;
  const allowed = ['Order Placed', 'Order Confirmed', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'];
  if (!allowed.includes(order_status)) {
    return res.status(400).json({ error: 'Invalid order status.' });
  }
  const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(id);
  if (!order) return res.status(404).json({ error: 'Order not found.' });

  db.prepare('UPDATE orders SET order_status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?').run(order_status, id);

  db.prepare(`
    INSERT INTO notifications (user_id, title, message, type, link)
    VALUES (?, ?, ?, 'order', ?)
  `).run(
    order.user_id,
    `Order ${order_status}`,
    `Your order ${order.order_code} status is now: ${order_status}.`,
    `/track-order?code=${order.order_code}`
  );

  res.json({ message: `Order ${order.order_code} updated to ${order_status}.` });
};

// Customers
exports.listUsers = (_req, res) => {
  const users = db.prepare(`
    SELECT u.id, u.name, u.email, u.mobile, u.dob, u.role, u.is_active, u.created_at,
           (SELECT COUNT(*) FROM orders o WHERE o.user_id = u.id) as order_count
    FROM users u
    ORDER BY u.created_at DESC
  `).all().map((u) => ({ ...u, is_active: Boolean(u.is_active) }));
  res.json({ users });
};

exports.toggleUserActive = (req, res) => {
  const id = Number(req.params.id);
  if (id === req.user.id) return res.status(400).json({ error: 'You cannot deactivate your own admin account.' });
  const user = db.prepare('SELECT id, is_active FROM users WHERE id = ?').get(id);
  if (!user) return res.status(404).json({ error: 'User not found.' });

  const nextState = user.is_active ? 0 : 1;
  db.prepare('UPDATE users SET is_active = ? WHERE id = ?').run(nextState, id);
  res.json({ message: nextState ? 'Account activated.' : 'Account suspended.', is_active: Boolean(nextState) });
};

// Prescriptions
exports.listPrescriptions = (_req, res) => {
  const rows = db.prepare(`
    SELECT p.*, u.name as user_name, u.email as user_email, u.mobile as user_mobile
    FROM prescriptions p
    JOIN users u ON p.user_id = u.id
    ORDER BY p.created_at DESC, p.id DESC
  `).all();
  res.json({ prescriptions: rows });
};

exports.updatePrescriptionStatus = (req, res) => {
  const id = Number(req.params.id);
  const { status, pharmacist_notes = '' } = req.body;
  const allowed = ['Uploaded', 'Under Review', 'Verified', 'Requires Clarification', 'Rejected'];
  if (!allowed.includes(status)) return res.status(400).json({ error: 'Invalid verification status.' });

  const rx = db.prepare('SELECT * FROM prescriptions WHERE id = ?').get(id);
  if (!rx) return res.status(404).json({ error: 'Prescription not found.' });

  db.prepare('UPDATE prescriptions SET status = ?, pharmacist_notes = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?')
    .run(status, String(pharmacist_notes), id);

  db.prepare(`
    INSERT INTO notifications (user_id, title, message, type, link)
    VALUES (?, ?, ?, 'prescription', '/prescriptions')
  `).run(
    rx.user_id,
    `Prescription ${status}`,
    `Your document "${rx.original_name}" status is now ${status}. ${pharmacist_notes ? `Note: ${pharmacist_notes}` : ''}`
  );

  res.json({ message: `Prescription updated to ${status}.` });
};

// Lab Tests & Bookings
exports.createLabTest = (req, res) => {
  const { name, category, short_description, description = '', parameters_count = 1, sample_type = 'Blood', report_time = '24 Hours', mrp, discount_percent = 0 } = req.body;
  if (!name || !category || !short_description || !mrp) {
    return res.status(400).json({ error: 'Test name, category, short description, and MRP are required.' });
  }
  const mrpNum = Number(mrp);
  const discNum = Math.min(90, Math.max(0, Number(discount_percent) || 0));
  const price = Math.round(mrpNum * (1 - discNum / 100));
  const slug = `${slugify(name)}-${Date.now().toString().slice(-4)}`;

  const info = db.prepare(`
    INSERT INTO lab_tests (name, slug, category, short_description, description, parameters_count, sample_type, report_time, mrp, discount_percent, price)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(name.trim(), slug, category, short_description.trim(), (description || short_description).trim(), parseInt(parameters_count, 10) || 1, sample_type, report_time, mrpNum, discNum, price);

  const test = db.prepare('SELECT * FROM lab_tests WHERE id = ?').get(info.lastInsertRowid);
  res.status(201).json({ message: 'Lab test added.', test });
};

exports.updateLabTest = (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM lab_tests WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Lab test not found.' });

  const { name = existing.name, category = existing.category, short_description = existing.short_description, parameters_count = existing.parameters_count, mrp = existing.mrp, discount_percent = existing.discount_percent } = req.body;
  const mrpNum = Number(mrp);
  const discNum = Math.min(90, Math.max(0, Number(discount_percent) || 0));
  const price = Math.round(mrpNum * (1 - discNum / 100));

  db.prepare(`
    UPDATE lab_tests SET name = ?, category = ?, short_description = ?, parameters_count = ?, mrp = ?, discount_percent = ?, price = ?
    WHERE id = ?
  `).run(name.trim(), category, short_description.trim(), parseInt(parameters_count, 10) || 1, mrpNum, discNum, price, id);

  res.json({ message: 'Lab test updated.' });
};

exports.deleteLabTest = (req, res) => {
  const id = Number(req.params.id);
  db.prepare('DELETE FROM lab_tests WHERE id = ?').run(id);
  res.json({ message: 'Lab test removed.' });
};

exports.listLabBookings = (_req, res) => {
  const bookings = db.prepare(`
    SELECT b.*, u.email as user_email
    FROM lab_bookings b
    JOIN users u ON b.user_id = u.id
    ORDER BY b.created_at DESC, b.id DESC
  `).all();
  res.json({ bookings });
};

exports.updateLabBookingStatus = (req, res) => {
  const id = Number(req.params.id);
  const { status } = req.body;
  const allowed = ['Confirmed', 'Sample Collected', 'Report Ready', 'Cancelled'];
  if (!allowed.includes(status)) return res.status(400).json({ error: 'Invalid booking status.' });

  const booking = db.prepare('SELECT * FROM lab_bookings WHERE id = ?').get(id);
  if (!booking) return res.status(404).json({ error: 'Booking not found.' });

  db.prepare('UPDATE lab_bookings SET status = ? WHERE id = ?').run(status, id);
  db.prepare(`
    INSERT INTO notifications (user_id, title, message, type, link)
    VALUES (?, ?, ?, 'lab', '/account')
  `).run(booking.user_id, `Lab Booking: ${status}`, `Booking ${booking.booking_code} (${booking.test_name}) is now ${status}.`);

  res.json({ message: 'Booking status updated.' });
};

// Support tickets
exports.listSupportTickets = (_req, res) => {
  const tickets = db.prepare('SELECT * FROM support_tickets ORDER BY created_at DESC, id DESC').all();
  res.json({ tickets });
};

exports.updateSupportTicket = (req, res) => {
  const id = Number(req.params.id);
  const { status, admin_reply = '' } = req.body;
  const allowed = ['Open', 'In Progress', 'Resolved'];
  if (!allowed.includes(status)) return res.status(400).json({ error: 'Invalid ticket status.' });

  db.prepare('UPDATE support_tickets SET status = ?, admin_reply = ? WHERE id = ?').run(status, String(admin_reply), id);
  res.json({ message: 'Support ticket updated.' });
};
