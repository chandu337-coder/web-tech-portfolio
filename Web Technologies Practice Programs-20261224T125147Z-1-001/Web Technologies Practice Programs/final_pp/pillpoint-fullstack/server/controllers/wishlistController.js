const { db } = require('../database/db');

function fetchWishlist(userId) {
  return db.prepare(`
    SELECT w.id as wishlist_id, w.created_at as saved_at,
           p.id, p.name, p.slug, p.brand, p.category_name, p.short_description,
           p.mrp, p.discount_percent, p.selling_price, p.stock, p.rating,
           p.review_count, p.image_url, p.prescription_required
    FROM wishlist w
    JOIN products p ON w.product_id = p.id
    WHERE w.user_id = ?
    ORDER BY w.created_at DESC
  `).all(userId).map((p) => ({
    ...p,
    prescription_required: Boolean(p.prescription_required)
  }));
}

exports.getWishlist = (req, res) => {
  res.json({ items: fetchWishlist(req.user.id) });
};

exports.toggleWishlist = (req, res) => {
  const productId = Number(req.body.productId);
  const product = db.prepare('SELECT id FROM products WHERE id = ?').get(productId);
  if (!product) return res.status(404).json({ error: 'Product not found.' });

  const existing = db.prepare('SELECT id FROM wishlist WHERE user_id = ? AND product_id = ?').get(req.user.id, productId);
  let added = false;
  if (existing) {
    db.prepare('DELETE FROM wishlist WHERE id = ?').run(existing.id);
  } else {
    db.prepare('INSERT INTO wishlist (user_id, product_id) VALUES (?, ?)').run(req.user.id, productId);
    added = true;
  }

  res.json({
    added,
    message: added ? 'Added to your wishlist.' : 'Removed from wishlist.',
    items: fetchWishlist(req.user.id)
  });
};

exports.removeWishlistItem = (req, res) => {
  const productId = Number(req.params.productId);
  db.prepare('DELETE FROM wishlist WHERE user_id = ? AND product_id = ?').run(req.user.id, productId);
  res.json({ message: 'Removed from wishlist.', items: fetchWishlist(req.user.id) });
};

exports.moveToCart = (req, res) => {
  const productId = Number(req.params.productId);
  const product = db.prepare('SELECT id, name, stock FROM products WHERE id = ?').get(productId);
  if (!product) return res.status(404).json({ error: 'Product not found.' });
  if (product.stock <= 0) return res.status(400).json({ error: `${product.name} is currently out of stock.` });

  const existingCart = db.prepare(
    'SELECT id, quantity FROM cart_items WHERE user_id = ? AND product_id = ? AND saved_for_later = 0'
  ).get(req.user.id, productId);

  if (existingCart) {
    const newQty = Math.min(product.stock, existingCart.quantity + 1);
    db.prepare('UPDATE cart_items SET quantity = ? WHERE id = ?').run(newQty, existingCart.id);
  } else {
    db.prepare('INSERT INTO cart_items (user_id, product_id, quantity, saved_for_later) VALUES (?, ?, 1, 0)')
      .run(req.user.id, productId);
  }

  db.prepare('DELETE FROM wishlist WHERE user_id = ? AND product_id = ?').run(req.user.id, productId);
  res.json({ message: 'Moved to cart.', items: fetchWishlist(req.user.id) });
};
