
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

import {
  HiOutlineHeart,
  HiHeart,
  HiOutlineShoppingBag,
  HiOutlineArrowLeft,
  HiOutlineMinus,
  HiOutlinePlus,
  HiOutlineCheckCircle,
} from 'react-icons/hi'

const ProductDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [addedToCart, setAddedToCart] = useState(false)

  // Fetch selected product from MongoDB
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(
          `https://luna-boutique.onrender.com/api/products/${id}`
        )

        const data = await response.json()

        if (!response.ok || !data.success) {
          throw new Error(data.message || 'Product not found')
        }

        setProduct(data.product)

        if (data.product?.sizes?.length > 0) {
          setSelectedSize(data.product.sizes[0])
        }

        if (data.product?.colors?.length > 0) {
          setSelectedColor(data.product.colors[0])
        }
      } catch (err) {
        setError(err.message || 'Unable to load product')
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  // Check wishlist
  useEffect(() => {
    if (!product) return

    try {
      const wishlist = JSON.parse(
        localStorage.getItem('lunaWishlist') || '[]'
      )

      setIsWishlisted(
        wishlist.some(
          (item) => (item._id || item.id) === product._id
        )
      )
    } catch {
      setIsWishlisted(false)
    }
  }, [product])

  // Toggle wishlist
  const toggleWishlist = () => {
    try {
      const wishlist = JSON.parse(
        localStorage.getItem('lunaWishlist') || '[]'
      )

      const exists = wishlist.some(
        (item) => (item._id || item.id) === product._id
      )

      let updatedWishlist

      if (exists) {
        updatedWishlist = wishlist.filter(
          (item) => (item._id || item.id) !== product._id
        )
      } else {
        updatedWishlist = [...wishlist, product]
      }

      localStorage.setItem(
        'lunaWishlist',
        JSON.stringify(updatedWishlist)
      )

      setIsWishlisted(!exists)
      window.dispatchEvent(new Event('wishlistUpdated'))
    } catch {
      alert('Unable to update wishlist.')
    }
  }

  // Add to cart
  const addToCart = () => {
    try {
      const cart = JSON.parse(
        localStorage.getItem('lunaCart') || '[]'
      )

      const cartProduct = {
        ...product,
        selectedSize,
        selectedColor,
        quantity,
      }

      const existingIndex = cart.findIndex(
        (item) =>
          (item._id || item.id) === product._id &&
          (item.selectedSize || '') === selectedSize &&
          (item.selectedColor || '') === selectedColor
      )

      if (existingIndex !== -1) {
        cart[existingIndex].quantity =
          (Number(cart[existingIndex].quantity) || 0) + quantity
      } else {
        cart.push(cartProduct)
      }

      localStorage.setItem('lunaCart', JSON.stringify(cart))

      window.dispatchEvent(new Event('cartUpdated'))
      setAddedToCart(true)
    } catch {
      alert('Unable to add this product to your bag.')
    }
  }

  // Buy now
  const buyNow = () => {
    try {
      const cartProduct = {
        ...product,
        selectedSize,
        selectedColor,
        quantity,
      }

      sessionStorage.setItem(
        'lunaBuyNow',
        JSON.stringify(cartProduct)
      )

      navigate('/checkout')
    } catch {
      alert('Unable to continue. Please try again.')
    }
  }

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-sm tracking-widest text-[#8b7766]">
          LOADING PRODUCT...
        </p>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-6 text-center">
        <h2 className="text-2xl font-serif text-[#3d3028]">
          Product Not Found
        </h2>

        <p className="mt-3 text-sm text-gray-500">
          {error || 'This product may no longer be available.'}
        </p>

        <Link
          to="/shop"
          className="mt-6 bg-[#3d3028] px-7 py-3 text-xs tracking-widest text-white hover:bg-[#6b5142]"
        >
          BACK TO SHOP
        </Link>
      </div>
    )
  }

  const price = Number(product.price) || 0
  const stock = Number(product.stock) || 0

  return (
    <div className="bg-[#fffdf9] min-h-screen">

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-5 md:px-10 pt-8">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-xs tracking-widest text-[#8b7766] hover:text-[#3d3028]"
        >
          <HiOutlineArrowLeft />
          BACK TO SHOP
        </Link>
      </div>

      {/* Product Details */}
      <section className="max-w-7xl mx-auto px-5 md:px-10 py-10 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-20">

          {/* Product Image */}
          <div className="bg-[#f5f0e9] overflow-hidden">
            <img
              src={
                product.image ||
                'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1000&q=85'
              }
              alt={product.name}
              className="w-full aspect-[3/4] object-cover"
            />
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">

            <p className="text-xs tracking-[0.3em] uppercase text-[#a18a75]">
              {product.category || 'LUNA COLLECTION'}
            </p>

            <h1 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-serif text-[#3d3028] leading-tight">
              {product.name}
            </h1>

            <div className="mt-6 flex items-center gap-4">
              <span className="text-2xl font-medium text-[#3d3028]">
                ₹{price.toLocaleString('en-IN')}
              </span>
            </div>

            <div className="mt-6 h-px bg-[#e8dfd5]" />

            {/* Description */}
            <div className="mt-6">
              <h3 className="text-sm font-medium tracking-widest uppercase text-[#3d3028]">
                Product Description
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#82766c]">
                {product.description || 'Discover this beautiful piece from the LUNA collection.'}
              </p>
            </div>

            {/* Sizes */}
            {product.sizes?.length > 0 && (
              <div className="mt-8">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xs tracking-widest uppercase text-[#3d3028]">
                    Select Size
                  </h3>

                  <Link
                    to="/measurement-guide"
                    className="text-xs text-[#9b806b] underline underline-offset-4"
                  >
                    Size Guide
                  </Link>
                </div>

                <div className="flex flex-wrap gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-12 px-4 py-3 border text-xs transition ${
                        selectedSize === size
                          ? 'border-[#3d3028] bg-[#3d3028] text-white'
                          : 'border-[#ded5ca] text-[#3d3028] hover:border-[#3d3028]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Colors */}
            {product.colors?.length > 0 && (
              <div className="mt-8">
                <h3 className="mb-4 text-xs tracking-widest uppercase text-[#3d3028]">
                  Select Color
                </h3>

                <div className="flex flex-wrap gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-3 border text-xs transition ${
                        selectedColor === color
                          ? 'border-[#3d3028] bg-[#3d3028] text-white'
                          : 'border-[#ded5ca] text-[#3d3028] hover:border-[#3d3028]'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mt-8">
              <h3 className="mb-4 text-xs tracking-widest uppercase text-[#3d3028]">
                Quantity
              </h3>

              <div className="flex items-center border border-[#ded5ca] w-fit">
                <button
                  type="button"
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  className="p-3 text-[#3d3028]"
                  aria-label="Decrease quantity"
                >
                  <HiOutlineMinus />
                </button>

                <span className="w-10 text-center text-sm">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setQuantity((prev) =>
                      Math.min(stock || 99, prev + 1)
                    )
                  }
                  disabled={stock > 0 && quantity >= stock}
                  className="p-3 text-[#3d3028] disabled:opacity-30"
                  aria-label="Increase quantity"
                >
                  <HiOutlinePlus />
                </button>
              </div>
            </div>

            {/* Stock */}
            <p className={`mt-5 text-xs ${stock > 0 ? 'text-green-700' : 'text-red-600'}`}>
              {stock > 0 ? `${stock} pieces available` : 'Currently out of stock'}
            </p>

            {/* Buttons */}
            <div className="mt-7 flex flex-col sm:flex-row gap-3">

              <button
                type="button"
                onClick={addToCart}
                disabled={stock <= 0}
                className="flex-1 flex items-center justify-center gap-3 bg-[#3d3028] text-white py-4 px-6 text-xs tracking-widest hover:bg-[#6b5142] transition disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <HiOutlineShoppingBag size={18} />
                ADD TO BAG
              </button>

              <button
                type="button"
                onClick={buyNow}
                disabled={stock <= 0}
                className="flex-1 border border-[#3d3028] text-[#3d3028] py-4 px-6 text-xs tracking-widest hover:bg-[#f5f0e9] transition disabled:opacity-40 disabled:cursor-not-allowed"
              >
                BUY NOW
              </button>

            </div>

            {addedToCart && (
              <p className="mt-4 flex items-center gap-2 text-sm text-green-700">
                <HiOutlineCheckCircle size={18} />
                Product added to your bag successfully!
                <button
                  type="button"
                  onClick={() => navigate('/cart')}
                  className="underline underline-offset-4"
                >
                  View Bag
                </button>
              </p>
            )}

            {/* Wishlist */}
            <button
              type="button"
              onClick={toggleWishlist}
              className="mt-6 flex items-center justify-center gap-2 border border-[#ded5ca] py-4 text-xs tracking-widest text-[#3d3028] hover:bg-[#f5f0e9] transition"
            >
              {isWishlisted ? (
                <HiHeart size={18} className="text-red-600" />
              ) : (
                <HiOutlineHeart size={18} />
              )}

              {isWishlisted ? 'REMOVE FROM WISHLIST' : 'ADD TO WISHLIST'}
            </button>

            {/* Extra Information */}
            <div className="mt-10 border-t border-[#e8dfd5] pt-6 space-y-3">
              <p className="text-xs text-[#82766c]">
                <span className="text-[#3d3028] font-medium">
                  COLLECTION:
                </span>{' '}
                {product.category}
              </p>

              <p className="text-xs text-[#82766c]">
                <span className="text-[#3d3028] font-medium">
                  AVAILABILITY:
                </span>{' '}
                {stock > 0 ? 'In Stock' : 'Out of Stock'}
              </p>

              <p className="text-xs text-[#82766c]">
                <span className="text-[#3d3028] font-medium">
                  BRAND:
                </span>{' '}
                LUNA Boutique
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Back to Shop */}
      <section className="text-center bg-[#f5f0e9] py-14 px-5">
        <h2 className="text-2xl md:text-3xl font-serif text-[#3d3028]">
          Find More Pieces You Love
        </h2>

        <p className="mt-3 text-sm text-[#82766c]">
          Explore more beautiful styles from LUNA Boutique.
        </p>

        <Link
          to="/shop"
          className="inline-block mt-7 bg-[#3d3028] text-white px-8 py-4 text-xs tracking-widest hover:bg-[#6b5142] transition"
        >
          CONTINUE SHOPPING
        </Link>
      </section>

    </div>
  )
}

export default ProductDetails
