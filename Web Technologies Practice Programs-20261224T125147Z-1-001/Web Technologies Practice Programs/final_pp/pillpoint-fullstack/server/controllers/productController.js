const { db } = require('../database/db');

function parseProduct(row) {
  if (!row) return null;
  let keyFeatures = [];
  let gallery = [];
  try { keyFeatures = JSON.parse(row.key_features || '[]'); } catch {}
  try { gallery = JSON.parse(row.gallery || '[]'); } catch {}
  return {
    ...row,
    key_features: keyFeatures,
    gallery,
    prescription_required: Boolean(row.prescription_required),
    is_featured: Boolean(row.is_featured),
    is_offer: Boolean(row.is_offer)
  };
}

exports.listCategories = (_req, res) => {
  const categories = db.prepare(`
    SELECT c.*, COUNT(p.id) as product_count
    FROM categories c
    LEFT JOIN products p ON p.category_id = c.id
    GROUP BY c.id
    ORDER BY c.sort_order ASC, c.name ASC
  `).all();
  res.json({ categories });
};

exports.listProducts = (req, res) => {
  try {
    const {
      q = '',
      category = '',
      condition = '',
      brand = '',
      minPrice,
      maxPrice,
      minRating,
      inStock,
      minDiscount,
      productType = '',
      offersOnly,
      featured,
      sort = 'popularity',
      page = 1,
      limit = 12
    } = req.query;

    const where = [];
    const params = [];

    if (q && String(q).trim()) {
      const term = `%${String(q).trim().toLowerCase()}%`;
      where.push('(LOWER(p.name) LIKE ? OR LOWER(p.brand) LIKE ? OR LOWER(p.category_name) LIKE ? OR LOWER(p.short_description) LIKE ? OR LOWER(p.health_condition) LIKE ?)');
      params.push(term, term, term, term, term);
    }

    if (category) {
      where.push('(LOWER(c.slug) = ? OR LOWER(p.category_name) = ?)');
      params.push(String(category).toLowerCase(), String(category).toLowerCase());
    }

    if (condition) {
      where.push('LOWER(p.health_condition) = ?');
      params.push(String(condition).toLowerCase());
    }

    if (brand) {
      const brands = String(brand).split(',').map((b) => b.trim().toLowerCase()).filter(Boolean);
      if (brands.length > 0) {
        where.push(`LOWER(p.brand) IN (${brands.map(() => '?').join(',')})`);
        params.push(...brands);
      }
    }

    if (productType) {
      const types = String(productType).split(',').map((t) => t.trim().toLowerCase()).filter(Boolean);
      if (types.length > 0) {
        where.push(`LOWER(p.product_type) IN (${types.map(() => '?').join(',')})`);
        params.push(...types);
      }
    }

    if (minPrice !== undefined && minPrice !== '') {
      where.push('p.selling_price >= ?');
      params.push(Number(minPrice));
    }
    if (maxPrice !== undefined && maxPrice !== '') {
      where.push('p.selling_price <= ?');
      params.push(Number(maxPrice));
    }
    if (minRating !== undefined && minRating !== '') {
      where.push('p.rating >= ?');
      params.push(Number(minRating));
    }
    if (inStock === 'true' || inStock === '1') {
      where.push('p.stock > 0');
    }
    if (minDiscount !== undefined && minDiscount !== '') {
      where.push('p.discount_percent >= ?');
      params.push(Number(minDiscount));
    }
    if (offersOnly === 'true' || offersOnly === '1') {
      where.push('(p.is_offer = 1 OR p.discount_percent >= 15)');
    }
    if (featured === 'true' || featured === '1') {
      where.push('p.is_featured = 1');
    }

    const whereSql = where.length > 0 ? `WHERE ${where.join(' AND ')}` : '';

    let orderSql = 'ORDER BY p.review_count DESC, p.rating DESC';
    switch (sort) {
      case 'price_asc':
        orderSql = 'ORDER BY p.selling_price ASC';
        break;
      case 'price_desc':
        orderSql = 'ORDER BY p.selling_price DESC';
        break;
      case 'rating':
        orderSql = 'ORDER BY p.rating DESC, p.review_count DESC';
        break;
      case 'newest':
        orderSql = 'ORDER BY p.id DESC';
        break;
      case 'discount':
        orderSql = 'ORDER BY p.discount_percent DESC';
        break;
      default:
        orderSql = 'ORDER BY p.is_featured DESC, p.review_count DESC';
    }

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(50, Math.max(1, parseInt(limit, 10) || 12));
    const offset = (pageNum - 1) * limitNum;

    const totalRow = db.prepare(`
      SELECT COUNT(*) as total
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      ${whereSql}
    `).get(...params);

    const rows = db.prepare(`
      SELECT p.*, c.slug as category_slug
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      ${whereSql}
      ${orderSql}
      LIMIT ? OFFSET ?
    `).all(...params, limitNum, offset);

    const facets = {
      brands: db.prepare('SELECT DISTINCT brand FROM products ORDER BY brand ASC').all().map((b) => b.brand),
      productTypes: db.prepare('SELECT DISTINCT product_type FROM products ORDER BY product_type ASC').all().map((t) => t.product_type)
    };

    res.json({
      products: rows.map(parseProduct),
      pagination: {
        total: totalRow.total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.max(1, Math.ceil(totalRow.total / limitNum))
      },
      facets
    });
  } catch (err) {
    console.error('List products error:', err);
    res.status(500).json({ error: 'Unable to load products right now.' });
  }
};

exports.searchSuggestions = (req, res) => {
  const q = String(req.query.q || '').trim().toLowerCase();
  if (!q) return res.json({ suggestions: [] });

  const term = `%${q}%`;
  const products = db.prepare(`
    SELECT id, name, slug, brand, category_name, selling_price, mrp, image_url, prescription_required
    FROM products
    WHERE LOWER(name) LIKE ? OR LOWER(brand) LIKE ? OR LOWER(category_name) LIKE ?
    ORDER BY review_count DESC
    LIMIT 6
  `).all(term, term, term);

  res.json({
    suggestions: products.map((p) => ({
      ...p,
      prescription_required: Boolean(p.prescription_required)
    }))
  });
};

exports.getProduct = (req, res) => {
  try {
    const param = String(req.params.idOrSlug || '').trim();
    const isNumeric = /^\d+$/.test(param);
    const row = db.prepare(`
      SELECT p.*, c.slug as category_slug
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE ${isNumeric ? 'p.id = ?' : 'p.slug = ?'}
    `).get(isNumeric ? Number(param) : param);

    if (!row) {
      return res.status(404).json({ error: 'Product not found.' });
    }

    const reviews = db.prepare(`
      SELECT id, author_name, rating, comment, created_at
      FROM product_reviews
      WHERE product_id = ?
      ORDER BY created_at DESC, id DESC
    `).all(row.id);

    const related = db.prepare(`
      SELECT p.*, c.slug as category_slug
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.category_id = ? AND p.id != ?
      ORDER BY p.rating DESC
      LIMIT 4
    `).all(row.category_id, row.id);

    res.json({
      product: parseProduct(row),
      reviews,
      related: related.map(parseProduct)
    });
  } catch (err) {
    console.error('Get product error:', err);
    res.status(500).json({ error: 'Unable to load product details.' });
  }
};

exports.addReview = (req, res) => {
  try {
    const productId = Number(req.params.id);
    const { rating, comment } = req.body;
    const product = db.prepare('SELECT id FROM products WHERE id = ?').get(productId);
    if (!product) return res.status(404).json({ error: 'Product not found.' });

    const ratingNum = Number(rating);
    if (!ratingNum || ratingNum < 1 || ratingNum > 5) {
      return res.status(400).json({ error: 'Please select a rating between 1 and 5 stars.' });
    }
    if (!comment || String(comment).trim().length < 5) {
      return res.status(400).json({ error: 'Please write a short review (at least 5 characters).' });
    }

    db.prepare(`
      INSERT INTO product_reviews (product_id, user_id, author_name, rating, comment)
      VALUES (?, ?, ?, ?, ?)
    `).run(productId, req.user.id, req.user.name, ratingNum, String(comment).trim());

    const stats = db.prepare('SELECT COUNT(*) as cnt, AVG(rating) as avgRating FROM product_reviews WHERE product_id = ?').get(productId);
    db.prepare('UPDATE products SET rating = ?, review_count = ? WHERE id = ?')
      .run(Number((stats.avgRating || 4.5).toFixed(1)), stats.cnt, productId);

    const reviews = db.prepare('SELECT id, author_name, rating, comment, created_at FROM product_reviews WHERE product_id = ? ORDER BY id DESC').all(productId);
    res.status(201).json({ message: 'Thank you for your review!', reviews });
  } catch (err) {
    console.error('Add review error:', err);
    res.status(500).json({ error: 'Failed to submit review.' });
  }
};
