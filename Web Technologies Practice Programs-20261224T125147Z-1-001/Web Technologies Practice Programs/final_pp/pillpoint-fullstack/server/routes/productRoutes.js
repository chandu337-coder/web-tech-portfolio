const router = require('express').Router();
const productController = require('../controllers/productController');
const { requireAuth } = require('../middleware/auth');

router.get('/categories', productController.listCategories);
router.get('/search/suggestions', productController.searchSuggestions);
router.get('/', productController.listProducts);
router.get('/:idOrSlug', productController.getProduct);
router.post('/:id/reviews', requireAuth, productController.addReview);

module.exports = router;
