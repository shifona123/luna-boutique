
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  HiOutlineHeart,
  HiOutlineShoppingBag,
  HiOutlineTrash,
  HiOutlineArrowLeft,
  HiOutlineArrowRight,
} from 'react-icons/hi2'

const Wishlist = () => {
  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('lunaWishlist') || '[]')
    } catch {
      return []
    }
  })

  const removeFromWishlist = (productId) => {
    const updatedWishlist = wishlist.filter(
      (item) => item.id !== productId
    )

    setWishlist(updatedWishlist)
    localStorage.setItem('lunaWishlist', JSON.stringify(updatedWishlist))
  }

  const addToCart = (product) => {
    try {
      const cart = JSON.parse(localStorage.getItem('lunaCart') || '[]')
      const existingProduct = cart.find((item) => item.id === product.id)

      let updatedCart

      if (existingProduct) {
        updatedCart = cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        )
      } else {
        updatedCart = [...cart, { ...product, quantity: 1 }]
      }

      localStorage.setItem('lunaCart', JSON.stringify(updatedCart))
      removeFromWishlist(product.id)
      alert('Dress added to your shopping bag!')
    } catch {
      alert('Unable to add this dress to your bag. Please try again.')
    }
  }

  return (
    <main className="min-h-screen bg-[#faf8f5] text-[#40352e]">
      {/* PAGE HEADER */}
      <section className="border-b border-[#e8dfd6] bg-[#f3eee8] px-5 py-14 text-center sm:py-20">
        <p className="mb-4 text-[10px] uppercase tracking-[0.4em] text-[#98785f]">
          Your Personal Collection
        </p>

        <h1 className="font-serif text-4xl font-normal sm:text-6xl">
          My Wishlist
        </h1>

        <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#82766c]">
          The pieces you love, all in one place.
          Keep your favourites close until you are ready.
        </p>

        <div className="mx-auto mt-6 h-px w-16 bg-[#98785f]" />
      </section>

      {/* WISHLIST CONTENT */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#e8dfd6] pb-5">
          <div>
            <h2 className="font-serif text-2xl">Saved Pieces</h2>
            <p className="mt-2 text-xs tracking-wide text-[#897d72]">
              {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved
            </p>
          </div>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] transition hover:text-[#98785f]"
          >
            Continue Shopping
            <HiOutlineArrowRight size={16} />
          </Link>
        </div>

        {wishlist.length === 0 ? (
          /* EMPTY WISHLIST */
          <div className="flex min-h-[360px] flex-col items-center justify-center px-5 py-16 text-center">
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-[#e5d8cc] bg-[#f3eee8]">
              <HiOutlineHeart
                size={34}
                strokeWidth={1}
                className="text-[#98785f]"
              />
            </div>

            <h2 className="font-serif text-3xl">
              Nothing saved just yet
            </h2>

            <p className="mt-4 max-w-sm text-sm leading-7 text-[#897d72]">
              Discover something beautiful and tap the heart
              to add your favourite dresses to this collection.
            </p>

            <Link
              to="/shop"
              className="mt-8 inline-flex items-center gap-3 bg-[#49382e] px-8 py-4 text-xs uppercase tracking-[0.2em] text-white transition hover:bg-[#745b49]"
            >
              <HiOutlineShoppingBag size={17} />
              Explore Collection
            </Link>
          </div>
        ) : (
          /* WISHLIST PRODUCTS */
          <div className="grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {wishlist.map((product) => (
              <article
                key={product.id}
                className="group min-w-0"
              >
                <div className="relative overflow-hidden bg-[#f0eae3]">
                  <img
                    src={product.image}
                    alt={product.name || product.title || 'LUNA Boutique dress'}
                    className="h-[360px] w-full object-cover transition duration-700 group-hover:scale-105 sm:h-[400px]"
                    onError={(event) => {
                      event.currentTarget.style.visibility = 'hidden'
                    }}
                  />

                  <button
                    type="button"
                    onClick={() => removeFromWishlist(product.id)}
                    aria-label="Remove from wishlist"
                    className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#49382e] shadow-sm transition hover:bg-[#49382e] hover:text-white"
                  >
                    <HiOutlineTrash size={18} />
                  </button>

                  <div className="absolute bottom-0 left-0 right-0 translate-y-full bg-white/95 p-3 transition duration-300 group-hover:translate-y-0">
                    <button
                      type="button"
                      onClick={() => addToCart(product)}
                      className="flex w-full items-center justify-center gap-2 bg-[#49382e] px-4 py-3 text-xs uppercase tracking-[0.15em] text-white transition hover:bg-[#745b49]"
                    >
                      <HiOutlineShoppingBag size={17} />
                      Add to Bag
                    </button>
                  </div>
                </div>

                <div className="pt-5">
                  <p className="mb-2 text-[9px] uppercase tracking-[0.25em] text-[#98785f]">
                    LUNA COLLECTION
                  </p>

                  <h3 className="font-serif text-xl">
                    {product.name || product.title || 'Beautiful Dress'}
                  </h3>

                  <p className="mt-2 text-sm font-medium">
                    ₹{Number(product.price || 0).toLocaleString('en-IN')}
                  </p>

                  <div className="mt-5 flex gap-3">
                    <button
                      type="button"
                      onClick={() => addToCart(product)}
                      className="flex-1 border border-[#49382e] px-3 py-3 text-[10px] uppercase tracking-[0.12em] transition hover:bg-[#49382e] hover:text-white"
                    >
                      Add to Cart
                    </button>

                    <button
                      type="button"
                      onClick={() => removeFromWishlist(product.id)}
                      className="px-3 py-3 text-xs text-[#897d72] underline underline-offset-4 transition hover:text-[#49382e]"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* BOTTOM NAVIGATION */}
        <div className="mt-14 flex flex-wrap justify-between gap-4 border-t border-[#e8dfd6] pt-7">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-[#75685e] transition hover:text-[#49382e]"
          >
            <HiOutlineArrowLeft size={16} />
            Back to Shop
          </Link>

          <Link
            to="/cart"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-[#75685e] transition hover:text-[#49382e]"
          >
            View Shopping Bag
            <HiOutlineArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  )
}

export default Wishlist
