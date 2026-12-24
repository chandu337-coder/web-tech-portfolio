const router = require('express').Router();
const publicController = require('../controllers/publicController');
const assetController = require('../controllers/assetController');
const { optionalAuth, requireAuth } = require('../middleware/auth');

router.get('/articles', publicController.listArticles);
router.get('/articles/:slug', publicController.getArticle);
router.get('/stores', publicController.listStores);
router.post('/support/tickets', optionalAuth, publicController.createSupportTicket);
router.get('/support/tickets/mine', requireAuth, publicController.getMyTickets);

router.get('/assets/product/:slug', assetController.getProductSvg);
router.get('/assets/:name', assetController.getGenericAssetSvg);

module.exports = router;
