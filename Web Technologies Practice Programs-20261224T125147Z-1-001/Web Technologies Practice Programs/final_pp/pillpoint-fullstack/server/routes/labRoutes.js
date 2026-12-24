const router = require('express').Router();
const labController = require('../controllers/labController');
const { requireAuth } = require('../middleware/auth');

router.get('/tests', labController.listTests);
router.post('/bookings', requireAuth, labController.bookTest);
router.get('/bookings/mine', requireAuth, labController.getMyBookings);
router.patch('/bookings/:id/cancel', requireAuth, labController.cancelBooking);

module.exports = router;
