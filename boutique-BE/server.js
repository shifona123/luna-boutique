
const dns = require('node:dns')
dns.setServers(['8.8.8.8', '8.8.4.4'])

const express = require('express')
const cors = require('cors')
require('dotenv').config()

const connectDB = require('./config/db.connect')

const authRoutes = require('./routes/authRoutes')
const addressRoutes = require('./routes/addressRoutes')
const productRoutes = require('./routes/productRoutes')
const orderRoutes = require('./routes/orderRoutes')
const userRoutes = require('./routes/userRoutes')
const customRequestRoutes = require('./routes/customRequestRoutes')
const cartRoutes = require('./routes/cartRoutes')
const wishlistRoutes = require('./routes/wishlistRoutes')

const app = express()

// CORS Configuration
app.use(
  cors({
    origin: [
      'http://localhost:5173',
      'https://luna-boutique-store-git-main-shifona123.vercel.app',
      'https://luna-boutique-store-7wr2ms3t2-shifona123.vercel.app',
    ],
    credentials: true,
  })
)

// Middleware
app.use(express.json())

// Test Route
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to LUNA Boutique Backend API!',
  })
})

// API Routes
app.use('/api/auth', authRoutes)
app.use('/api/addresses', addressRoutes)
app.use('/api/products', productRoutes)
app.use('/api/orders', orderRoutes)
app.use('/api/users', userRoutes)
app.use('/api/custom-requests', customRequestRoutes)
app.use('/api/cart', cartRoutes)
app.use('/api/wishlist', wishlistRoutes)

// Start Server
const PORT = process.env.PORT || 5000

const startServer = async () => {
  try {
    await connectDB()

    app.listen(PORT, () => {
      console.log(`LUNA Boutique server running on port ${PORT}`)
    })
  } catch (error) {
    console.error('Server startup failed:', error.message)
    process.exit(1)
  }
}

startServer()
