const mongoose = require('mongoose');

const HeritageSchema = new mongoose.Schema({
  state: {
    type: String,
    required: [true, 'Please specify the state'],
    enum: [
      'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
      'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
      'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
      'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
      'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
    ]
  },
  title: {
    type: String,
    required: [true, 'Please add a title'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Please add a description'],
    maxlength: [2000, 'Description cannot be more than 2000 characters']
  },
  category: {
    type: String,
    required: [true, 'Please specify a category'],
    enum: [
      'Historical Site', 'Cultural Heritage', 'Natural Heritage',
      'Art & Architecture', 'Traditional Craft', 'Festival',
      'Cuisine', 'Music & Dance', 'Other'
    ]
  },
  images: [{
    type: String,
    required: [true, 'Please add at least one image']
  }],
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number],
      required: [true, 'Please add coordinates']
    },
    address: {
      type: String,
      required: [true, 'Please add an address']
    }
  },
  bestTimeToVisit: {
    type: String,
    required: [true, 'Please specify the best time to visit']
  },
  entryFee: {
    type: Number,
    default: 0
  },
  visitingHours: {
    type: String,
    required: [true, 'Please specify visiting hours']
  },
  contactInfo: {
    phone: String,
    email: String,
    website: String
  },
  featured: {
    type: Boolean,
    default: false
  },
  rating: {
    type: Number,
    min: [1, 'Rating must be at least 1'],
    max: [5, 'Rating cannot be more than 5'],
    default: 0
  },
  numReviews: {
    type: Number,
    default: 0
  },
  reviews: [{
    user: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: true
    },
    name: {
      type: String,
      required: true
    },
    rating: {
      type: Number,
      required: true
    },
    comment: {
      type: String,
      required: true
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Create index for geospatial queries
HeritageSchema.index({ location: '2dsphere' });

// Create index for text search
HeritageSchema.index({ title: 'text', description: 'text' });

module.exports = mongoose.model('Heritage', HeritageSchema); 