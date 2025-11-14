const express = require('express');
const {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  addProductRating
} = require('../controllers/productController');
const Product = require('../models/Product');
const auth = require('../middleware/auth');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');

router
  .route('/')
  .get(getProducts)
  .post(protect, authorize('admin'), createProduct);

router
  .route('/:id')
  .get(getProduct)
  .put(protect, authorize('admin'), updateProduct)
  .delete(protect, authorize('admin'), deleteProduct);

router
  .route('/:id/reviews')
  .post(protect, addProductRating);

// @route   GET /api/products/:id
// @desc    Get product details
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findOne({ slug: req.params.id });
        
        if (!product) {
            return res.status(404).json({ msg: 'Product not found' });
        }

        res.json(product);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST /api/products/:id/reviews
// @desc    Add a review to a product
// @access  Private
router.post('/:id/reviews', auth, async (req, res) => {
    try {
        const product = await Product.findOne({ slug: req.params.id });
        
        if (!product) {
            return res.status(404).json({ msg: 'Product not found' });
        }

        const { rating, comment } = req.body;

        // Check if user has already reviewed this product
        const existingReview = product.reviews.find(
            review => review.userId.toString() === req.user.id
        );

        if (existingReview) {
            return res.status(400).json({ msg: 'You have already reviewed this product' });
        }

        // Add new review
        const newReview = {
            userId: req.user.id,
            rating,
            comment
        };

        product.reviews.unshift(newReview);
        product.updateRatingStats();
        await product.save();

        res.json(product);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   PUT /api/products/:id/reviews/:reviewId
// @desc    Update a review
// @access  Private
router.put('/:id/reviews/:reviewId', auth, async (req, res) => {
    try {
        const product = await Product.findOne({ slug: req.params.id });
        
        if (!product) {
            return res.status(404).json({ msg: 'Product not found' });
        }

        const review = product.reviews.find(
            review => review._id.toString() === req.params.reviewId
        );

        if (!review) {
            return res.status(404).json({ msg: 'Review not found' });
        }

        // Check if user owns the review
        if (review.userId.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'Not authorized' });
        }

        const { rating, comment } = req.body;
        review.rating = rating;
        review.comment = comment;
        review.updatedAt = Date.now();

        product.updateRatingStats();
        await product.save();

        res.json(product);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   DELETE /api/products/:id/reviews/:reviewId
// @desc    Delete a review
// @access  Private
router.delete('/:id/reviews/:reviewId', auth, async (req, res) => {
    try {
        const product = await Product.findOne({ slug: req.params.id });
        
        if (!product) {
            return res.status(404).json({ msg: 'Product not found' });
        }

        const reviewIndex = product.reviews.findIndex(
            review => review._id.toString() === req.params.reviewId
        );

        if (reviewIndex === -1) {
            return res.status(404).json({ msg: 'Review not found' });
        }

        // Check if user owns the review
        if (product.reviews[reviewIndex].userId.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'Not authorized' });
        }

        product.reviews.splice(reviewIndex, 1);
        product.updateRatingStats();
        await product.save();

        res.json(product);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router; 