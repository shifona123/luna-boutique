
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import {
  HiOutlineArrowLeft,
  HiOutlineArrowRight,
  HiOutlineMinus,
  HiOutlinePlus,
  HiOutlineTrash,
  HiOutlineClipboardDocumentList,
} from 'react-icons/hi2'

import { useCart } from '../context/CartContext.jsx'

const Cart = () => {
  const navigate = useNavigate()

  const {
    cart,
    updateQuantity,
    removeFromCart,
    clearCart,
    isCartLoading,
  } = useCart()

  const [notice, setNotice] = useState('')
  const [actionLoading, setActionLoading] = useState('')

  // Get product ID
  const getProductId = (item) => item._id || item.id

  // Format price
  const formatPrice = (price) =>
    `₹${Number(price || 0).toLocaleString('en-IN')}`

  // Update quantity
  const handleQuantityChange = async (productId, change, currentQuantity) => {
    const newQuantity = currentQuantity + change

    if (newQuantity < 1) return

    try {
      setActionLoading(productId)
      setNotice('')

      await updateQuantity(productId, newQuantity)
    } catch (error) {
      setNotice(error.message || 'Unable to update quantity.')
    } finally {
      setActionLoading('')
    }
  }

  // Remove product
  const handleRemove = async (productId) => {
    try {
      setActionLoading(productId)
      setNotice('')

      await removeFromCart(productId)

      setNotice('Product removed from your shopping bag.')
    } catch (error) {
      setNotice(error.message || 'Unable to remove product.')
    } finally {
      setActionLoading('')
    }
  }

  // Clear complete cart
  const handleClearCart = async () => {
    try {
      setActionLoading('clear')
      setNotice('')

      await clearCart()

      setNotice('Your shopping bag has been cleared.')
    } catch (error) {
      setNotice(error.message || 'Unable to clear your cart.')
    } finally {
      setActionLoading('')
    }
  }

  // Calculate subtotal
  const subtotal = cart.reduce(
    (total, item) =>
      total + Number(item.price || 0) * (item.quantity || 1),
    0
  )

  const shipping = subtotal === 0 || subtotal >= 1999 ? 0 : 99
  const total = subtotal + shipping

  // Checkout
  const goToCheckout = () => {
    sessionStorage.setItem('lunaCheckoutMode', 'cart')
    sessionStorage.removeItem('lunaBuyNow')
    navigate('/checkout')
  }

  // Loading state
  if (isCartLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#fbf9f6]">
        <p className="font-serif text-xl text-[#49382e]">
          Loading your shopping bag...
        </p>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#fbf9f6] px-5 py-12 text-[#49382e] sm:px-8 md:py-16">
      <div className="mx-auto max-w-7xl">

        {/* PAGE HEADING */}
        <div className="mb-10 border-b border-[#e8dfd6] pb-8">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#a18a75]">
            LUNA BOUTIQUE
          </p>

          <h1 className="mt-3 font-serif text-4xl sm:text-5xl">
            Your Shopping Bag
          </h1>

          <p className="mt-3 text-sm text-[#8b7b70]">
            Thoughtfully selected pieces, waiting for you.
          </p>
        </div>

        {/* NOTICE */}
        {notice && (
          <p className="mb-6 text-sm text-[#8b5e46]" role="status">
            {notice}
          </p>
        )}

        {cart.length === 0 ? (
          /* EMPTY CART */
          <div className="py-16 text-center sm:py-24">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#e8dfd6]">
              <span className="font-serif text-3xl italic">L</span>
            </div>

            <h2 className="mt-7 font-serif text-3xl">
              Your bag is waiting
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#8b7b70]">
              You haven't added anything yet. Explore our collection
              and find something that feels like you.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-3 bg-[#49382e] px-7 py-4 text-xs uppercase tracking-[0.16em] text-white transition hover:bg-[#705744]"
              >
                Explore Collection
                <HiOutlineArrowRight size={16} />
              </Link>

              <Link
                to="/order-history"
                className="inline-flex items-center gap-2 border border-[#e8dfd6] bg-white px-7 py-4 text-xs uppercase tracking-[0.12em] transition hover:border-[#49382e]"
              >
                <HiOutlineClipboardDocumentList size={16} />
                Order History
              </Link>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-10">

            {/* CART ITEMS */}
            <section>
              <div className="mb-5 flex items-center justify-between">
                <h2 className="font-serif text-2xl">
                  Your Selection
                </h2>

                <span className="text-xs text-[#8b7b70]">
                  {cart.reduce(
                    (count, item) => count + (item.quantity || 1),
                    0
                  )}{' '}
                  item(s)
                </span>
              </div>

              <div className="border-t border-[#e8dfd6]">
                {cart.map((item) => {
                  const productId = getProductId(item)
                  const quantity = item.quantity || 1

                  return (
                    <article
                      key={productId}
                      className="grid grid-cols-[100px_minmax(0,1fr)] gap-4 border-b border-[#e8dfd6] py-6 sm:grid-cols-[145px_minmax(0,1fr)] sm:gap-6"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-36 w-full bg-[#f0e9e1] object-cover sm:h-44"
                      />

                      <div className="flex min-w-0 flex-col justify-between">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.15em] text-[#a18a75]">
                            {item.category || 'LUNA COLLECTION'}
                          </p>

                          <h3 className="mt-2 font-serif text-xl sm:text-2xl">
                            {item.name}
                          </h3>

                          <p className="mt-2 text-sm font-medium">
                            {formatPrice(item.price)}
                          </p>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                          {/* QUANTITY */}
                          <div className="flex items-center border border-[#e5dbd1]">
                            <button
                              type="button"
                              disabled={actionLoading === productId || quantity <= 1}
                              onClick={() =>
                                handleQuantityChange(productId, -1, quantity)
                              }
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="p-2.5 transition hover:bg-[#f0e9e1] disabled:opacity-40"
                            >
                              <HiOutlineMinus size={14} />
                            </button>

                            <span className="min-w-8 text-center text-sm">
                              {quantity}
                            </span>

                            <button
                              type="button"
                              disabled={actionLoading === productId}
                              onClick={() =>
                                handleQuantityChange(productId, 1, quantity)
                              }
                              aria-label={`Increase quantity of ${item.name}`}
                              className="p-2.5 transition hover:bg-[#f0e9e1] disabled:opacity-40"
                            >
                              <HiOutlinePlus size={14} />
                            </button>
                          </div>

                          {/* REMOVE */}
                          <button
                            type="button"
                            disabled={actionLoading === productId}
                            onClick={() => handleRemove(productId)}
                            className="flex items-center gap-2 text-xs text-[#8b7b70] transition hover:text-red-700 disabled:opacity-40"
                          >
                            <HiOutlineTrash size={15} />
                            Remove
                          </button>
                        </div>

                        {/* ITEM TOTAL */}
                        <p className="mt-3 text-sm text-[#79685b]">
                          Item total:{' '}
                          <span className="font-medium text-[#49382e]">
                            {formatPrice(
                              Number(item.price || 0) * quantity
                            )}
                          </span>
                        </p>
                      </div>
                    </article>
                  )
                })}
              </div>

              {/* SHOPPING LINKS */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-[#98785f] transition hover:text-[#49382e]"
                >
                  <HiOutlineArrowLeft size={15} />
                  Continue Shopping
                </Link>

                <button
                  type="button"
                  disabled={actionLoading === 'clear'}
                  onClick={handleClearCart}
                  className="text-xs uppercase tracking-[0.12em] text-red-700 transition hover:text-red-900 disabled:opacity-40"
                >
                  Clear Shopping Bag
                </button>
              </div>
            </section>

            {/* ORDER SUMMARY */}
            <aside className="w-full border border-[#e8dfd6] bg-white p-6 sm:p-8">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#a18a75]">
                A little summary
              </p>

              <h2 className="mt-3 font-serif text-3xl">
                Order Summary
              </h2>

              <div className="mt-8 space-y-5 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-[#8b7b70]">Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-[#8b7b70]">Shipping</span>
                  <span>
                    {shipping === 0 ? 'Complimentary' : formatPrice(shipping)}
                  </span>
                </div>

                <p className="border-t border-[#e8dfd6] pt-4 text-xs leading-6 text-[#8b7b70]">
                  Complimentary shipping on orders above ₹1,999.
                  {shipping > 0 &&
                    ` Add ${formatPrice(1999 - subtotal)} more to qualify.`}
                </p>

                <div className="flex justify-between border-t border-[#e8dfd6] pt-5 text-base font-medium">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={goToCheckout}
                className="mt-8 flex w-full items-center justify-center gap-3 bg-[#49382e] px-5 py-4 text-xs uppercase tracking-[0.15em] text-white transition hover:bg-[#705744]"
              >
                Proceed to Checkout
                <HiOutlineArrowRight size={16} />
              </button>

              <p className="mt-5 text-center text-xs leading-6 text-[#9a8b7f]">
                Shipping and order details can be confirmed at checkout.
              </p>
            </aside>
          </div>
        )}
      </div>
    </main>
  )
}

export default Cart
