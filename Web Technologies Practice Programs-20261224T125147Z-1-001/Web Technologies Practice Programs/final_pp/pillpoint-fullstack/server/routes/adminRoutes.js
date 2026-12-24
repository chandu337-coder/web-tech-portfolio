const router = require('express').Router();
const adminController = require('../controllers/adminController');
const { requireAuth, requireAdmin } = require('../middleware/auth');

router.use(requireAuth, requireAdmin);

router.get('/stats', adminController.getDashboardStats);

router.post('/products', adminController.createProduct);
router.put('/products/:id', adminController.updateProduct);
router.delete('/products/:id', adminController.deleteProduct);

router.get('/orders', adminController.listAllOrders);
router.patch('/orders/:id/status', adminController.updateOrderStatus);

router.get('/users', adminController.listUsers);
router.patch('/users/:id/toggle-active', adminController.toggleUserActive);

router.get('/prescriptions', adminController.listPrescriptions);
router.patch('/prescriptions/:id/status', adminController.updatePrescriptionStatus);

router.post('/lab-tests', adminController.createLabTest);
router.put('/lab-tests/:id', adminController.updateLabTest);
router.delete('/lab-tests/:id', adminController.deleteLabTest);
router.get('/lab-bookings', adminController.listLabBookings);
router.patch('/lab-bookings/:id/status', adminController.updateLabBookingStatus);

router.get('/tickets', adminController.listSupportTickets);
router.patch('/tickets/:id', adminController.updateSupportTicket);

module.exports = router;
