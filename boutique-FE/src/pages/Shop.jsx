
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'

import {
  HiOutlineHeart,
  HiHeart,
  HiOutlineShoppingBag,
  HiOutlineSearch,
  HiStar,
  HiOutlineArrowRight,
} from 'react-icons/hi'

import { useCart } from '../context/CartContext.jsx'
import { useWishlist } from '../context/WishlistContext.jsx'

const API_URL = 'https://luna-boutique.onrender.com/api/products'

const collections = [
  {
    name: 'Sarees',
    subtitle: 'Timeless Indian Elegance',
    image:
      'https://images.unsplash.com/photo-1745482031782-78f33f4c27ff?q=80&w=687&auto=format&fit=crop',
  },
  {
    name: 'Anarkali Dress',
    subtitle: 'Graceful Traditional Style',
    image:
      'https://images.unsplash.com/photo-1756483509254-3cc48a5a15b2?q=80&w=687&auto=format&fit=crop',
  },
  {
    name: 'Western Tops',
    subtitle: 'Modern Everyday Style',
    image:
      'https://plus.unsplash.com/premium_photo-1673367754052-e92ce94b512b?q=80&w=687&auto=format&fit=crop',
  },
]

const getProductId = (product) => product?._id || product?.id

// Reusable product image with individual image handling
const ProductImage = ({ product, className, alt }) => {
  const [imageError, setImageError] = useState(false)

  const imageUrl = product?.image?.trim()

  return (
    <>
      {imageUrl && !imageError ? (
        <img
          src={imageUrl}
          alt={alt || product?.name || 'LUNA Boutique product'}
          loading="lazy"
          onError={() => setImageError(true)}
          className={className}
        />
      ) : (
        <div
          className={`${className} flex flex-col items-center justify-center bg-[#e9dfd5] text-[#98785f]`}
        >
          <HiOutlineShoppingBag className="mb-2 text-4xl" />
          <span className="text-[10px] tracking-widest">
            IMAGE NOT AVAILABLE
          </span>
        </div>
      )}
    </>
  )
}

const Shop = () => {
  const shouldReduceMotion = useReducedMotion()

  const { addToCart: addProductToCart } = useCart()

  const {
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
  } = useWishlist()

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = [
    'All',
    'Sarees',
    'Anarkali Dress',
    'Dresses',
    'Western Tops',
    'Ethnic Wear',
    'Casual Wear',
    'Party Wear',
    'Western Wear',
    'Traditional Wear',
  ]

  // FETCH PRODUCTS FROM MONGODB
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(API_URL)
        const data = await response.json()

        if (!response.ok || !data.success) {
          throw new Error(data.message || 'Unable to load products.')
        }

        setProducts(data.products || [])
      } catch (err) {
        setError(err.message || 'Unable to connect to the server.')
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  // TOGGLE WISHLIST USING MONGODB
  const toggleWishlist = async (product) => {
    const productId = getProductId(product)

    try {
      if (isInWishlist(productId)) {
        await removeFromWishlist(productId)
      } else {
        await addToWishlist(product)
      }
    } catch (error) {
      alert(error.message || 'Unable to update wishlist.')
    }
  }

  // ADD TO CART
  const addToCart = (product) => {
    addProductToCart(product)
    alert(`${product.name} added to your shopping bag!`)
  }

  // BUY NOW
  const buyNow = (product) => {
    sessionStorage.setItem(
      'lunaBuyNow',
      JSON.stringify(product)
    )
  }

  // SCROLL TO PRODUCTS
  const scrollToProducts = () => {
    document.getElementById('luna-products')?.scrollIntoView({
      behavior: 'smooth',
    })
  }

  // SELECT COLLECTION
  const selectCollection = (category) => {
    setSelectedCategory(category)
    scrollToProducts()
  }

  // FILTER PRODUCTS
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === 'All' ||
      product.category === selectedCategory

    const matchesSearch = String(product.name || '')
      .toLowerCase()
      .includes(search.toLowerCase())

    return matchesCategory && matchesSearch
  })

  // BEST SELLERS
  const featuredProducts = products.filter(
    (product) => product.isFeatured
  )

  const bestSellers = (
    featuredProducts.length > 0 ? featuredProducts : products
  ).slice(0, 3)

  return (
    <main className="overflow-hidden bg-[#fbf8f4] text-[#49362e]">

      {/* HERO BANNER */}
      <section className="relative flex min-h-[520px] items-center justify-center overflow-hidden md:min-h-[680px]">

        <img
          src="https://images.unsplash.com/photo-1681337150861-717596b6ffd4?q=80&w=1175&auto=format&fit=crop"
          alt="LUNA Boutique fashion collection"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-[#382820]/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#49362e]/20 via-transparent to-[#49362e]/50" />

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 mx-auto max-w-4xl px-5 py-20 text-center text-white"
        >

          <p className="text-[10px] tracking-[0.5em] text-[#f2d8c5] md:text-xs">
            THE ART OF DRESSING BEAUTIFULLY
          </p>

          <div className="mx-auto my-6 h-px w-16 bg-[#f2d8c5]" />

          <h1 className="font-serif text-5xl leading-tight md:text-7xl lg:text-8xl">
            Elegance in
            <br />
            <span className="italic text-[#f2d8c5]">
              Every Thread
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-white/90 md:text-base">
            Discover timeless sarees, graceful Anarkali dresses and
            contemporary styles made to celebrate you.
          </p>

          <motion.button
            whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
            whileTap={shouldReduceMotion ? {} : { scale: 0.96 }}
            onClick={scrollToProducts}
            className="mt-9 border border-white bg-white px-9 py-4 text-[10px] tracking-[0.25em] text-[#49362e] transition duration-300 hover:bg-transparent hover:text-white"
          >
            EXPLORE THE COLLECTION
          </motion.button>

          <p className="mt-8 font-serif text-sm italic text-white/80">
            Made with love. Worn with confidence.
          </p>
        </motion.div>
      </section>

      {/* BOUTIQUE INTRODUCTION */}
      <motion.section
        initial={shouldReduceMotion ? false : { opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="px-5 py-16 text-center md:px-10 md:py-24"
      >

        <p className="text-[10px] tracking-[0.4em] text-[#ad8170]">
          WELCOME TO LUNA
        </p>

        <h2 className="mt-4 font-serif text-3xl leading-snug md:text-5xl">
          Fashion that feels like
          <span className="italic text-[#ad8170]"> you.</span>
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#806d63] md:text-base">
          From beautiful traditional outfits to modern wardrobe
          essentials, discover pieces that make every moment special.
          Find your style, express your personality and feel beautiful
          in every outfit.
        </p>

        <div className="mx-auto mt-7 h-px w-20 bg-[#c7a58f]" />
      </motion.section>

      {/* EDITORIAL COLLECTIONS */}
      <section className="px-4 pb-16 md:px-8 md:pb-24">

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex items-end justify-between gap-4"
        >

          <div>
            <p className="text-[10px] tracking-[0.35em] text-[#ad8170]">
              FIND YOUR STYLE
            </p>

            <h2 className="mt-3 font-serif text-3xl md:text-4xl">
              Shop by Collection
            </h2>
          </div>

          <button
            onClick={() => selectCollection('All')}
            className="hidden items-center gap-2 border-b border-[#ad8170] pb-1 text-xs tracking-widest sm:flex"
          >
            VIEW ALL <HiOutlineArrowRight />
          </button>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {collections.map((collection, index) => (
            <motion.button
              key={collection.name}
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 35 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: shouldReduceMotion ? 0 : index * 0.12,
              }}
              whileHover={shouldReduceMotion ? {} : { y: -7 }}
              onClick={() => selectCollection(collection.name)}
              className="group relative h-[350px] overflow-hidden text-left sm:h-[420px]"
            >

              <img
                src={collection.image}
                alt={collection.name}
                className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-8">

                <p className="text-[9px] tracking-[0.35em] text-white/80">
                  DISCOVER THE COLLECTION
                </p>

                <h3 className="mt-3 font-serif text-3xl md:text-4xl">
                  {collection.name}
                </h3>

                <p className="mt-2 text-xs text-white/85">
                  {collection.subtitle}
                </p>

                <span className="mt-5 inline-flex items-center gap-3 border-b border-white/80 pb-2 text-[10px] tracking-[0.2em]">
                  SHOP NOW
                  <HiOutlineArrowRight className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </motion.button>
          ))}

        </div>
      </section>

      {/* NEW ARRIVALS / SHOP PRODUCTS */}
      <section
        id="luna-products"
        className="scroll-mt-8 bg-[#f3ece5] px-4 py-16 md:px-8 md:py-24"
      >

        <div className="mx-auto max-w-7xl">

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >

            <p className="text-[10px] tracking-[0.4em] text-[#ad8170]">
              CURATED JUST FOR YOU
            </p>

            <h2 className="mt-3 font-serif text-4xl md:text-5xl">
              New Arrivals
            </h2>

            <p className="mt-4 text-sm text-[#806d63]">
              Beautiful finds for your wardrobe.
            </p>
          </motion.div>

          {/* SEARCH */}
          <div className="mx-auto mt-9 flex max-w-md items-center gap-3 border-b border-[#c7b5a8] px-3 py-3">

            <HiOutlineSearch className="text-xl text-[#ad8170]" />

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search your favourite styles..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-[#a6978d]"
            />
          </div>

          {/* CATEGORY FILTERS */}
          <div className="mt-7 flex flex-wrap justify-center gap-2 md:gap-3">

            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`border px-4 py-2.5 text-[10px] tracking-[0.12em] transition md:px-6 ${
                  selectedCategory === category
                    ? 'border-[#49362e] bg-[#49362e] text-white'
                    : 'border-[#d7c8bc] bg-transparent text-[#49362e] hover:border-[#49362e]'
                }`}
              >
                {category.toUpperCase()}
              </button>
            ))}

          </div>

          {/* LOADING */}
          {loading && (
            <div className="py-20 text-center">

              <p className="font-serif text-2xl">
                Discovering Beautiful Styles...
              </p>

              <p className="mt-3 text-sm text-[#806d63]">
                Please wait while we load our collection.
              </p>
            </div>
          )}

          {/* ERROR */}
          {!loading && error && (
            <div className="py-16 text-center">

              <p className="font-serif text-2xl">
                Unable to Load Products
              </p>

              <p className="mt-3 text-sm text-[#806d63]">
                {error}
              </p>

              <button
                onClick={() => window.location.reload()}
                className="mt-6 border border-[#49362e] px-6 py-3 text-xs tracking-widest"
              >
                TRY AGAIN
              </button>
            </div>
          )}

          {/* PRODUCT GRID */}
          {!loading && !error && (
            <>

              <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">

                {filteredProducts.map((product, index) => {

                  const productId = getProductId(product)
                  const isWishlisted = isInWishlist(productId)

                  const price = Number(product.price) || 0
                  const oldPrice = Number(product.oldPrice) || 0

                  return (
                    <motion.article
                      key={productId}
                      initial={
                        shouldReduceMotion
                          ? false
                          : { opacity: 0, y: 35 }
                      }
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        duration: 0.5,
                        delay: shouldReduceMotion
                          ? 0
                          : (index % 4) * 0.08,
                      }}
                      whileHover={shouldReduceMotion ? {} : { y: -6 }}
                      className="group min-w-0"
                    >

                      {/* PRODUCT IMAGE */}
                      <div className="relative overflow-hidden bg-[#e9dfd5]">

                        <Link
                          to={`/product/${productId}`}
                          className="block"
                        >
                          <ProductImage
                            product={product}
                            alt={product.name}
                            className="h-[230px] w-full object-cover object-center transition duration-700 group-hover:scale-105 sm:h-[320px] lg:h-[370px]"
                          />
                        </Link>

                        {product.badge && (
                          <span className="absolute left-2 top-2 bg-[#fbf8f4] px-2 py-1 text-[8px] tracking-[0.15em] sm:left-3 sm:top-3 sm:px-3 sm:text-[9px]">
                            {product.badge}
                          </span>
                        )}

                        <motion.button
                          whileTap={shouldReduceMotion ? {} : { scale: 0.8 }}
                          onClick={() => toggleWishlist(product)}
                          aria-label={
                            isWishlisted
                              ? 'Remove from wishlist'
                              : 'Add to wishlist'
                          }
                          className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-xl text-[#49362e] shadow-sm transition hover:bg-[#49362e] hover:text-white sm:right-3 sm:top-3"
                        >
                          {isWishlisted ? (
                            <HiHeart className="text-[#ad8170]" />
                          ) : (
                            <HiOutlineHeart />
                          )}
                        </motion.button>

                        {/* QUICK ADD */}
                        <button
                          onClick={() => addToCart(product)}
                          disabled={Number(product.stock) <= 0}
                          className="absolute bottom-0 left-0 right-0 flex translate-y-full items-center justify-center gap-2 bg-[#49362e]/95 py-3 text-[9px] tracking-[0.18em] text-white transition duration-300 group-hover:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50 sm:text-[10px]"
                        >
                          <HiOutlineShoppingBag className="text-base" />
                          QUICK ADD TO BAG
                        </button>

                      </div>

                      {/* PRODUCT DETAILS */}
                      <div className="pt-4">

                        <p className="text-[9px] uppercase tracking-[0.15em] text-[#ad8170] sm:text-[10px] sm:tracking-[0.2em]">
                          {product.category}
                        </p>

                        <Link
                          to={`/product/${productId}`}
                          className="mt-2 block font-serif text-sm leading-5 hover:text-[#ad8170] sm:text-lg sm:leading-6"
                        >
                          {product.name}
                        </Link>

                        {product.rating && (
                          <div className="mt-2 flex items-center gap-1 text-xs">

                            <HiStar className="text-[#c49347]" />

                            <span>{product.rating}</span>

                            <span className="text-[#a6978d]">
                              | Customer favourite
                            </span>
                          </div>
                        )}

                        <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1">

                          <span className="text-sm font-semibold sm:text-base">
                            ₹{price.toLocaleString('en-IN')}
                          </span>

                          {oldPrice > price && (
                            <>
                              <span className="text-xs text-[#a6978d] line-through">
                                ₹{oldPrice.toLocaleString('en-IN')}
                              </span>

                              <span className="text-[9px] text-[#71825e]">
                                {Math.round(
                                  ((oldPrice - price) / oldPrice) * 100
                                )}
                                % OFF
                              </span>
                            </>
                          )}

                        </div>

                        {/* MOBILE BUTTONS */}
                        <div className="mt-4 grid grid-cols-2 gap-2">

                          <button
                            onClick={() => addToCart(product)}
                            disabled={Number(product.stock) <= 0}
                            className="border border-[#49362e] px-2 py-3 text-[9px] tracking-wider transition hover:bg-[#49362e] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 sm:text-[10px]"
                          >
                            ADD TO CART
                          </button>

                          <Link
                            to={`/product/${productId}`}
                            className="flex items-center justify-center bg-[#49362e] px-2 py-3 text-[9px] tracking-wider text-white transition hover:bg-[#ad8170] sm:text-[10px]"
                          >
                            VIEW DETAILS
                          </Link>

                        </div>
                      </div>

                    </motion.article>
                  )
                })}

              </div>

              {/* NO PRODUCTS */}
              {filteredProducts.length === 0 && (
                <div className="py-16 text-center">

                  <p className="font-serif text-2xl">
                    No products found
                  </p>

                  <p className="mt-3 text-sm text-[#806d63]">
                    Try another product name or category.
                  </p>

                  <button
                    onClick={() => {
                      setSearch('')
                      setSelectedCategory('All')
                    }}
                    className="mt-5 border border-[#49362e] px-6 py-3 text-xs tracking-widest"
                  >
                    CLEAR FILTERS
                  </button>

                </div>
              )}

            </>
          )}

        </div>
      </section>

      {/* BEST SELLERS */}
      {!loading && !error && bestSellers.length > 0 && (
        <section className="px-4 py-16 md:px-8 md:py-24">

          <div className="mx-auto max-w-7xl">

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-9 flex items-end justify-between gap-4"
            >

              <div>
                <p className="text-[10px] tracking-[0.4em] text-[#ad8170]">
                  LOVED BY OUR CUSTOMERS
                </p>

                <h2 className="mt-3 font-serif text-3xl md:text-5xl">
                  The Best Sellers
                </h2>
              </div>

              <button
                onClick={scrollToProducts}
                className="hidden items-center gap-2 border-b border-[#ad8170] pb-2 text-[10px] tracking-widest sm:flex"
              >
                SHOP ALL
                <HiOutlineArrowRight />
              </button>

            </motion.div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">

              {bestSellers.map((product, index) => (
                <motion.article
                  key={getProductId(product)}
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: 35 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.6,
                    delay: shouldReduceMotion ? 0 : index * 0.12,
                  }}
                  whileHover={shouldReduceMotion ? {} : { y: -7 }}
                  className="group relative overflow-hidden bg-[#e9dfd5]"
                >

                  <Link
                    to={`/product/${getProductId(product)}`}
                    className="block"
                  >
                    <ProductImage
                      product={product}
                      alt={product.name}
                      className="h-[300px] w-full object-cover transition duration-700 group-hover:scale-105 sm:h-[400px]"
                    />
                  </Link>

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

                  <div className="absolute bottom-0 left-0 right-0 p-5 text-white sm:p-7">

                    <p className="text-[9px] tracking-[0.3em] text-white/80">
                      CUSTOMER FAVOURITE 0{index + 1}
                    </p>

                    <Link to={`/product/${getProductId(product)}`}>
                      <h3 className="mt-2 font-serif text-2xl sm:text-3xl">
                        {product.name}
                      </h3>
                    </Link>

                    <div className="mt-4 flex items-center justify-between gap-3">

                      <p className="text-sm">
                        ₹{Number(product.price || 0).toLocaleString('en-IN')}
                      </p>

                      <button
                        onClick={() => addToCart(product)}
                        disabled={Number(product.stock) <= 0}
                        className="border border-white/80 px-4 py-3 text-[9px] tracking-widest transition hover:bg-white hover:text-[#49362e] disabled:opacity-40"
                      >
                        ADD TO BAG
                      </button>

                    </div>
                  </div>

                </motion.article>
              ))}

            </div>
          </div>
        </section>
      )}

      {/* CUSTOM DRESS FEATURE */}
      <motion.section
        initial={shouldReduceMotion ? false : { opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.8 }}
        className="relative isolate mx-4 mb-14 overflow-hidden md:mx-8"
      >

        <img
          src="https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=1800&auto=format&fit=crop"
          alt="Fashion inspiration"
          className="absolute inset-0 -z-20 h-full w-full scale-110 object-cover object-center blur-[10px] md:blur-[14px]"
        />

        <div className="absolute inset-0 -z-10 bg-[#49362e]/65 backdrop-blur-md" />

        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#ead5c3]/35 via-transparent to-[#49362e]/60" />

        <div className="absolute inset-4 border border-white/30 md:inset-7" />

        <div className="relative flex min-h-[400px] flex-col items-center justify-center px-7 py-16 text-center text-white md:min-h-[500px] md:py-24">

          <p className="text-[10px] tracking-[0.5em] text-[#f0d2bd] md:text-xs">
            YOUR DREAM · YOUR DESIGN
          </p>

          <div className="my-5 h-px w-16 bg-[#ead5c3]" />

          <h2 className="max-w-3xl font-serif text-4xl leading-tight md:text-6xl lg:text-7xl">
            Made for You,
            <br />
            <span className="italic text-[#f0d2bd]">
              Made to Remember.
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-7 text-white/90 md:text-base">
            Imagine the perfect dress. Choose your style, share your
            vision and create a beautiful outfit that feels uniquely
            yours.
          </p>

          <motion.div
            whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
            whileTap={shouldReduceMotion ? {} : { scale: 0.96 }}
          >
            <Link
              to="/customize-dress"
              className="group mt-9 inline-flex items-center gap-4 border border-white/80 bg-white/10 px-8 py-4 text-[10px] tracking-[0.25em] backdrop-blur-sm transition duration-300 hover:bg-[#fbf5ee] hover:text-[#49362e] md:px-10 md:py-5"
            >
              DESIGN YOUR DRESS

              <HiOutlineArrowRight className="text-base transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>

          <p className="mt-6 font-serif text-sm italic text-white/70">
            Every detail tells your story.
          </p>

        </div>
      </motion.section>

    </main>
  )
}

export default Shop
