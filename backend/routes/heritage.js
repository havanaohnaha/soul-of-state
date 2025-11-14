const express = require('express');
const {
  getHeritageSites,
  getHeritageSite,
  createHeritageSite,
  updateHeritageSite,
  deleteHeritageSite,
  getHeritageSitesByState,
  getHeritageSitesByCategory,
  addHeritageSiteReview
} = require('../controllers/heritageController');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');

router
  .route('/')
  .get(getHeritageSites)
  .post(protect, authorize('admin'), createHeritageSite);

router
  .route('/:id')
  .get(getHeritageSite)
  .put(protect, authorize('admin'), updateHeritageSite)
  .delete(protect, authorize('admin'), deleteHeritageSite);

router
  .route('/state/:state')
  .get(getHeritageSitesByState);

router
  .route('/category/:category')
  .get(getHeritageSitesByCategory);

router
  .route('/:id/reviews')
  .post(protect, addHeritageSiteReview);

module.exports = router; 