
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  HiOutlineArrowLeft,
  HiOutlineArrowRight,
  HiOutlineCheckCircle,
  HiOutlineLockClosed,
} from 'react-icons/hi2'

const Checkout = () => {
  const [items] = useState(() => {
    try {
      const buyNow = sessionStorage.getItem('lunaBuyNow')
      const mode = sessionStorage.getItem('lunaCheckoutMode')

      if (mode === 'buyNow' && buyNow) {
        const product = JSON.parse(buyNow)
        return [{ ...product, quantity: product.quantity || 1 }]
      }

      return JSON.parse(localStorage.getItem('lunaCart') || '[]')
    } catch {
      return []
    }
  })

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    paymentMethod: 'cod',
    notes: '',
  })

  const [orderPlaced, setOrderPlaced] = useState(false)
  const [orderNumber, setOrderNumber] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const formatPrice = (price) =>
    `₹${Number(price || 0).toLocaleString('en-IN')}`

  const subtotal = items.reduce(
    (total, item) =>
      total + Number(item.price || 0) * (item.quantity || 1),
    0
  )

  const shipping = subtotal === 0 || subtotal >= 1999 ? 0 : 99
  const total = subtotal + shipping

  const handleChange = (event) => {
    const { name, value } = event.target

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  // PLACE ORDER IN MONGODB
  const handleSubmit = async (event) => {
    event.preventDefault()

    if (items.length === 0 || loading) return

    setLoading(true)
    setError('')

    // Remove numeric product IDs before sending to backend
    const order = {
      customer: {
        fullName: form.fullName,
        email: form.email,
        phone: form.phone,
        address: form.address,
        city: form.city,
        state: form.state,
        pincode: form.pincode,
        notes: form.notes,
      },

      items: items.map((item) => ({
        name: item.name,
        price: Number(item.price),
        image: item.image || '',
        category: item.category || '',
        quantity: Number(item.quantity) || 1,
      })),

      subtotal,
      shipping,
      total,
      paymentMethod: form.paymentMethod,
    }

    try {
      const response = await fetch('https://luna-boutique.onrender.com/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(order),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to place your order.')
      }

      setOrderNumber(data.order.orderNumber)

      // Clear cart only after successful order
      if (sessionStorage.getItem('lunaCheckoutMode') !== 'buyNow') {
        localStorage.removeItem('lunaCart')
      }

      sessionStorage.removeItem('lunaBuyNow')
      sessionStorage.removeItem('lunaCheckoutMode')

      setOrderPlaced(true)
    } catch (error) {
      setError(error.message || 'Unable to save your order. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // ORDER SUCCESS PAGE
  if (orderPlaced) {
    return (
      <main className="min-h-screen bg-[#fbf9f6] px-5 py-16 text-[#49382e]">
        <div className="mx-auto max-w-2xl border border-[#e8dfd6] bg-white px-6 py-12 text-center sm:px-12 sm:py-16">
          <HiOutlineCheckCircle
            size={58}
            className="mx-auto text-[#98785f]"
          />

          <p className="mt-6 text-[10px] uppercase tracking-[0.3em] text-[#a18a75]">
            LUNA BOUTIQUE
          </p>

          <h1 className="mt-4 font-serif text-4xl sm:text-5xl">
            Thank You!
          </h1>

          <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#8b7b70]">
            Your order has been successfully placed and saved in our database.
          </p>

          <div className="mt-8 border border-[#e8dfd6] bg-[#fbf9f6] p-5">
            <p className="text-xs text-[#8b7b70]">Your order number</p>
            <p className="mt-2 font-serif text-2xl">{orderNumber}</p>
            <p className="mt-4 text-lg font-medium">
              {formatPrice(total)}
            </p>
          </div>

          <Link
            to="/shop"
            className="mt-8 inline-flex items-center gap-3 bg-[#49382e] px-7 py-4 text-xs uppercase tracking-[0.15em] text-white transition hover:bg-[#705744]"
          >
            Continue Shopping
            <HiOutlineArrowRight size={16} />
          </Link>
        </div>
      </main>
    )
  }

  // EMPTY CART
  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-[#fbf9f6] px-5 py-20 text-center text-[#49382e]">
        <p className="text-[10px] uppercase tracking-[0.3em] text-[#a18a75]">
          LUNA BOUTIQUE
        </p>

        <h1 className="mt-4 font-serif text-4xl">
          Your checkout is waiting
        </h1>

        <p className="mt-4 text-sm text-[#8b7b70]">
          Add a beautiful piece to your bag before checking out.
        </p>

        <Link
          to="/shop"
          className="mt-8 inline-flex items-center gap-3 bg-[#49382e] px-7 py-4 text-xs uppercase tracking-[0.15em] text-white"
        >
          Explore Collection
          <HiOutlineArrowRight size={16} />
        </Link>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#fbf9f6] px-5 py-12 text-[#49382e] sm:px-8 md:py-16">
      <div className="mx-auto max-w-4xl">

        {/* PAGE HEADING */}
        <div className="mb-10 border-b border-[#e8dfd6] pb-8">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#a18a75]">
            LUNA BOUTIQUE
          </p>

          <h1 className="mt-3 font-serif text-4xl sm:text-5xl">
            Checkout
          </h1>

          <p className="mt-3 text-sm text-[#8b7b70]">
            A few details, and your favourite pieces will be ready.
          </p>

          <div className="mt-6 flex items-center gap-2 text-xs text-[#8b7b70]">
            <HiOutlineLockClosed size={15} />
            Secure-looking demo checkout
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-10">

          {/* CUSTOMER DETAILS */}
          <section className="border border-[#e8dfd6] bg-white p-6 sm:p-9">
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#a18a75]">
              Step 01
            </p>

            <h2 className="mt-3 font-serif text-3xl">
              Contact Information
            </h2>

            <p className="mt-2 text-sm text-[#8b7b70]">
              How can we contact you about your order?
            </p>

            <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-2 block text-xs">Full Name *</label>
                <input
                  required
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  autoComplete="name"
                  placeholder="Enter your full name"
                  className="w-full border border-[#e5dbd1] bg-[#fdfcfb] px-4 py-3.5 text-sm outline-none transition focus:border-[#98785f]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs">Email Address *</label>
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="w-full border border-[#e5dbd1] bg-[#fdfcfb] px-4 py-3.5 text-sm outline-none focus:border-[#98785f]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs">Phone Number *</label>
                <input
                  required
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  placeholder="10-digit mobile number"
                  className="w-full border border-[#e5dbd1] bg-[#fdfcfb] px-4 py-3.5 text-sm outline-none focus:border-[#98785f]"
                />
              </div>
            </div>
          </section>

          {/* DELIVERY ADDRESS */}
          <section className="border border-[#e8dfd6] bg-white p-6 sm:p-9">
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#a18a75]">
              Step 02
            </p>

            <h2 className="mt-3 font-serif text-3xl">
              Delivery Address
            </h2>

            <p className="mt-2 text-sm text-[#8b7b70]">
              Where would you like us to deliver your order?
            </p>

            <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-2 block text-xs">
                  House / Street Address *
                </label>
                <textarea
                  required
                  rows={3}
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  autoComplete="street-address"
                  placeholder="House number, street, area and landmark"
                  className="w-full resize-y border border-[#e5dbd1] bg-[#fdfcfb] px-4 py-3.5 text-sm outline-none focus:border-[#98785f]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs">City *</label>
                <input
                  required
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  autoComplete="address-level2"
                  placeholder="Your city"
                  className="w-full border border-[#e5dbd1] bg-[#fdfcfb] px-4 py-3.5 text-sm outline-none focus:border-[#98785f]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs">State *</label>
                <input
                  required
                  name="state"
                  value={form.state}
                  onChange={handleChange}
                  autoComplete="address-level1"
                  placeholder="Your state"
                  className="w-full border border-[#e5dbd1] bg-[#fdfcfb] px-4 py-3.5 text-sm outline-none focus:border-[#98785f]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs">PIN Code *</label>
                <input
                  required
                  name="pincode"
                  value={form.pincode}
                  onChange={handleChange}
                  autoComplete="postal-code"
                  inputMode="numeric"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  placeholder="6-digit PIN code"
                  className="w-full border border-[#e5dbd1] bg-[#fdfcfb] px-4 py-3.5 text-sm outline-none focus:border-[#98785f]"
                />
              </div>
            </div>
          </section>

          {/* PAYMENT METHOD */}
          <section className="border border-[#e8dfd6] bg-white p-6 sm:p-9">
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#a18a75]">
              Step 03
            </p>

            <h2 className="mt-3 font-serif text-3xl">
              Payment Method
            </h2>

            <div className="mt-7 space-y-4">
              <label className="flex cursor-pointer items-start gap-4 border border-[#e5dbd1] p-5 transition has-[:checked]:border-[#98785f] has-[:checked]:bg-[#fbf9f6]">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cod"
                  checked={form.paymentMethod === 'cod'}
                  onChange={handleChange}
                  className="mt-1 accent-[#49382e]"
                />

                <span>
                  <span className="block text-sm font-medium">
                    Cash on Delivery
                  </span>
                  <span className="mt-1 block text-xs leading-6 text-[#8b7b70]">
                    Pay when your order arrives. This is a demo selection.
                  </span>
                </span>
              </label>

              <label className="flex cursor-pointer items-start gap-4 border border-[#e5dbd1] p-5 transition has-[:checked]:border-[#98785f] has-[:checked]:bg-[#fbf9f6]">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="online"
                  checked={form.paymentMethod === 'online'}
                  onChange={handleChange}
                  className="mt-1 accent-[#49382e]"
                />

                <span>
                  <span className="block text-sm font-medium">
                    UPI / Online Payment
                  </span>
                  <span className="mt-1 block text-xs leading-6 text-[#8b7b70]">
                    Payment gateway integration is not configured yet.
                  </span>
                </span>
              </label>
            </div>

            <div className="mt-7">
              <label className="mb-2 block text-xs">
                Order Notes (Optional)
              </label>
              <textarea
                rows={3}
                name="notes"
                value={form.notes}
                onChange={handleChange}
                placeholder="Any delivery instructions or special requests?"
                className="w-full resize-y border border-[#e5dbd1] bg-[#fdfcfb] px-4 py-3.5 text-sm outline-none focus:border-[#98785f]"
              />
            </div>
          </section>

          {/* ORDER SUMMARY */}
          <section className="w-full border border-[#e8dfd6] bg-white p-6 sm:p-9">
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#a18a75]">
              Your Selection
            </p>

            <h2 className="mt-3 font-serif text-3xl">
              Order Summary
            </h2>

            <div className="mt-7 divide-y divide-[#e8dfd6] border-y border-[#e8dfd6]">
              {items.map((item, index) => (
                <div
                  key={`${item.id || item._id || item.name}-${index}`}
                  className="flex items-center gap-4 py-5"
                >
                  <img
                    src={item.image}
                    alt={item.name || 'LUNA Boutique dress'}
                    className="h-24 w-20 shrink-0 bg-[#f0e9e1] object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <h3 className="font-serif text-lg">{item.name}</h3>
                    <p className="mt-1 text-xs text-[#8b7b70]">
                      Quantity: {item.quantity || 1}
                    </p>
                  </div>

                  <p className="shrink-0 text-sm font-medium">
                    {formatPrice(
                      Number(item.price || 0) * (item.quantity || 1)
                    )}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-4 text-sm">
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

              <div className="flex items-center justify-between border-t border-[#e8dfd6] pt-5 text-lg font-medium">
                <span>Total</span>
                <span className="font-serif text-2xl">
                  {formatPrice(total)}
                </span>
              </div>
            </div>

            {error && (
              <p className="mt-5 text-sm text-red-700" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-8 flex w-full items-center justify-center gap-3 bg-[#49382e] px-6 py-4 text-xs uppercase tracking-[0.18em] text-white transition hover:bg-[#705744] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Placing Order...' : 'Place Order'}
              {!loading && <HiOutlineArrowRight size={16} />}
            </button>

            <p className="mt-5 text-center text-xs leading-6 text-[#9a8b7f]">
              No real payment is processed. Online payment gateway integration
              is not configured yet.
            </p>
          </section>
        </form>

        <Link
          to="/cart"
          className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-[#98785f] transition hover:text-[#49382e]"
        >
          <HiOutlineArrowLeft size={15} />
          Return to Shopping Bag
        </Link>
      </div>
    </main>
  )
}

export default Checkout
