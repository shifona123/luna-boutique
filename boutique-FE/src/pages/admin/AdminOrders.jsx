
import { useEffect, useState } from 'react'
import AdminSidebar from '../../components/AdminSidebar'

import {
  HiOutlineClipboardDocumentList,
  HiOutlineMagnifyingGlass,
  HiOutlineEye,
  HiOutlineTrash,
  HiOutlineXMark,
} from 'react-icons/hi2'

const API_URL = 'https://luna-boutique.onrender.com/api/orders'

const statusOptions = [
  'Pending',
  'Processing',
  'Shipped',
  'Delivered',
  'Cancelled',
]

const statusStyles = {
  Pending: 'bg-yellow-100 text-yellow-700',
  Processing: 'bg-blue-100 text-blue-700',
  Shipped: 'bg-purple-100 text-purple-700',
  Delivered: 'bg-green-100 text-green-700',
  Cancelled: 'bg-red-100 text-red-700',
}

const AdminOrders = () => {
  const [orders, setOrders] = useState([])
  const [search, setSearch] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('All')
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [loading, setLoading] = useState(true)

  // GET ORDERS FROM MONGODB
  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('lunaToken')

      const response = await fetch(API_URL, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to fetch orders')
      }

      const formattedOrders = data.orders.map((order) => ({
        ...order,
        id: order._id,
        customerName: order.customer?.fullName || 'Unknown Customer',
        email: order.customer?.email || '',
        product: order.items
          ?.map((item) => `${item.name} × ${item.quantity}`)
          .join(', ') || 'Product unavailable',
        amount: Number(order.total) || 0,
        date: order.createdAt,
        status: order.orderStatus || 'Pending',
        address: [
          order.customer?.address,
          order.customer?.city,
          order.customer?.state,
          order.customer?.pincode,
        ]
          .filter(Boolean)
          .join(', '),
      }))

      setOrders(formattedOrders)
    } catch (error) {
      console.error('Fetch orders error:', error)
      alert(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchOrders()
  }, [])

  // UPDATE ORDER STATUS IN MONGODB
  const updateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem('lunaToken')

      const response = await fetch(`${API_URL}/${id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to update status')
      }

      setOrders((previous) =>
        previous.map((order) =>
          order.id === id ? { ...order, status } : order
        )
      )

      setSelectedOrder((previous) =>
        previous?.id === id
          ? { ...previous, status }
          : previous
      )
    } catch (error) {
      alert(error.message)
    }
  }

  // DELETE ORDER FROM MONGODB
  const deleteOrder = async (id) => {
    if (!window.confirm('Are you sure you want to delete this order?')) {
      return
    }

    try {
      const token = localStorage.getItem('lunaToken')

      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to delete order')
      }

      setOrders((previous) =>
        previous.filter((order) => order.id !== id)
      )

      setSelectedOrder(null)
      alert('Order deleted successfully.')
    } catch (error) {
      alert(error.message)
    }
  }

  // SEARCH AND FILTER
  const filteredOrders = orders.filter((order) => {
    const searchText = search.toLowerCase()

    const matchesSearch = [
      order.orderNumber,
      order.customerName,
      order.email,
      order.product,
    ].some((value) =>
      String(value || '').toLowerCase().includes(searchText)
    )

    const matchesStatus =
      selectedStatus === 'All' ||
      order.status === selectedStatus

    return matchesSearch && matchesStatus
  })

  // STATISTICS
  const totalRevenue = orders
    .filter((order) => order.status !== 'Cancelled')
    .reduce(
      (total, order) => total + order.amount,
      0
    )

  const pendingOrders = orders.filter(
    (order) => order.status === 'Pending'
  ).length

  return (
    <div className="min-h-screen flex bg-[#f7f3ef]">
      <AdminSidebar />

      <main className="flex-1 min-w-0 p-5 sm:p-8 lg:p-10">

        {/* HEADER */}
        <div className="mb-8">
          <p className="text-xs tracking-[0.25em] text-[#98785f] mb-2">
            LUNA BOUTIQUE / ADMIN
          </p>

          <h1 className="font-serif text-3xl sm:text-4xl text-[#49382e]">
            Orders Management
          </h1>

          <p className="text-sm text-[#9a897d] mt-2">
            View and manage your customer orders.
          </p>
        </div>

        {/* STATISTICS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-7">

          <div className="bg-white border border-[#eee3da] rounded-xl p-5">
            <p className="text-sm text-[#998579]">Total Orders</p>
            <h2 className="text-3xl font-semibold text-[#49382e] mt-2">
              {orders.length}
            </h2>
          </div>

          <div className="bg-white border border-[#eee3da] rounded-xl p-5">
            <p className="text-sm text-[#998579]">Pending Orders</p>
            <h2 className="text-3xl font-semibold text-[#49382e] mt-2">
              {pendingOrders}
            </h2>
          </div>

          <div className="bg-white border border-[#eee3da] rounded-xl p-5">
            <p className="text-sm text-[#998579]">Order Revenue</p>
            <h2 className="text-3xl font-semibold text-[#49382e] mt-2">
              ₹{totalRevenue.toLocaleString('en-IN')}
            </h2>
          </div>

        </div>

        {/* SEARCH AND FILTER */}
        <div className="bg-white border border-[#eee3da] rounded-xl p-4 mb-6 flex flex-col sm:flex-row gap-4">

          <div className="relative flex-1">
            <HiOutlineMagnifyingGlass className="absolute left-4 top-1/2 -translate-y-1/2 text-[#98785f] text-xl" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search order ID, customer or email..."
              className="w-full border border-[#e4d8cc] rounded-lg pl-11 pr-4 py-3 text-sm outline-none focus:border-[#98785f]"
            />
          </div>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="border border-[#e4d8cc] rounded-lg px-4 py-3 text-sm text-[#49382e] outline-none focus:border-[#98785f] bg-white"
          >
            <option value="All">All Orders</option>

            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

        </div>

        {/* ORDERS TABLE */}
        <div className="bg-white border border-[#eee3da] rounded-2xl shadow-sm overflow-hidden">

          <div className="p-6 border-b border-[#eee3da]">
            <h2 className="font-serif text-2xl text-[#49382e]">
              All Orders
            </h2>

            <p className="text-xs text-[#a18d7e] mt-1">
              {filteredOrders.length} orders found
            </p>
          </div>

          {loading ? (
            <div className="text-center py-16 text-[#98785f]">
              Loading orders...
            </div>
          ) : filteredOrders.length === 0 ? (
            <div className="text-center py-16">
              <HiOutlineClipboardDocumentList className="text-4xl text-[#b89b82] mx-auto mb-3" />

              <p className="text-[#49382e] font-medium">
                No orders found
              </p>

              <p className="text-sm text-[#a18d7e] mt-2">
                Try another search or filter.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left">

                <thead>
                  <tr className="bg-[#faf7f4] text-xs text-[#a18d7e]">
                    <th className="px-6 py-4 font-medium">ORDER ID</th>
                    <th className="px-6 py-4 font-medium">CUSTOMER</th>
                    <th className="px-6 py-4 font-medium">PRODUCT</th>
                    <th className="px-6 py-4 font-medium">AMOUNT</th>
                    <th className="px-6 py-4 font-medium">DATE</th>
                    <th className="px-6 py-4 font-medium">STATUS</th>
                    <th className="px-6 py-4 font-medium">ACTIONS</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="border-t border-[#f2ebe5] text-sm"
                    >
                      <td className="px-6 py-4 font-medium text-[#765640]">
                        #{order.orderNumber}
                      </td>

                      <td className="px-6 py-4">
                        <p className="font-medium text-[#49382e]">
                          {order.customerName}
                        </p>

                        <p className="text-xs text-[#a18d7e] mt-1">
                          {order.email}
                        </p>
                      </td>

                      <td className="px-6 py-4 text-[#8c7b70]">
                        {order.product}
                      </td>

                      <td className="px-6 py-4 font-medium text-[#49382e]">
                        ₹{order.amount.toLocaleString('en-IN')}
                      </td>

                      <td className="px-6 py-4 text-[#8c7b70]">
                        {new Date(order.date).toLocaleDateString('en-IN')}
                      </td>

                      <td className="px-6 py-4">
                        <select
                          value={order.status}
                          onChange={(e) =>
                            updateStatus(order.id, e.target.value)
                          }
                          className={`rounded-full px-3 py-2 text-xs border-0 outline-none cursor-pointer ${
                            statusStyles[order.status] ||
                            'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {statusOptions.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">

                          <button
                            onClick={() => setSelectedOrder(order)}
                            title="View order"
                            className="text-[#98785f] hover:text-[#49382e] text-xl"
                          >
                            <HiOutlineEye />
                          </button>

                          <button
                            onClick={() => deleteOrder(order.id)}
                            title="Delete order"
                            className="text-red-500 hover:text-red-700 text-xl"
                          >
                            <HiOutlineTrash />
                          </button>

                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          )}
        </div>

        {/* ORDER DETAILS MODAL */}
        {selectedOrder && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">

            <div className="bg-white w-full max-w-lg rounded-2xl p-6 sm:p-8 shadow-2xl">

              <div className="flex items-center justify-between mb-6">
                <h2 className="font-serif text-2xl text-[#49382e]">
                  Order Details
                </h2>

                <button
                  onClick={() => setSelectedOrder(null)}
                  className="text-[#98785f] text-2xl"
                  aria-label="Close details"
                >
                  <HiOutlineXMark />
                </button>
              </div>

              <div className="space-y-4 text-sm">

                <div className="flex justify-between gap-3">
                  <span className="text-[#a18d7e]">Order ID</span>
                  <span className="text-[#49382e] font-medium">
                    #{selectedOrder.orderNumber}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#a18d7e]">Customer</span>
                  <span className="text-[#49382e] font-medium">
                    {selectedOrder.customerName}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#a18d7e]">Email</span>
                  <span className="text-[#49382e] font-medium">
                    {selectedOrder.email}
                  </span>
                </div>

                <div>
                  <p className="text-[#a18d7e] mb-2">Products</p>

                  {selectedOrder.items?.map((item, index) => (
                    <div key={index} className="flex justify-between gap-3 mb-2">
                      <span className="text-[#49382e]">
                        {item.name} × {item.quantity}
                      </span>

                      <span className="text-[#49382e] font-medium">
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#a18d7e]">Total Amount</span>
                  <span className="text-[#49382e] font-medium">
                    ₹{selectedOrder.amount.toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#a18d7e]">Payment Method</span>
                  <span className="text-[#49382e] font-medium">
                    {selectedOrder.paymentMethod?.toUpperCase()}
                  </span>
                </div>

                <div>
                  <p className="text-[#a18d7e] mb-1">Delivery Address</p>
                  <p className="text-[#49382e] font-medium">
                    {selectedOrder.address}
                  </p>
                  <p className="text-[#49382e]">
                    {selectedOrder.customer?.phone}
                  </p>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#a18d7e]">Order Status</span>
                  <span className={`px-3 py-1 rounded-full text-xs ${
                    statusStyles[selectedOrder.status] || ''
                  }`}>
                    {selectedOrder.status}
                  </span>
                </div>

              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                className="w-full mt-7 bg-[#49382e] text-white rounded-lg py-3 text-sm hover:bg-[#765640] transition"
              >
                Close
              </button>

            </div>
          </div>
        )}

      </main>
    </div>
  )
}

export default AdminOrders
