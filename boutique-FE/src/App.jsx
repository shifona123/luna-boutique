
import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

// Customer pages
import Home from './pages/Home'
import Shop from './pages/Shop'
import ProductDetails from './pages/ProductDetails'
import CustomizeDress from './pages/CustomizeDress'
import Wishlist from './pages/Wishlist'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import About from './pages/About'
import Contact from './pages/Contact'
import MeasurementGuide from './pages/MeasurementGuide'
import OrderHistory from './pages/OrderHistory'
import MyAccount from './pages/MyAccount'
import Login from './pages/Login'
import Register from './pages/Register'

// Admin pages
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminProducts from './pages/admin/AdminProducts'
import AdminOrders from './pages/admin/AdminOrders'
import AdminSalesReports from './pages/admin/AdminSalesReports'
import AdminCustomRequests from './pages/admin/AdminCustomRequests'
import AdminCustomers from './pages/admin/AdminCustomers'

// Protect admin routes
const AdminProtectedRoute = ({ children }) => {
  const isAdminLoggedIn =
    localStorage.getItem('lunaAdminLoggedIn') === 'true'

  return isAdminLoggedIn ? children : <Navigate to="/admin" replace />
}

// Protect customer home entry
const CustomerHomeRoute = () => {
  const isLoggedIn = Boolean(localStorage.getItem('lunaToken'))

  return isLoggedIn ? <Home /> : <Navigate to="/login" replace />
}

const App = () => {
  const location = useLocation()
  const shouldReduceMotion = useReducedMotion()

  const isAdminPage = location.pathname.startsWith('/admin')

  const hideLayout =
    location.pathname === '/login' ||
    location.pathname === '/register' ||
    isAdminPage

  return (
    <>
      {!hideLayout && <Navbar />}

      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          key={location.pathname}
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, y: 15 }
          }
          animate={{ opacity: 1, y: 0 }}
          exit={
            shouldReduceMotion
              ? { opacity: 1 }
              : { opacity: 0, y: -10 }
          }
          transition={{
            duration: shouldReduceMotion ? 0 : 0.35,
            ease: 'easeInOut',
          }}
        >
          <Routes location={location}>
            {/* Customer routes */}
            <Route path="/" element={<CustomerHomeRoute />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/customize-dress" element={<CustomizeDress />} />
            <Route path="/measurement-guide" element={<MeasurementGuide />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/order-history" element={<OrderHistory />} />
            <Route path="/my-account" element={<MyAccount />} />

            {/* Customer login and registration */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Admin login */}
            <Route path="/admin" element={<AdminLogin />} />

            {/* Admin dashboard */}
            <Route
              path="/admin/dashboard"
              element={
                <AdminProtectedRoute>
                  <AdminDashboard />
                </AdminProtectedRoute>
              }
            />

            {/* Admin products */}
            <Route
              path="/admin/products"
              element={
                <AdminProtectedRoute>
                  <AdminProducts />
                </AdminProtectedRoute>
              }
            />

            {/* Admin orders */}
            <Route
              path="/admin/orders"
              element={
                <AdminProtectedRoute>
                  <AdminOrders />
                </AdminProtectedRoute>
              }
            />

            {/* Admin sales reports */}
            <Route
              path="/admin/sales-reports"
              element={
                <AdminProtectedRoute>
                  <AdminSalesReports />
                </AdminProtectedRoute>
              }
            />

            {/* Admin custom requests */}
            <Route
              path="/admin/custom-requests"
              element={
                <AdminProtectedRoute>
                  <AdminCustomRequests />
                </AdminProtectedRoute>
              }
            />

            {/* Admin customers */}
            <Route
              path="/admin/customers"
              element={
                <AdminProtectedRoute>
                  <AdminCustomers />
                </AdminProtectedRoute>
              }
            />

            {/* Unknown routes */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </motion.main>
      </AnimatePresence>

      {!hideLayout && <Footer />}
    </>
  )
}

export default App
