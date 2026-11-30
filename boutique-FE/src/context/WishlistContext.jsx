
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react'

const WishlistContext = createContext(null)

const API_URL = 'https://luna-boutique.onrender.com/api/wishlist'

// Get authentication token
const getToken = () => localStorage.getItem('lunaToken')

// Format wishlist products
const formatWishlist = (items = []) => {
  return items.filter((product) => product && product._id)
}

// API request helper
const wishlistRequest = async (url, options = {}) => {
  const token = getToken()

  if (!token) {
    throw new Error('Please login to use your wishlist.')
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

// Wishlist Provider
export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([])
  const [isWishlistLoading, setIsWishlistLoading] = useState(false)

  // Load wishlist from MongoDB
  const loadWishlist = async () => {
    if (!getToken()) {
      setWishlist([])
      return
    }

    try {
      setIsWishlistLoading(true)

      const data = await wishlistRequest('/')

      setWishlist(formatWishlist(data.wishlist))
    } catch (error) {
      console.error('Load wishlist error:', error.message)
    } finally {
      setIsWishlistLoading(false)
    }
  }

  // Load wishlist when app starts or login changes
  useEffect(() => {
    loadWishlist()

    const handleAuthChange = () => {
      loadWishlist()
    }

    window.addEventListener('luna-auth-changed', handleAuthChange)

    return () => {
      window.removeEventListener('luna-auth-changed', handleAuthChange)
    }
  }, [])

  // Add product to wishlist
  const addToWishlist = async (product) => {
    try {
      const productId = product?._id || product?.id

      if (!productId) {
        throw new Error('Invalid product.')
      }

      const data = await wishlistRequest('/add', {
        method: 'POST',
        body: JSON.stringify({ productId }),
      })

      setWishlist(formatWishlist(data.wishlist))

      return data
    } catch (error) {
      console.error('Add to wishlist error:', error.message)
      throw error
    }
  }

  // Remove product from wishlist
  const removeFromWishlist = async (productId) => {
    try {
      const data = await wishlistRequest(`/remove/${productId}`, {
        method: 'DELETE',
      })

      setWishlist(formatWishlist(data.wishlist))

      return data
    } catch (error) {
      console.error('Remove from wishlist error:', error.message)
      throw error
    }
  }

  // Clear wishlist
  const clearWishlist = async () => {
    try {
      await wishlistRequest('/clear', {
        method: 'DELETE',
      })

      setWishlist([])
    } catch (error) {
      console.error('Clear wishlist error:', error.message)
      throw error
    }
  }

  // Check whether product is in wishlist
  const isInWishlist = (productId) => {
    return wishlist.some(
      (item) => String(item._id || item.id) === String(productId)
    )
  }

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        setWishlist,
        addToWishlist,
        removeFromWishlist,
        clearWishlist,
        isInWishlist,
        loadWishlist,
        isWishlistLoading,
      }}
    >
      {children}
    </WishlistContext.Provider>
  )
}

// Custom wishlist hook
export const useWishlist = () => {
  const context = useContext(WishlistContext)

  if (!context) {
    throw new Error(
      'useWishlist must be used inside WishlistProvider.'
    )
  }

  return context
}
