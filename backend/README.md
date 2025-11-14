# Soul of State Backend

Backend API for the Soul of State cultural e-commerce website, built with Node.js, Express, and MongoDB.

## Features

- User Authentication (JWT-based)
- Product Management
- Order System
- Admin Dashboard
- Travel/Heritage Information API
- Contact Form Submission
- Email Notifications
- File Upload Support
- Error Handling & Validation

## Prerequisites

- Node.js (v14 or higher)
- MongoDB
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd soul-of-state/backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory with the following variables:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/soul_of_state
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=30d
NODE_ENV=development
EMAIL_SERVICE=gmail
EMAIL_USERNAME=your_email@gmail.com
EMAIL_PASSWORD=your_email_app_password
EMAIL_FROM=your_email@gmail.com
ADMIN_EMAIL=admin@soulofstate.com
CLIENT_URL=http://localhost:3000
```

4. Start the development server:
```bash
npm run dev
```

## API Endpoints

### Authentication
- POST /api/auth/register - Register a new user
- POST /api/auth/login - Login user
- GET /api/auth/me - Get current user
- GET /api/auth/logout - Logout user

### Products
- GET /api/products - Get all products
- GET /api/products/:id - Get single product
- POST /api/products - Create new product (Admin)
- PUT /api/products/:id - Update product (Admin)
- DELETE /api/products/:id - Delete product (Admin)
- POST /api/products/:id/reviews - Add product review

### Orders
- POST /api/orders - Create new order
- GET /api/orders - Get all orders (Admin)
- GET /api/orders/:id - Get order by ID
- GET /api/orders/myorders - Get logged in user orders
- PUT /api/orders/:id/pay - Update order to paid
- PUT /api/orders/:id/deliver - Update order to delivered (Admin)
- PUT /api/orders/:id/status - Update order status (Admin)

### Heritage
- GET /api/heritage - Get all heritage sites
- GET /api/heritage/:id - Get single heritage site
- POST /api/heritage - Create new heritage site (Admin)
- PUT /api/heritage/:id - Update heritage site (Admin)
- DELETE /api/heritage/:id - Delete heritage site (Admin)
- GET /api/heritage/state/:state - Get heritage sites by state
- GET /api/heritage/category/:category - Get heritage sites by category
- POST /api/heritage/:id/reviews - Add heritage site review

### Contact
- POST /api/contact - Submit contact form
- GET /api/contact - Get all contact submissions (Admin)
- GET /api/contact/:id - Get single contact submission (Admin)
- PUT /api/contact/:id/status - Update contact status (Admin)
- PUT /api/contact/:id/respond - Respond to contact (Admin)

## Deployment

### Deploying to Render

1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Configure the following settings:
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Environment Variables: Add all variables from your `.env` file

### Deploying to MongoDB Atlas

1. Create a MongoDB Atlas account
2. Create a new cluster
3. Get your connection string
4. Update the `MONGODB_URI` in your environment variables

## Security

- JWT-based authentication
- Password hashing with bcrypt
- Input validation
- Error handling middleware
- CORS enabled
- Rate limiting (recommended for production)

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License. 