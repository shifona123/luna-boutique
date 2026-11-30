
import { createContext, useContext, useEffect, useState } from 'react'

const CartContext = createContext()

const API_URL = 'https://luna-boutique.onrender.com/api/cart'

// Get authentication token
const getToken = () => localStorage.getItem('lunaToken')

// Convert MongoDB cart format into the product format used by React
const formatCart = (items = []) => {
  return items
    .filter((item) => item.product)
    .map((item) => ({
      ...item.product,
      quantity: item.quantity,
    }))
}

// API request helper
const cartRequest = async (url, options = {}) => {
  const token = getToken()

  if (!token) {
    throw new Error('Please login to use your cart.')
  }

  const response = await fetch(`${API_URL}${url}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong.')
  }

  return data
}

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([])
  const [isCartLoading, setIsCartLoading] = useState(false)

  // Load cart from MongoDB
  const loadCart = async () => {
    const token = getToken()

    if (!token) {
      setCart([])
      return
    }

    try {
      setIsCartLoading(true)

      const data = await cartRequest('/')

      setCart(formatCart(data.cart))
    } catch (error) {
      console.error('Load cart error:', error.message)
    } finally {
      setIsCartLoading(false)
    }
  }

  // Load cart when the app starts and when login status changes
  useEffect(() => {
    loadCart()

    const handleAuthChange = () => {
      loadCart()
    }

    window.addEventListener('luna-auth-changed', handleAuthChange)

    return () => {
      window.removeEventListener('luna-auth-changed', handleAuthChange)
    }
  }, [])

  // Add product to MongoDB cart
  const addToCart = async (product) => {
    try {
      const productId = product._id || product.id

      const data = await cartRequest('/add', {
        method: 'POST',
        body: JSON.stringify({
          productId,
          quantity: 1,
        }),
      })

      setCart(formatCart(data.cart))
      return data
    } catch (error) {
      console.error('Add to cart error:', error.message)
      throw error
    }
  }

  // Remove product from MongoDB cart
  const removeFromCart = async (productId) => {
    try {
      const data = await cartRequest(`/remove/${productId}`, {
        method: 'DELETE',
      })

      setCart(formatCart(data.cart))
      return data
    } catch (error) {
      console.error('Remove from cart error:', error.message)
      throw error
    }
  }

  // Update product quantity in MongoDB
  const updateQuantity = async (productId, quantity) => {
    if (quantity < 1) return

    try {
      const data = await cartRequest(`/update/${productId}`, {
        method: 'PUT',
        body: JSON.stringify({ quantity }),
      })

      setCart(formatCart(data.cart))
      return data
    } catch (error) {
      console.error('Update cart quantity error:', error.message)
      throw error
    }
  }

  // Clear MongoDB cart
  const clearCart = async () => {
    try {
      await cartRequest('/clear', {
        method: 'DELETE',
      })

      setCart([])
    } catch (error) {
      console.error('Clear cart error:', error.message)
      throw error
    }
  }

  // Total number of items
  const cartCount = cart.reduce(
    (total, item) => total + (item.quantity || 1),
    0
  )

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart,
        cartCount,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        loadCart,
        isCartLoading,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  return useContext(CartContext)
}
