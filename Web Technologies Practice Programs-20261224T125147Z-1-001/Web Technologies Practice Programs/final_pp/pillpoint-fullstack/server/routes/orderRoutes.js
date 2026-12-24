const router = require('express').Router();
const orderController = require('../controllers/orderController');
const { requireAuth } = require('../middleware/auth');

router.use(requireAuth);
router.post('/', orderController.createOrder);
router.get('/mine', orderController.getMyOrders);
router.get('/:codeOrId', orderController.trackOrder);

module.exports = router;
