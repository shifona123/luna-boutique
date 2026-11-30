
import { useEffect, useMemo, useState } from 'react'
import AdminSidebar from '../../components/AdminSidebar'

import {
  HiOutlineUsers,
  HiOutlineMagnifyingGlass,
  HiOutlineEye,
  HiOutlineTrash,
  HiOutlineXMark,
  HiOutlineEnvelope,
  HiOutlinePhone,
  HiOutlineShoppingBag,
} from 'react-icons/hi2'

const API_URL = 'https://luna-boutique.onrender.com/api'

const formatPrice = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

const formatDate = (date) => {
  if (!date) return '—'

  const parsedDate = new Date(date)

  if (Number.isNaN(parsedDate.getTime())) return '—'

  return parsedDate.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

const getOrderAmount = (order) => {
  return Number(
    order.total ?? order.totalAmount ?? order.amount ?? order.price ?? 0
  ) || 0
}

const getOrderCustomer = (order) => {
  if (typeof order.customer === 'object' && order.customer !== null) {
    return order.customer.email || ''
  }

  return order.email || order.customer || ''
}

const AdminCustomers = () => {
  const [customers, setCustomers] = useState([])
  const [orders, setOrders] = useState([])

  const [search, setSearch] = useState('')
  const [selectedCustomer, setSelectedCustomer] = useState(null)
  const [showDeleteModal, setShowDeleteModal] = useState(null)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [deleteLoading, setDeleteLoading] = useState(false)

  // FETCH CUSTOMERS AND ORDERS FROM MONGODB
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('lunaToken')

        if (!token) {
          setError('Please log in as admin to view customers.')
          setLoading(false)
          return
        }

        const headers = {
          Authorization: `Bearer ${token}`,
        }

        const [customerResponse, orderResponse] = await Promise.all([
          fetch(`${API_URL}/users`, { headers }),
          fetch(`${API_URL}/orders`, { headers }),
        ])

        const customerData = await customerResponse.json()
        const orderData = await orderResponse.json()

        if (!customerResponse.ok) {
          throw new Error(customerData.message || 'Failed to fetch customers.')
        }

        if (!orderResponse.ok) {
          throw new Error(orderData.message || 'Failed to fetch orders.')
        }

        setCustomers(customerData.customers || [])
        setOrders(orderData.orders || [])
      } catch (err) {
        setError(err.message || 'Something went wrong.')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  // PREPARE CUSTOMER DETAILS
  const normalizedCustomers = useMemo(() => {
    return customers.map((customer) => {
      const email = customer.email || ''

      const customerOrders = orders.filter((order) => {
        return (
          getOrderCustomer(order).toLowerCase() === email.toLowerCase()
        )
      })

      const totalSpent = customerOrders.reduce((total, order) => {
        const status = String(
          order.orderStatus || order.status || ''
        ).toLowerCase()

        if (status === 'cancelled') {
          return total
        }

        return total + getOrderAmount(order)
      }, 0)

      return {
        ...customer,
        id: customer._id,
        name: customer.name || 'Customer',
        email,
        phone: customer.phone || '—',
        joined: customer.createdAt,
        orderCount: customerOrders.length,
        totalSpent,
      }
    })
  }, [customers, orders])

  // SEARCH CUSTOMERS
  const filteredCustomers = normalizedCustomers.filter((customer) => {
    const searchValue = search.toLowerCase()

    return (
      customer.name.toLowerCase().includes(searchValue) ||
      customer.email.toLowerCase().includes(searchValue) ||
      String(customer.phone).toLowerCase().includes(searchValue)
    )
  })

  // STATISTICS
  const totalCustomers = normalizedCustomers.length

  const customersWithOrders = normalizedCustomers.filter(
    (customer) => customer.orderCount > 0
  ).length

  const totalRevenue = normalizedCustomers.reduce(
    (total, customer) => total + customer.totalSpent,
    0
  )

  // DELETE CUSTOMER FROM MONGODB
  const handleDeleteCustomer = async (customer) => {
    try {
      setDeleteLoading(true)

      const token = localStorage.getItem('lunaToken')

      const response = await fetch(
        `${API_URL}/users/${customer.id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete customer.')
      }

      setCustomers((previousCustomers) =>
        previousCustomers.filter(
          (item) => item._id !== customer.id
        )
      )

      setShowDeleteModal(null)
      setSelectedCustomer(null)

      alert('Customer deleted successfully.')
    } catch (err) {
      alert(err.message || 'Unable to delete customer.')
    } finally {
      setDeleteLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#f8f6f2] md:flex">
      <AdminSidebar />

      <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">

        {/* HEADER */}
        <div className="mb-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#98785f]">
            LUNA Boutique / Administration
          </p>

          <h1 className="font-serif text-3xl text-[#40352e] sm:text-4xl">
            Customers
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage your boutique customers and view their shopping activity.
          </p>
        </div>

        {/* STATISTICS */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

          <div className="rounded-xl border border-[#e9e1d8] bg-white p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Customers</p>
                <h2 className="mt-2 text-3xl font-semibold text-[#40352e]">
                  {totalCustomers}
                </h2>
              </div>

              <div className="rounded-lg bg-[#f3eee8] p-3 text-[#98785f]">
                <HiOutlineUsers size={25} />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#e9e1d8] bg-white p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Customers With Orders</p>
                <h2 className="mt-2 text-3xl font-semibold text-[#40352e]">
                  {customersWithOrders}
                </h2>
              </div>

              <div className="rounded-lg bg-[#f3eee8] p-3 text-[#98785f]">
                <HiOutlineShoppingBag size={25} />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#e9e1d8] bg-white p-5 sm:col-span-2 xl:col-span-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Revenue From Customers</p>
                <h2 className="mt-2 text-3xl font-semibold text-[#40352e]">
                  {formatPrice(totalRevenue)}
                </h2>
              </div>

              <div className="rounded-lg bg-[#f3eee8] p-3 text-[#98785f]">
                <span className="text-xl font-semibold">₹</span>
              </div>
            </div>
          </div>

        </div>

        {/* CUSTOMER TABLE */}
        <section className="overflow-hidden rounded-xl border border-[#e9e1d8] bg-white">

          <div className="flex flex-col gap-4 border-b border-[#eee8e1] p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-[#40352e]">
                All Customers
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                {filteredCustomers.length} customers found
              </p>
            </div>

            <div className="relative w-full sm:max-w-xs">
              <HiOutlineMagnifyingGlass
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={19}
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search customers..."
                className="w-full rounded-lg border border-[#e5ddd4] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#98785f]"
              />
            </div>
          </div>

          {loading ? (
            <div className="py-16 text-center text-sm text-gray-500">
              Loading customers...
            </div>
          ) : error ? (
            <div className="py-16 text-center text-sm text-red-500">
              {error}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[750px] text-left">

                <thead className="bg-[#faf8f5]">
                  <tr className="text-xs uppercase tracking-wider text-gray-500">
                    <th className="px-5 py-4 font-semibold">Customer</th>
                    <th className="px-5 py-4 font-semibold">Phone</th>
                    <th className="px-5 py-4 font-semibold">Joined Date</th>
                    <th className="px-5 py-4 font-semibold">Orders</th>
                    <th className="px-5 py-4 font-semibold">Total Spent</th>
                    <th className="px-5 py-4 text-center font-semibold">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#eee8e1]">

                  {filteredCustomers.length > 0 ? (
                    filteredCustomers.map((customer) => (
                      <tr key={customer.id} className="hover:bg-[#fcfaf8]">

                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#eee6dc] font-semibold text-[#765b47]">
                              {customer.name.charAt(0).toUpperCase()}
                            </div>

                            <div>
                              <p className="font-medium text-[#40352e]">
                                {customer.name}
                              </p>

                              <p className="mt-1 text-xs text-gray-500">
                                {customer.email || 'No email available'}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-4 text-sm text-gray-600">
                          {customer.phone}
                        </td>

                        <td className="px-5 py-4 text-sm text-gray-600">
                          {formatDate(customer.joined)}
                        </td>

                        <td className="px-5 py-4 text-sm text-gray-600">
                          {customer.orderCount}
                        </td>

                        <td className="px-5 py-4 text-sm font-semibold text-[#40352e]">
                          {formatPrice(customer.totalSpent)}
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex items-center justify-center gap-2">

                            <button
                              onClick={() => setSelectedCustomer(customer)}
                              title="View customer"
                              className="rounded-lg bg-[#f3eee8] p-2 text-[#80664f] transition hover:bg-[#e9ded2]"
                            >
                              <HiOutlineEye size={18} />
                            </button>

                            <button
                              onClick={() => setShowDeleteModal(customer)}
                              title="Delete customer"
                              className="rounded-lg bg-red-50 p-2 text-red-500 transition hover:bg-red-100"
                            >
                              <HiOutlineTrash size={18} />
                            </button>

                          </div>
                        </td>

                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="px-5 py-16 text-center">
                        <HiOutlineUsers
                          size={38}
                          className="mx-auto mb-3 text-gray-300"
                        />

                        <p className="font-medium text-gray-600">
                          No customers found
                        </p>

                        <p className="mt-1 text-sm text-gray-400">
                          Registered customers will appear here.
                        </p>
                      </td>
                    </tr>
                  )}

                </tbody>
              </table>
            </div>
          )}

        </section>
      </main>

      {/* CUSTOMER DETAILS MODAL */}
      {selectedCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white shadow-xl">

            <div className="flex items-center justify-between border-b border-[#eee8e1] p-5">
              <h2 className="font-serif text-xl text-[#40352e]">
                Customer Details
              </h2>

              <button
                onClick={() => setSelectedCustomer(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <HiOutlineXMark size={22} />
              </button>
            </div>

            <div className="p-6">
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#eee6dc] text-xl font-semibold text-[#765b47]">
                  {selectedCustomer.name.charAt(0).toUpperCase()}
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-[#40352e]">
                    {selectedCustomer.name}
                  </h3>

                  <p className="text-sm text-gray-500">
                    Customer since {formatDate(selectedCustomer.joined)}
                  </p>
                </div>
              </div>

              <div className="space-y-4">

                <div className="flex items-start gap-3">
                  <HiOutlineEnvelope className="mt-0.5 text-[#98785f]" size={20} />
                  <div>
                    <p className="text-xs text-gray-400">Email Address</p>
                    <p className="text-sm text-[#40352e]">
                      {selectedCustomer.email || 'Not provided'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <HiOutlinePhone className="mt-0.5 text-[#98785f]" size={20} />
                  <div>
                    <p className="text-xs text-gray-400">Phone Number</p>
                    <p className="text-sm text-[#40352e]">
                      {selectedCustomer.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <HiOutlineShoppingBag className="mt-0.5 text-[#98785f]" size={20} />
                  <div>
                    <p className="text-xs text-gray-400">Total Orders</p>
                    <p className="text-sm text-[#40352e]">
                      {selectedCustomer.orderCount}
                    </p>
                  </div>
                </div>

                <div className="rounded-lg bg-[#f8f5f1] p-4">
                  <p className="text-xs text-gray-500">Total Amount Spent</p>

                  <p className="mt-1 text-2xl font-semibold text-[#40352e]">
                    {formatPrice(selectedCustomer.totalSpent)}
                  </p>
                </div>

              </div>
            </div>

            <div className="border-t border-[#eee8e1] p-5 text-right">
              <button
                onClick={() => setSelectedCustomer(null)}
                className="rounded-lg bg-[#49382e] px-5 py-2.5 text-sm text-white hover:bg-[#604a3c]"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl">

            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-500">
              <HiOutlineTrash size={23} />
            </div>

            <h2 className="text-lg font-semibold text-[#40352e]">
              Delete Customer?
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Are you sure you want to delete{' '}
              <strong>{showDeleteModal.name}</strong> from your customer list?
            </p>

            <div className="mt-6 flex justify-end gap-3">

              <button
                onClick={() => setShowDeleteModal(null)}
                disabled={deleteLoading}
                className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={() => handleDeleteCustomer(showDeleteModal)}
                disabled={deleteLoading}
                className="rounded-lg bg-red-500 px-4 py-2 text-sm text-white hover:bg-red-600 disabled:opacity-50"
              >
                {deleteLoading ? 'Deleting...' : 'Delete'}
              </button>

            </div>
          </div>
        </div>
      )}

    </div>
  )
}

export default AdminCustomers
