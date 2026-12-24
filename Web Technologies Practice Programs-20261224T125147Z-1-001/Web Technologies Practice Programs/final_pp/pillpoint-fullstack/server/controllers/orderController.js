const crypto = require('crypto');
const { db } = require('../database/db');

function formatOrder(order) {
  if (!order) return null;
  let address = {};
  try { address = JSON.parse(order.address_snapshot || '{}'); } catch {}
  const items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(order.id).map((i) => ({
    ...i,
    prescription_required: Boolean(i.prescription_required)
  }));
  return { ...order, address, items };
}

exports.createOrder = (req, res) => {
  try {
    const { address, deliveryMethod, paymentMethod, prescriptionId } = req.body;

    // Validate address fields
    const requiredFields = ['full_name', 'mobile', 'house_flat', 'street', 'city', 'state', 'pincode'];
    for (const field of requiredFields) {
      if (!address || !String(address[field] || '').trim()) {
        return res.status(400).json({ error: `Please fill in your delivery ${field.replace('_', ' ')}.` });
      }
    }
    const cleanPincode = String(address.pincode).replace(/\D/g, '');
    if (cleanPincode.length !== 6) {
      return res.status(400).json({ error: 'Please enter a valid 6-digit Indian pincode.' });
    }
    const cleanMobile = String(address.mobile).replace(/\D/g, '');
    if (cleanMobile.length !== 10) {
      return res.status(400).json({ error: 'Please enter a valid 10-digit mobile number for delivery.' });
    }

    const allowedMethods = ['UPI', 'Card', 'COD'];
    if (!allowedMethods.includes(paymentMethod)) {
      return res.status(400).json({ error: 'Please select a valid payment option.' });
    }

    const cartRows = db.prepare(`
      SELECT ci.quantity, p.id as product_id, p.name, p.brand, p.image_url,
             p.selling_price, p.mrp, p.stock, p.prescription_required
      FROM cart_items ci
      JOIN products p ON ci.product_id = p.id
      WHERE ci.user_id = ? AND ci.saved_for_later = 0
    `).all(req.user.id);

    if (cartRows.length === 0) {
      return res.status(400).json({ error: 'Your cart is empty. Add items before checking out.' });
    }

    let requiresRx = false;
    for (const item of cartRows) {
      if (item.stock < item.quantity) {
        return res.status(400).json({ error: `Insufficient stock for ${item.name} (Available: ${item.stock}).` });
      }
      if (item.prescription_required) requiresRx = true;
    }

    let verifiedRxId = null;
    if (requiresRx) {
      if (!prescriptionId) {
        return res.status(400).json({
          error: 'Your cart includes a prescription-required item. Please select a Verified prescription before placing your order.'
        });
      }
      const rx = db.prepare('SELECT id, status FROM prescriptions WHERE id = ? AND user_id = ?').get(Number(prescriptionId), req.user.id);
      if (!rx) {
        return res.status(400).json({ error: 'Selected prescription could not be found.' });
      }
      if (rx.status !== 'Verified') {
        return res.status(400).json({
          error: `Prescription status is "${rx.status}". Prescription-required products require pharmacist verification ("Verified") before checkout.`
        });
      }
      verifiedRxId = rx.id;
    }

    const mrpTotal = cartRows.reduce((sum, i) => sum + i.mrp * i.quantity, 0);
    const sellingTotal = cartRows.reduce((sum, i) => sum + i.selling_price * i.quantity, 0);
    const discountTotal = Math.max(0, Math.round(mrpTotal - sellingTotal));
    const isExpress = deliveryMethod === 'Express Delivery';
    const baseDelivery = sellingTotal >= 499 ? 0 : 49;
    const deliveryCharge = isExpress ? (sellingTotal >= 999 ? 0 : 79) : baseDelivery;
    const totalAmount = Math.round(sellingTotal + deliveryCharge);

    const orderCode = `PP-2026-${Math.floor(10000 + crypto.randomInt(89999))}`;
    const estimatedDelivery = isExpress ? 'Tomorrow by 6:00 PM' : 'Within 2–3 Business Days';
    const paymentStatus = paymentMethod === 'COD' ? 'COD Pending (Demo)' : 'Demo Paid';

    const cleanAddress = {
      full_name: String(address.full_name).trim(),
      mobile: cleanMobile,
      house_flat: String(address.house_flat).trim(),
      street: String(address.street).trim(),
      city: String(address.city).trim(),
      state: String(address.state).trim(),
      pincode: cleanPincode
    };

    const createdOrderId = db.transaction(() => {
      const info = db.prepare(`
        INSERT INTO orders (
          order_code, user_id, address_snapshot, delivery_method, delivery_charge,
          subtotal, discount_total, total_amount, payment_method, payment_status,
          order_status, prescription_id, estimated_delivery
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Order Confirmed', ?, ?)
      `).run(
        orderCode, req.user.id, JSON.stringify(cleanAddress),
        isExpress ? 'Express Delivery' : 'Standard Delivery',
        deliveryCharge, Math.round(mrpTotal), discountTotal, totalAmount,
        paymentMethod, paymentStatus, verifiedRxId, estimatedDelivery
      );

      const insertItem = db.prepare(`
        INSERT INTO order_items (order_id, product_id, product_name, brand, image_url, quantity, unit_price, mrp, prescription_required)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      const decrementStock = db.prepare('UPDATE products SET stock = MAX(0, stock - ?) WHERE id = ?');

      for (const item of cartRows) {
        insertItem.run(info.lastInsertRowid, item.product_id, item.name, item.brand, item.image_url, item.quantity, item.selling_price, item.mrp, item.prescription_required);
        decrementStock.run(item.quantity, item.product_id);
      }

      db.prepare('DELETE FROM cart_items WHERE user_id = ? AND saved_for_later = 0').run(req.user.id);

      db.prepare(`
        INSERT INTO notifications (user_id, title, message, type, link)
        VALUES (?, ?, ?, 'order', ?)
      `).run(
        req.user.id,
        'Order Confirmed',
        `Your demo order ${orderCode} (₹${totalAmount}) has been confirmed.`,
        `/track-order?code=${orderCode}`
      );

      return info.lastInsertRowid;
    })();

    const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(createdOrderId);
    res.status(201).json({
      message: 'Order placed successfully!',
      order: formatOrder(order)
    });
  } catch (err) {
    console.error('Create order error:', err);
    res.status(500).json({ error: 'Unable to place your order right now. Please try again.' });
  }
};

exports.getMyOrders = (req, res) => {
  const orders = db.prepare('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC, id DESC').all(req.user.id);
  res.json({ orders: orders.map(formatOrder) });
};

exports.trackOrder = (req, res) => {
  const param = String(req.params.codeOrId || '').trim();
  const isNumeric = /^\d+$/.test(param);
  const order = db.prepare(
    `SELECT * FROM orders WHERE ${isNumeric ? 'id = ?' : 'UPPER(order_code) = UPPER(?)'}`
  ).get(isNumeric ? Number(param) : param);

  if (!order) {
    return res.status(404).json({ error: 'Order not found. Please check your Order ID.' });
  }
  if (order.user_id !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'You are not authorized to view this order.' });
  }

  res.json({ order: formatOrder(order) });
};
