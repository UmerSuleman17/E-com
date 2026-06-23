# Wahab Mobiles - Full-Stack E-Commerce Application

A modern, full-stack e-commerce application for selling PTA-approved smartphones, built with the MERN stack (MongoDB, Express, React, Node.js).

## Features

- **User Authentication**: JWT-based authentication with login, register, and profile management
- **Product Catalog**: Browse and filter products by brand, price, condition, PTA status, and more
- **Shopping Cart**: Add, update, and remove items with real-time cart updates
- **Checkout Flow**: Multi-step checkout with shipping, delivery, and payment options
- **Order Management**: View order history and track order status
- **Responsive Design**: Fully responsive UI optimized for all devices
- **Smooth Animations**: Beautiful transitions and hover effects throughout

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation

### Frontend
- **React** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **React Router** - Navigation
- **Axios** - HTTP client

## Project Structure

```
wahab-mobiles/
├── backend/                 # Node.js/Express backend
│   ├── controllers/         # Route controllers
│   ├── middleware/          # Express middleware
│   ├── models/              # Mongoose models
│   ├── routes/              # API routes
│   ├── scripts/             # Utility scripts
│   ├── .env                 # Environment variables
│   ├── package.json
│   └── server.js            # Entry point
│
└── frontend/                # React frontend
    ├── src/
    │   ├── components/      # React components
    │   ├── contexts/        # React contexts (Auth, Cart)
    │   ├── lib/             # API utilities
    │   ├── pages/           # Page components
    │   ├── types/           # TypeScript types
    │   ├── App.tsx
    │   └── main.tsx
    ├── package.json
    └── vite.config.ts
```

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or Atlas)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd wahab-mobiles
```

2. Install backend dependencies:
```bash
cd backend
npm install
```

3. Install frontend dependencies:
```bash
cd ../frontend
npm install
```

4. Set up environment variables:

Backend `.env`:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/wahab-mobiles
JWT_SECRET=your-secret-key
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:5173
```

Frontend `.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

5. Seed the database:
```bash
cd backend
npm run seed
```

6. Start the development servers:

Backend:
```bash
cd backend
npm run dev
```

Frontend:
```bash
cd frontend
npm run dev
```

7. Open your browser and navigate to `http://localhost:5173`

## Default Credentials

After seeding the database, you can use these credentials:

- **Admin**: admin@wahabmobiles.com / admin123
- **Test User**: test@example.com / test123

## API Endpoints

### Authentication
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get single product
- `GET /api/products/featured` - Get featured products
- `GET /api/products/brand/:brand` - Get products by brand

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:itemId` - Update item quantity
- `DELETE /api/cart/:itemId` - Remove item from cart

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/my-orders` - Get user's orders
- `GET /api/orders/my-orders/:id` - Get order details
- `PUT /api/orders/my-orders/:id/cancel` - Cancel order

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Contact

Wahab Mobiles - info@wahabmobiles.com

---

Built with ❤️ for the digital generation.
