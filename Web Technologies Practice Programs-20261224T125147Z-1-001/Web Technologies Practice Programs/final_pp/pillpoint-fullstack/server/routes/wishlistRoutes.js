const router = require('express').Router();
const wishlistController = require('../controllers/wishlistController');
const { requireAuth } = require('../middleware/auth');

router.use(requireAuth);
router.get('/', wishlistController.getWishlist);
router.post('/toggle', wishlistController.toggleWishlist);
router.post('/move-to-cart/:productId', wishlistController.moveToCart);
router.delete('/:productId', wishlistController.removeWishlistItem);

module.exports = router;
