const Heritage = require('../models/Heritage');

// @desc    Get all heritage sites
// @route   GET /api/heritage
// @access  Public
exports.getHeritageSites = async (req, res, next) => {
  try {
    // Build query
    let query;

    // Copy req.query
    const reqQuery = { ...req.query };

    // Fields to exclude
    const removeFields = ['select', 'sort', 'page', 'limit', 'state', 'category'];

    // Loop over removeFields and delete them from reqQuery
    removeFields.forEach(param => delete reqQuery[param]);

    // Create query string
    let queryStr = JSON.stringify(reqQuery);

    // Create operators ($gt, $gte, etc)
    queryStr = queryStr.replace(/\b(gt|gte|lt|lte|in)\b/g, match => `$${match}`);

    // Finding resource
    query = Heritage.find(JSON.parse(queryStr));

    // Filter by state if provided
    if (req.query.state) {
      query = query.find({ state: req.query.state });
    }

    // Filter by category if provided
    if (req.query.category) {
      query = query.find({ category: req.query.category });
    }

    // Select Fields
    if (req.query.select) {
      const fields = req.query.select.split(',').join(' ');
      query = query.select(fields);
    }

    // Sort
    if (req.query.sort) {
      const sortBy = req.query.sort.split(',').join(' ');
      query = query.sort(sortBy);
    } else {
      query = query.sort('-createdAt');
    }

    // Pagination
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const total = await Heritage.countDocuments();

    query = query.skip(startIndex).limit(limit);

    // Executing query
    const heritageSites = await query;

    // Pagination result
    const pagination = {};

    if (endIndex < total) {
      pagination.next = {
        page: page + 1,
        limit
      };
    }

    if (startIndex > 0) {
      pagination.prev = {
        page: page - 1,
        limit
      };
    }

    res.status(200).json({
      success: true,
      count: heritageSites.length,
      pagination,
      data: heritageSites
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single heritage site
// @route   GET /api/heritage/:id
// @access  Public
exports.getHeritageSite = async (req, res, next) => {
  try {
    const heritageSite = await Heritage.findById(req.params.id);

    if (!heritageSite) {
      return res.status(404).json({
        success: false,
        message: 'Heritage site not found'
      });
    }

    res.status(200).json({
      success: true,
      data: heritageSite
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Create new heritage site
// @route   POST /api/heritage
// @access  Private/Admin
exports.createHeritageSite = async (req, res, next) => {
  try {
    const heritageSite = await Heritage.create(req.body);

    res.status(201).json({
      success: true,
      data: heritageSite
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update heritage site
// @route   PUT /api/heritage/:id
// @access  Private/Admin
exports.updateHeritageSite = async (req, res, next) => {
  try {
    let heritageSite = await Heritage.findById(req.params.id);

    if (!heritageSite) {
      return res.status(404).json({
        success: false,
        message: 'Heritage site not found'
      });
    }

    heritageSite = await Heritage.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      data: heritageSite
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete heritage site
// @route   DELETE /api/heritage/:id
// @access  Private/Admin
exports.deleteHeritageSite = async (req, res, next) => {
  try {
    const heritageSite = await Heritage.findById(req.params.id);

    if (!heritageSite) {
      return res.status(404).json({
        success: false,
        message: 'Heritage site not found'
      });
    }

    await heritageSite.remove();

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get heritage sites by state
// @route   GET /api/heritage/state/:state
// @access  Public
exports.getHeritageSitesByState = async (req, res, next) => {
  try {
    const heritageSites = await Heritage.find({ state: req.params.state });

    res.status(200).json({
      success: true,
      count: heritageSites.length,
      data: heritageSites
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get heritage sites by category
// @route   GET /api/heritage/category/:category
// @access  Public
exports.getHeritageSitesByCategory = async (req, res, next) => {
  try {
    const heritageSites = await Heritage.find({ category: req.params.category });

    res.status(200).json({
      success: true,
      count: heritageSites.length,
      data: heritageSites
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Add heritage site review
// @route   POST /api/heritage/:id/reviews
// @access  Private
exports.addHeritageSiteReview = async (req, res, next) => {
  try {
    const { rating, comment } = req.body;

    const heritageSite = await Heritage.findById(req.params.id);

    if (!heritageSite) {
      return res.status(404).json({
        success: false,
        message: 'Heritage site not found'
      });
    }

    // Check if user already reviewed
    const alreadyReviewed = heritageSite.reviews.find(
      r => r.user.toString() === req.user.id
    );

    if (alreadyReviewed) {
      return res.status(400).json({
        success: false,
        message: 'Heritage site already reviewed'
      });
    }

    const review = {
      user: req.user.id,
      name: req.user.name,
      rating: Number(rating),
      comment
    };

    heritageSite.reviews.push(review);

    heritageSite.numReviews = heritageSite.reviews.length;

    heritageSite.rating =
      heritageSite.reviews.reduce((acc, item) => item.rating + acc, 0) /
      heritageSite.reviews.length;

    await heritageSite.save();

    res.status(201).json({
      success: true,
      message: 'Review added'
    });
  } catch (err) {
    next(err);
  }
}; 