const express = require('express');
const {
  submitContactForm,
  getContactSubmissions,
  getContactSubmission,
  updateContactStatus,
  respondToContact
} = require('../controllers/contactController');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');

router.post('/', submitContactForm);

router
  .route('/')
  .get(protect, authorize('admin'), getContactSubmissions);

router
  .route('/:id')
  .get(protect, authorize('admin'), getContactSubmission);

router
  .route('/:id/status')
  .put(protect, authorize('admin'), updateContactStatus);

router
  .route('/:id/respond')
  .put(protect, authorize('admin'), respondToContact);

module.exports = router; 