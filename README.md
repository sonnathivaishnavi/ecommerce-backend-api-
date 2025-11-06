# E-Commerce Backend API

A complete backend system for an e-commerce application built with Node.js, Express, and MongoDB.

## Features

- **Product Catalog CRUD**: Create, read, update, delete products
- **Cart Management**: Add/remove items, update quantities
- **Wishlist**: Save favorite products
- **Order Management**: Place orders, view order history
- **Payment Integration**: Razorpay integration for payments
- **User Authentication**: JWT-based authentication
- **Admin Panel**: Admin-only product management

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   Update `.env` file with your credentials:
   ```
   MONGODB_URI=mongodb://localhost:27017/ecommerce
   JWT_SECRET=your_jwt_secret_key_here
   PORT=5000
   RAZORPAY_KEY_ID=your_razorpay_key_id
   RAZORPAY_KEY_SECRET=your_razorpay_key_secret
   ```

3. **Start MongoDB**
   Make sure MongoDB is running on your system

4. **Run the Application**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Products
- `GET /api/products` - Get all products (with pagination, search, filter)
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update` - Update cart item quantity
- `DELETE /api/cart/remove/:productId` - Remove item from cart
- `DELETE /api/cart/clear` - Clear entire cart

### Wishlist
- `GET /api/wishlist` - Get user wishlist
- `POST /api/wishlist/add` - Add product to wishlist
- `DELETE /api/wishlist/remove/:productId` - Remove from wishlist
- `DELETE /api/wishlist/clear` - Clear wishlist

### Orders
- `POST /api/orders/create` - Create new order
- `POST /api/orders/verify-payment` - Verify payment and confirm order
- `GET /api/orders/my-orders` - Get user order history
- `GET /api/orders/:id` - Get order by ID
- `PUT /api/orders/:id/cancel` - Cancel order

## Project Structure

```
├── config/
│   └── database.js          # Database connection
├── middleware/
│   └── auth.js             # Authentication middleware
├── models/
│   ├── User.js             # User model
│   ├── Product.js          # Product model
│   ├── Cart.js             # Cart model
│   ├── Order.js            # Order model
│   └── Wishlist.js         # Wishlist model
├── routes/
│   ├── auth.js             # Authentication routes
│   ├── products.js         # Product routes
│   ├── cart.js             # Cart routes
│   ├── orders.js           # Order routes
│   └── wishlist.js         # Wishlist routes
├── .env                    # Environment variables
├── package.json            # Dependencies
└── server.js              # Main server file
```

## Testing

Use tools like Postman or Thunder Client to test the API endpoints. Make sure to include the JWT token in the Authorization header for protected routes:

```
Authorization: Bearer <your_jwt_token>
```

## Admin Access

To create an admin user, manually update a user's role in the database:
```javascript
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```