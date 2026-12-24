const router = require('express').Router();
const prescriptionController = require('../controllers/prescriptionController');
const { requireAuth } = require('../middleware/auth');
const { handlePrescriptionUpload } = require('../middleware/upload');

router.use(requireAuth);
router.get('/', prescriptionController.listMyPrescriptions);
router.post('/upload', handlePrescriptionUpload, prescriptionController.uploadPrescription);
router.post('/:id/submit', prescriptionController.submitForReview);
router.delete('/:id', prescriptionController.deletePrescription);
router.get('/file/:filename', prescriptionController.getFile);

module.exports = router;
