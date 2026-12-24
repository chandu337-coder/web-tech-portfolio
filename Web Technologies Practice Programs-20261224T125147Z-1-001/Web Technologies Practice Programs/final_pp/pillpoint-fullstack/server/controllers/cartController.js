const { db } = require('../database/db');

function buildCartResponse(userId) {
  const rows = db.prepare(`
    SELECT ci.id as cart_item_id, ci.quantity, ci.saved_for_later,
           p.id as product_id, p.name, p.slug, p.brand, p.category_name,
           p.mrp, p.discount_percent, p.selling_price, p.stock, p.image_url,
           p.prescription_required
    FROM cart_items ci
    JOIN products p ON ci.product_id = p.id
    WHERE ci.user_id = ?
    ORDER BY ci.created_at DESC, ci.id DESC
  `).all(userId);

  const items = [];
  const savedForLater = [];

  let mrpTotal = 0;
  let sellingTotal = 0;
  let itemCount = 0;
  let requiresPrescription = false;

  for (const r of rows) {
    const formatted = {
      ...r,
      prescription_required: Boolean(r.prescription_required),
      saved_for_later: Boolean(r.saved_for_later)
    };
    if (formatted.saved_for_later) {
      savedForLater.push(formatted);
    } else {
      items.push(formatted);
      mrpTotal += r.mrp * r.quantity;
      sellingTotal += r.selling_price * r.quantity;
      itemCount += r.quantity;
      if (r.prescription_required) requiresPrescription = true;
    }
  }

  const discount = Math.max(0, Math.round(mrpTotal - sellingTotal));
  const deliveryCharge = sellingTotal === 0 ? 0 : sellingTotal >= 499 ? 0 : 49;
  const grandTotal = Math.round(sellingTotal + deliveryCharge);

  return {
    items,
    savedForLater,
    summary: {
      itemCount,
      mrpTotal: Math.round(mrpTotal),
      subtotal: Math.round(sellingTotal),
      discount,
      deliveryCharge,
      grandTotal,
      freeDeliveryThreshold: 499,
      requiresPrescription
    }
  };
}

exports.getCart = (req, res) => {
  res.json(buildCartResponse(req.user.id));
};

exports.addToCart = (req, res) => {
  try {
    const productId = Number(req.body.productId);
    const quantity = Math.max(1, parseInt(req.body.quantity, 10) || 1);

    const product = db.prepare('SELECT id, name, stock FROM products WHERE id = ?').get(productId);
    if (!product) return res.status(404).json({ error: 'Product not found.' });
    if (product.stock <= 0) return res.status(400).json({ error: `${product.name} is currently out of stock.` });

    const existing = db.prepare(
      'SELECT id, quantity FROM cart_items WHERE user_id = ? AND product_id = ? AND saved_for_later = 0'
    ).get(req.user.id, productId);

    const newQty = (existing ? existing.quantity : 0) + quantity;
    if (newQty > product.stock) {
      return res.status(400).json({ error: `Only ${product.stock} unit(s) available in stock.` });
    }

    if (existing) {
      db.prepare('UPDATE cart_items SET quantity = ? WHERE id = ?').run(newQty, existing.id);
    } else {
      db.prepare('INSERT INTO cart_items (user_id, product_id, quantity, saved_for_later) VALUES (?, ?, ?, 0)')
        .run(req.user.id, productId, quantity);
    }

    res.json({ message: 'Added to cart.', ...buildCartResponse(req.user.id) });
  } catch (err) {
    console.error('Add to cart error:', err);
    res.status(500).json({ error: 'Unable to update cart.' });
  }
};

exports.updateQuantity = (req, res) => {
  try {
    const cartItemId = Number(req.params.id);
    const quantity = parseInt(req.body.quantity, 10);

    const item = db.prepare(`
      SELECT ci.*, p.stock, p.name
      FROM cart_items ci
      JOIN products p ON ci.product_id = p.id
      WHERE ci.id = ? AND ci.user_id = ?
    `).get(cartItemId, req.user.id);

    if (!item) return res.status(404).json({ error: 'Cart item not found.' });

    if (!quantity || quantity <= 0) {
      db.prepare('DELETE FROM cart_items WHERE id = ?').run(cartItemId);
      return res.json({ message: 'Item removed from cart.', ...buildCartResponse(req.user.id) });
    }

    if (quantity > item.stock) {
      return res.status(400).json({ error: `Only ${item.stock} unit(s) of ${item.name} available.` });
    }

    db.prepare('UPDATE cart_items SET quantity = ? WHERE id = ?').run(quantity, cartItemId);
    res.json(buildCartResponse(req.user.id));
  } catch (err) {
    console.error('Update cart quantity error:', err);
    res.status(500).json({ error: 'Unable to update quantity.' });
  }
};

exports.toggleSaveForLater = (req, res) => {
  try {
    const cartItemId = Number(req.params.id);
    const item = db.prepare('SELECT * FROM cart_items WHERE id = ? AND user_id = ?').get(cartItemId, req.user.id);
    if (!item) return res.status(404).json({ error: 'Cart item not found.' });

    const targetState = item.saved_for_later ? 0 : 1;
    const conflict = db.prepare(
      'SELECT id, quantity FROM cart_items WHERE user_id = ? AND product_id = ? AND saved_for_later = ?'
    ).get(req.user.id, item.product_id, targetState);

    if (conflict) {
      db.prepare('UPDATE cart_items SET quantity = quantity + ? WHERE id = ?').run(item.quantity, conflict.id);
      db.prepare('DELETE FROM cart_items WHERE id = ?').run(item.id);
    } else {
      db.prepare('UPDATE cart_items SET saved_for_later = ? WHERE id = ?').run(targetState, item.id);
    }

    res.json({
      message: targetState ? 'Saved for later.' : 'Moved back to cart.',
      ...buildCartResponse(req.user.id)
    });
  } catch (err) {
    console.error('Save for later error:', err);
    res.status(500).json({ error: 'Unable to move item.' });
  }
};

exports.removeCartItem = (req, res) => {
  const cartItemId = Number(req.params.id);
  db.prepare('DELETE FROM cart_items WHERE id = ? AND user_id = ?').run(cartItemId, req.user.id);
  res.json({ message: 'Removed from cart.', ...buildCartResponse(req.user.id) });
};

exports.clearCart = (req, res) => {
  db.prepare('DELETE FROM cart_items WHERE user_id = ? AND saved_for_later = 0').run(req.user.id);
  res.json({ message: 'Cart cleared.', ...buildCartResponse(req.user.id) });
};

exports.syncGuestCart = (req, res) => {
  try {
    const guestItems = Array.isArray(req.body.items) ? req.body.items : [];
    for (const g of guestItems) {
      const pid = Number(g.productId || g.product_id);
      const qty = Math.max(1, parseInt(g.quantity, 10) || 1);
      const product = db.prepare('SELECT id, stock FROM products WHERE id = ?').get(pid);
      if (!product || product.stock <= 0) continue;

      const existing = db.prepare(
        'SELECT id, quantity FROM cart_items WHERE user_id = ? AND product_id = ? AND saved_for_later = 0'
      ).get(req.user.id, pid);

      if (existing) {
        const mergedQty = Math.min(product.stock, existing.quantity + qty);
        db.prepare('UPDATE cart_items SET quantity = ? WHERE id = ?').run(mergedQty, existing.id);
      } else {
        db.prepare('INSERT INTO cart_items (user_id, product_id, quantity, saved_for_later) VALUES (?, ?, ?, 0)')
          .run(req.user.id, pid, Math.min(product.stock, qty));
      }
    }
    res.json(buildCartResponse(req.user.id));
  } catch (err) {
    console.error('Sync cart error:', err);
    res.status(500).json({ error: 'Unable to sync cart.' });
  }
};

exports.buildCartResponse = buildCartResponse;
