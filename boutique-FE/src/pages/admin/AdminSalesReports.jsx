
import { useEffect, useState } from 'react'
import AdminSidebar from '../../components/AdminSidebar'

import {
  HiOutlineCurrencyRupee,
  HiOutlineShoppingBag,
  HiOutlineChartBar,
  HiOutlineClipboardDocumentList,
} from 'react-icons/hi2'

const STORAGE_KEY = 'lunaOrders'

const formatCurrency = (value) =>
  `₹${Number(value || 0).toLocaleString('en-IN', {
    maximumFractionDigits: 0,
  })}`

// Safely read customer information, whether it is text or an object
const getCustomerName = (customer) => {
  if (typeof customer === 'string') return customer
  if (customer && typeof customer === 'object') {
    return (
      customer.name ||
      customer.fullName ||
      customer.customerName ||
      customer.email ||
      'Unknown Customer'
    )
  }
  return 'Unknown Customer'
}

// Safely read product information
const getProductName = (order) => {
  if (typeof order.product === 'string') return order.product

  if (order.product && typeof order.product === 'object') {
    return (
      order.product.name ||
      order.product.title ||
      order.product.productName ||
      'Product'
    )
  }

  if (Array.isArray(order.items) && order.items.length > 0) {
    return order.items
      .map((item) => {
        const product = item.product || item
        return typeof product === 'string'
          ? product
          : product.name || product.title || 'Product'
      })
      .join(', ')
  }

  return order.productName || 'Product unavailable'
}

// Convert different order formats into a consistent format
const normalizeOrder = (order, index) => {
  const amount =
    order.amount ??
    order.totalAmount ??
    order.total ??
    order.grandTotal ??
    order.totalPrice ??
    0

  const customer =
    order.customer ??
    order.customerDetails ??
    order.user ??
    order.name

  const date =
    order.date ||
    order.createdAt ||
    order.orderDate ||
    new Date().toISOString()

  return {
    id: String(order.id ?? order.orderId ?? `ORDER-${index + 1}`),
    customer: getCustomerName(customer),
    product: getProductName(order),
    amount: Number(amount) || 0,
    date,
    status: String(order.status || 'Pending'),
  }
}

const getSavedOrders = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    const parsed = saved ? JSON.parse(saved) : []

    if (!Array.isArray(parsed)) return []

    return parsed
      .filter((order) => order && typeof order === 'object')
      .map(normalizeOrder)
  } catch (error) {
    console.error('Unable to load sales data:', error)
    return []
  }
}

const AdminSalesReports = () => {
  const [orders, setOrders] = useState(getSavedOrders)

  // Read the latest saved orders
  useEffect(() => {
    const refreshOrders = () => {
      setOrders(getSavedOrders())
    }

    window.addEventListener('storage', refreshOrders)

    return () => {
      window.removeEventListener('storage', refreshOrders)
    }
  }, [])

  // Cancelled orders are not included in revenue
  const validOrders = orders.filter(
    (order) => order.status.toLowerCase() !== 'cancelled'
  )

  const totalRevenue = validOrders.reduce(
    (total, order) => total + order.amount,
    0
  )

  const totalOrders = orders.length

  const averageOrderValue =
    validOrders.length > 0
      ? totalRevenue / validOrders.length
      : 0

  const pendingOrders = orders.filter(
    (order) => order.status.toLowerCase() === 'pending'
  ).length

  // Monthly sales for the last six months
  const monthlySales = Array.from({ length: 6 }, (_, index) => {
    const date = new Date()
    date.setDate(1)
    date.setMonth(date.getMonth() - (5 - index))

    const month = date.getMonth()
    const year = date.getFullYear()

    const revenue = validOrders.reduce((total, order) => {
      const orderDate = new Date(order.date)

      if (
        !Number.isNaN(orderDate.getTime()) &&
        orderDate.getMonth() === month &&
        orderDate.getFullYear() === year
      ) {
        return total + order.amount
      }

      return total
    }, 0)

    return {
      label: date.toLocaleDateString('en-IN', {
        month: 'short',
      }),
      revenue,
    }
  })

  const maximumRevenue = Math.max(
    ...monthlySales.map((month) => month.revenue),
    1
  )

  // Order status breakdown
  const statusList = [
    { name: 'Pending', color: 'bg-yellow-500' },
    { name: 'Processing', color: 'bg-blue-500' },
    { name: 'Shipped', color: 'bg-purple-500' },
    { name: 'Delivered', color: 'bg-green-500' },
    { name: 'Cancelled', color: 'bg-red-500' },
  ]

  const statusCounts = statusList.map((status) => ({
    ...status,
    count: orders.filter(
      (order) =>
        order.status.toLowerCase() === status.name.toLowerCase()
    ).length,
  }))

  // Top products by number of orders containing the product
  const productCounts = {}

  validOrders.forEach((order) => {
    const productName = order.product

    productCounts[productName] =
      (productCounts[productName] || 0) + 1
  })

  const topProducts = Object.entries(productCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5)

  const recentOrders = [...orders]
    .sort(
      (a, b) =>
        new Date(b.date).getTime() - new Date(a.date).getTime()
    )
    .slice(0, 5)

  return (
    <div className="min-h-screen flex bg-[#f7f3ef]">
      <AdminSidebar />

      <main className="flex-1 min-w-0 p-5 sm:p-8 lg:p-10">

        {/* Page Header */}
        <div className="mb-8">
          <p className="text-xs tracking-[0.25em] text-[#98785f] mb-2">
            LUNA BOUTIQUE / ADMIN
          </p>

          <h1 className="font-serif text-3xl sm:text-4xl text-[#49382e]">
            Sales Reports
          </h1>

          <p className="text-sm text-[#9a897d] mt-2">
            Track your boutique sales and business performance.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

          <div className="bg-white border border-[#eee3da] rounded-xl p-5">
            <div className="flex justify-between items-center">
              <p className="text-sm text-[#998579]">Total Revenue</p>
              <HiOutlineCurrencyRupee className="text-2xl text-[#98785f]" />
            </div>

            <h2 className="text-2xl sm:text-3xl font-semibold text-[#49382e] mt-4">
              {formatCurrency(totalRevenue)}
            </h2>

            <p className="text-xs text-[#a18d7e] mt-2">
              Excluding cancelled orders
            </p>
          </div>

          <div className="bg-white border border-[#eee3da] rounded-xl p-5">
            <div className="flex justify-between items-center">
              <p className="text-sm text-[#998579]">Total Orders</p>
              <HiOutlineShoppingBag className="text-2xl text-[#98785f]" />
            </div>

            <h2 className="text-2xl sm:text-3xl font-semibold text-[#49382e] mt-4">
              {totalOrders}
            </h2>

            <p className="text-xs text-[#a18d7e] mt-2">
              All recorded orders
            </p>
          </div>

          <div className="bg-white border border-[#eee3da] rounded-xl p-5">
            <div className="flex justify-between items-center">
              <p className="text-sm text-[#998579]">Average Order Value</p>
              <HiOutlineChartBar className="text-2xl text-[#98785f]" />
            </div>

            <h2 className="text-2xl sm:text-3xl font-semibold text-[#49382e] mt-4">
              {formatCurrency(averageOrderValue)}
            </h2>

            <p className="text-xs text-[#a18d7e] mt-2">
              Average per non-cancelled order
            </p>
          </div>

          <div className="bg-white border border-[#eee3da] rounded-xl p-5">
            <div className="flex justify-between items-center">
              <p className="text-sm text-[#998579]">Pending Orders</p>
              <HiOutlineClipboardDocumentList className="text-2xl text-[#98785f]" />
            </div>

            <h2 className="text-2xl sm:text-3xl font-semibold text-[#49382e] mt-4">
              {pendingOrders}
            </h2>

            <p className="text-xs text-[#a18d7e] mt-2">
              Orders awaiting processing
            </p>
          </div>

        </div>

        {/* Monthly Sales Chart */}
        <div className="bg-white border border-[#eee3da] rounded-2xl p-5 sm:p-7 mb-8">

          <div className="mb-7">
            <h2 className="font-serif text-2xl text-[#49382e]">
              Monthly Sales
            </h2>

            <p className="text-sm text-[#a18d7e] mt-1">
              Revenue for the last six months
            </p>
          </div>

          <div className="h-64 flex items-end justify-around gap-3 sm:gap-6 border-b border-l border-[#eee3da] px-3">

            {monthlySales.map((month) => (
              <div
                key={`${month.label}-${monthlySales.indexOf(month)}`}
                className="flex-1 h-full flex flex-col justify-end items-center gap-2"
              >
                <span className="text-[10px] sm:text-xs text-[#98785f]">
                  {month.revenue > 0
                    ? formatCurrency(month.revenue)
                    : '₹0'}
                </span>

                <div className="w-full max-w-16 flex-1 flex items-end">
                  <div
                    className="w-full bg-[#98785f] hover:bg-[#49382e] rounded-t-md transition-all"
                    style={{
                      height: `${Math.max(
                        (month.revenue / maximumRevenue) * 100,
                        2
                      )}%`,
                    }}
                    title={`${month.label}: ${formatCurrency(month.revenue)}`}
                  />
                </div>

                <span className="text-xs text-[#8c7b70] pb-2">
                  {month.label}
                </span>
              </div>
            ))}

          </div>
        </div>

        {/* Status and Top Products */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">

          {/* Order Status */}
          <div className="bg-white border border-[#eee3da] rounded-2xl p-6">

            <h2 className="font-serif text-2xl text-[#49382e]">
              Order Status
            </h2>

            <p className="text-sm text-[#a18d7e] mt-1 mb-6">
              Overview of your order progress
            </p>

            <div className="space-y-5">
              {statusCounts.map((status) => {
                const percentage =
                  totalOrders > 0
                    ? (status.count / totalOrders) * 100
                    : 0

                return (
                  <div key={status.name}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-[#49382e]">
                        {status.name}
                      </span>

                      <span className="text-[#98785f]">
                        {status.count} orders
                      </span>
                    </div>

                    <div className="h-2.5 bg-[#f3ede8] rounded-full overflow-hidden">
                      <div
                        className={`h-full ${status.color} rounded-full transition-all`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>

          </div>

          {/* Top Products */}
          <div className="bg-white border border-[#eee3da] rounded-2xl p-6">

            <h2 className="font-serif text-2xl text-[#49382e]">
              Top Products
            </h2>

            <p className="text-sm text-[#a18d7e] mt-1 mb-6">
              Products appearing most often in orders
            </p>

            {topProducts.length === 0 ? (
              <div className="text-center py-10">
                <HiOutlineShoppingBag className="text-4xl text-[#b89b82] mx-auto mb-3" />
                <p className="text-sm text-[#a18d7e]">
                  No product sales available yet.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {topProducts.map((product, index) => (
                  <div
                    key={product.name}
                    className="flex items-center justify-between gap-4 border-b border-[#f2ebe5] pb-4 last:border-0"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 shrink-0 rounded-full bg-[#f3eae2] flex items-center justify-center text-sm text-[#765640] font-semibold">
                        {index + 1}
                      </span>

                      <p className="text-sm text-[#49382e] truncate">
                        {product.name}
                      </p>
                    </div>

                    <span className="text-sm text-[#98785f] whitespace-nowrap">
                      {product.count} orders
                    </span>
                  </div>
                ))}
              </div>
            )}

          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white border border-[#eee3da] rounded-2xl overflow-hidden">

          <div className="p-6 border-b border-[#eee3da]">
            <h2 className="font-serif text-2xl text-[#49382e]">
              Recent Sales
            </h2>

            <p className="text-sm text-[#a18d7e] mt-1">
              Your latest recorded orders
            </p>
          </div>

          {recentOrders.length === 0 ? (
            <div className="text-center py-14">
              <HiOutlineClipboardDocumentList className="text-4xl text-[#b89b82] mx-auto mb-3" />
              <p className="text-[#49382e] font-medium">
                No sales records yet
              </p>
              <p className="text-sm text-[#a18d7e] mt-2">
                Orders will appear here when they are saved.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left">

                <thead>
                  <tr className="bg-[#faf7f4] text-xs text-[#a18d7e]">
                    <th className="px-6 py-4 font-medium">ORDER ID</th>
                    <th className="px-6 py-4 font-medium">CUSTOMER</th>
                    <th className="px-6 py-4 font-medium">PRODUCT</th>
                    <th className="px-6 py-4 font-medium">AMOUNT</th>
                    <th className="px-6 py-4 font-medium">STATUS</th>
                  </tr>
                </thead>

                <tbody>
                  {recentOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="border-t border-[#f2ebe5] text-sm"
                    >
                      <td className="px-6 py-4 text-[#765640] font-medium">
                        #{order.id}
                      </td>

                      <td className="px-6 py-4 text-[#49382e]">
                        {order.customer}
                      </td>

                      <td className="px-6 py-4 text-[#8c7b70]">
                        {order.product}
                      </td>

                      <td className="px-6 py-4 text-[#49382e] font-medium">
                        {formatCurrency(order.amount)}
                      </td>

                      <td className="px-6 py-4">
                        <span className="px-3 py-1 rounded-full bg-[#f3eae2] text-[#765640] text-xs">
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          )}

        </div>

        <p className="text-xs text-[#a18d7e] mt-6 text-center">
          Sales reports are calculated from orders saved in this browser.
        </p>

      </main>
    </div>
  )
}

export default AdminSalesReports
