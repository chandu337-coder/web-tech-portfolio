const router = require('express').Router();
const cartController = require('../controllers/cartController');
const { requireAuth } = require('../middleware/auth');

router.use(requireAuth);
router.get('/', cartController.getCart);
router.post('/add', cartController.addToCart);
router.post('/sync', cartController.syncGuestCart);
router.put('/item/:id', cartController.updateQuantity);
router.patch('/item/:id/save-for-later', cartController.toggleSaveForLater);
router.delete('/item/:id', cartController.removeCartItem);
router.delete('/clear', cartController.clearCart);

module.exports = router;
