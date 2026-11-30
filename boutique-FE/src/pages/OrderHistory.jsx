
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  HiOutlineArrowLeft,
  HiOutlineArrowRight,
  HiOutlineClipboardDocumentList,
  HiOutlineShoppingBag,
  HiOutlineCalendarDays,
  HiOutlineMapPin,
  HiOutlineCreditCard,
  HiOutlineChevronDown,
  HiOutlineChevronUp,
} from 'react-icons/hi2'

const OrderHistory = () => {
  const [orders] = useState(() => {
    try {
      const savedOrders = JSON.parse(
        localStorage.getItem('lunaOrders') || '[]'
      )

      return savedOrders.reverse()
    } catch {
      return []
    }
  })

  const [expandedOrders, setExpandedOrders] = useState({})

  const formatPrice = (price) =>
    `₹${Number(price || 0).toLocaleString('en-IN')}`

  const formatDate = (date) => {
    if (!date) return 'Date unavailable'

    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) {
      return 'Date unavailable'
    }

    return parsedDate.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const toggleOrder = (orderNumber) => {
    setExpandedOrders((previous) => ({
      ...previous,
      [orderNumber]: !previous[orderNumber],
    }))
  }

  return (
    <main className="min-h-screen bg-[#fbf9f6] px-5 py-12 text-[#49382e] sm:px-8 md:py-16">
      <div className="mx-auto max-w-5xl">

        {/* HEADER */}
        <header className="mb-10 border-b border-[#e8dfd6] pb-8">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#a18a75]">
            LUNA BOUTIQUE
          </p>

          <h1 className="mt-3 font-serif text-4xl sm:text-5xl">
            Order History
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-7 text-[#8b7b70]">
            Every beautiful piece you've chosen, all in one place.
            View your previous orders and delivery details here.
          </p>

          {orders.length > 0 && (
            <div className="mt-6 inline-flex items-center gap-3 border border-[#e8dfd6] bg-white px-5 py-3">
              <HiOutlineClipboardDocumentList size={20} />

              <span className="text-sm">
                {orders.length} {orders.length === 1 ? 'Order' : 'Orders'}
              </span>
            </div>
          )}
        </header>

        {/* EMPTY STATE */}
        {orders.length === 0 ? (
          <section className="border border-[#e8dfd6] bg-white px-6 py-16 text-center sm:py-24">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#e8dfd6]">
              <HiOutlineShoppingBag size={32} />
            </div>

            <h2 className="mt-7 font-serif text-3xl sm:text-4xl">
              No orders just yet
            </h2>

            <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#8b7b70]">
              Your order history is waiting to begin. Explore our
              collection and find a piece that feels like you.
            </p>

            <Link
              to="/shop"
              className="mt-8 inline-flex items-center gap-3 bg-[#49382e] px-7 py-4 text-xs uppercase tracking-[0.15em] text-white transition hover:bg-[#705744]"
            >
              Explore Collection
              <HiOutlineArrowRight size={16} />
            </Link>
          </section>
        ) : (
          /* ORDER LIST */
          <section className="space-y-7">
            {orders.map((order, index) => {
              const orderKey =
                order.orderNumber || `order-${index}`

              const isExpanded = expandedOrders[orderKey] ?? true

              return (
                <article
                  key={orderKey}
                  className="overflow-hidden border border-[#e8dfd6] bg-white"
                >
                  {/* ORDER HEADER */}
                  <div className="flex flex-col justify-between gap-5 bg-[#f4eee7] p-5 sm:flex-row sm:items-center sm:px-7 sm:py-6">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.22em] text-[#98785f]">
                        Order Number
                      </p>

                      <h2 className="mt-2 font-serif text-2xl">
                        {order.orderNumber || 'LUNA Order'}
                      </h2>

                      <p className="mt-3 flex items-center gap-2 text-xs text-[#8b7b70]">
                        <HiOutlineCalendarDays size={15} />
                        {formatDate(order.orderDate)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-5 sm:justify-end">
                      <div className="sm:text-right">
                        <p className="text-xs text-[#8b7b70]">
                          Order Total
                        </p>

                        <p className="mt-1 font-serif text-2xl">
                          {formatPrice(order.total)}
                        </p>

                        <span className="mt-2 inline-block border border-[#d9c8b8] px-3 py-1 text-[9px] uppercase tracking-[0.15em] text-[#79604c]">
                          Demo Order
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleOrder(orderKey)}
                        aria-label={
                          isExpanded ? 'Collapse order' : 'Expand order'
                        }
                        className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#dfd2c5] transition hover:bg-white"
                      >
                        {isExpanded ? (
                          <HiOutlineChevronUp size={18} />
                        ) : (
                          <HiOutlineChevronDown size={18} />
                        )}
                      </button>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="p-5 sm:p-7">

                      {/* PRODUCTS */}
                      <h3 className="font-serif text-2xl">
                        Your Selection
                      </h3>

                      <div className="mt-5 divide-y divide-[#eee6de] border-y border-[#e8dfd6]">
                        {(order.items || []).map((item, itemIndex) => (
                          <div
                            key={`${item.id || item.name}-${itemIndex}`}
                            className="flex items-center gap-4 py-5 sm:gap-6"
                          >
                            <img
                              src={item.image}
                              alt={item.name || 'Ordered dress'}
                              className="h-28 w-20 shrink-0 bg-[#f0e9e1] object-cover sm:h-32 sm:w-24"
                            />

                            <div className="min-w-0 flex-1">
                              <p className="text-[9px] uppercase tracking-[0.18em] text-[#a18a75]">
                                {item.category || 'LUNA COLLECTION'}
                              </p>

                              <h4 className="mt-2 font-serif text-lg sm:text-xl">
                                {item.name || 'Boutique Item'}
                              </h4>

                              <p className="mt-2 text-xs text-[#8b7b70]">
                                Quantity: {item.quantity || 1}
                              </p>

                              <p className="mt-2 text-sm font-medium">
                                {formatPrice(
                                  Number(item.price || 0) *
                                    (item.quantity || 1)
                                )}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* PRICE DETAILS */}
                      <div className="mt-6 space-y-4">
                        <div className="flex justify-between gap-4 text-sm">
                          <span className="text-[#8b7b70]">Subtotal</span>
                          <span>{formatPrice(order.subtotal)}</span>
                        </div>

                        <div className="flex justify-between gap-4 text-sm">
                          <span className="text-[#8b7b70]">Shipping</span>
                          <span>
                            {Number(order.shipping || 0) === 0
                              ? 'Complimentary'
                              : formatPrice(order.shipping)}
                          </span>
                        </div>

                        <div className="flex justify-between gap-4 border-t border-[#e8dfd6] pt-5">
                          <span className="font-medium">Total Paid / Demo Total</span>
                          <span className="font-serif text-xl">
                            {formatPrice(order.total)}
                          </span>
                        </div>
                      </div>

                      {/* CUSTOMER AND DELIVERY DETAILS */}
                      <div className="mt-8 border-t border-[#e8dfd6] pt-7">
                        <h3 className="font-serif text-2xl">
                          Delivery Details
                        </h3>

                        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.16em] text-[#a18a75]">
                              Customer Name
                            </p>
                            <p className="mt-2 text-sm">
                              {order.customer?.fullName || 'Not available'}
                            </p>
                          </div>

                          <div>
                            <p className="text-[10px] uppercase tracking-[0.16em] text-[#a18a75]">
                              Phone Number
                            </p>
                            <p className="mt-2 text-sm">
                              {order.customer?.phone || 'Not available'}
                            </p>
                          </div>

                          <div>
                            <p className="text-[10px] uppercase tracking-[0.16em] text-[#a18a75]">
                              Email Address
                            </p>
                            <p className="mt-2 break-words text-sm">
                              {order.customer?.email || 'Not available'}
                            </p>
                          </div>

                          <div>
                            <p className="text-[10px] uppercase tracking-[0.16em] text-[#a18a75]">
                              Payment Method
                            </p>

                            <p className="mt-2 flex items-center gap-2 text-sm">
                              <HiOutlineCreditCard size={16} />
                              {order.paymentMethod === 'cod'
                                ? 'Cash on Delivery (Demo)'
                                : 'UPI / Online Payment (Demo)'}
                            </p>
                          </div>

                          <div className="sm:col-span-2">
                            <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-[#a18a75]">
                              <HiOutlineMapPin size={14} />
                              Delivery Address
                            </p>

                            <p className="mt-2 text-sm leading-7">
                              {[
                                order.customer?.address,
                                order.customer?.city,
                                order.customer?.state,
                                order.customer?.pincode,
                              ]
                                .filter(Boolean)
                                .join(', ') || 'Not available'}
                            </p>
                          </div>

                          {order.customer?.notes && (
                            <div className="sm:col-span-2">
                              <p className="text-[10px] uppercase tracking-[0.16em] text-[#a18a75]">
                                Order Notes
                              </p>
                              <p className="mt-2 text-sm leading-7">
                                {order.customer.notes}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              )
            })}
          </section>
        )}

        {/* BOTTOM LINKS */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#e8dfd6] pt-7">
          <Link
            to="/cart"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-[#98785f] transition hover:text-[#49382e]"
          >
            <HiOutlineArrowLeft size={15} />
            Back to Shopping Bag
          </Link>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-[#49382e] px-6 py-4 text-xs uppercase tracking-[0.12em] text-white transition hover:bg-[#705744]"
          >
            Shop More
            <HiOutlineArrowRight size={15} />
          </Link>
        </div>

        <p className="mt-8 text-center text-xs leading-6 text-[#9a8b7f]">
          Orders shown here are saved in this browser for your frontend demo.
          No real payment, delivery, or boutique notification is processed.
        </p>
      </div>
    </main>
  )
}

export default OrderHistory
