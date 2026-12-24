const router = require('express').Router();
const accountController = require('../controllers/accountController');
const { requireAuth } = require('../middleware/auth');

router.use(requireAuth);
router.get('/addresses', accountController.getAddresses);
router.post('/addresses', accountController.addAddress);
router.delete('/addresses/:id', accountController.deleteAddress);
router.get('/notifications', accountController.getNotifications);
router.patch('/notifications/read-all', accountController.markAllRead);
router.patch('/notifications/:id/read', accountController.markNotificationRead);

module.exports = router;
