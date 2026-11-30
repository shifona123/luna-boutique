
import {
  HiOutlineCurrencyRupee,
  HiOutlineShoppingBag,
  HiOutlineUsers,
  HiOutlineCube,
  HiOutlineArrowTrendingUp,
  HiOutlineArrowUpRight,
} from 'react-icons/hi2'

import AdminSidebar from '../../components/AdminSidebar'

const AdminDashboard = () => {
  const stats = [
    {
      title: 'Total Revenue',
      value: '₹48,500',
      change: '+12.5%',
      icon: HiOutlineCurrencyRupee,
    },
    {
      title: 'Total Orders',
      value: '125',
      change: '+8.2%',
      icon: HiOutlineShoppingBag,
    },
    {
      title: 'Total Customers',
      value: '86',
      change: '+5.4%',
      icon: HiOutlineUsers,
    },
    {
      title: 'Total Products',
      value: '42',
      change: '+3.1%',
      icon: HiOutlineCube,
    },
  ]

  const recentOrders = [
    { id: '#LUNA1001', customer: 'Anjali R', product: 'Floral Anarkali', amount: '₹2,499', status: 'Delivered' },
    { id: '#LUNA1002', customer: 'Meera S', product: 'Cotton Kurti', amount: '₹1,299', status: 'Processing' },
    { id: '#LUNA1003', customer: 'Diya M', product: 'Silk Designer Dress', amount: '₹3,999', status: 'Pending' },
    { id: '#LUNA1004', customer: 'Aparna K', product: 'Elegant Party Gown', amount: '₹4,500', status: 'Delivered' },
    { id: '#LUNA1005', customer: 'Nisha P', product: 'Casual Floral Dress', amount: '₹1,899', status: 'Processing' },
  ]

  const bestProducts = [
    { name: 'Floral Anarkali Dress', category: 'Ethnic Wear', sold: 32, price: '₹2,499' },
    { name: 'Classic Cotton Kurti', category: 'Casual Wear', sold: 28, price: '₹1,299' },
    { name: 'Silk Designer Dress', category: 'Party Wear', sold: 19, price: '₹3,999' },
  ]

  const statusStyle = {
    Delivered: 'bg-green-100 text-green-700',
    Processing: 'bg-blue-100 text-blue-700',
    Pending: 'bg-yellow-100 text-yellow-700',
  }

  return (
    <div className="min-h-screen flex bg-[#f7f3ef]">

      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-5 sm:p-8 lg:p-10">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-9">
          <div>
            <p className="text-xs tracking-[0.25em] text-[#98785f] mb-2">
              LUNA BOUTIQUE / ADMIN
            </p>

            <h1 className="font-serif text-3xl sm:text-4xl text-[#49382e]">
              Dashboard
            </h1>

            <p className="text-sm text-[#9a897d] mt-2">
              Welcome back! Here's what's happening with your store.
            </p>
          </div>

          <div className="bg-white border border-[#eee3da] rounded-xl px-5 py-3">
            <p className="text-xs text-[#a18d7e]">Today</p>
            <p className="text-sm font-medium text-[#49382e]">
              {new Date().toLocaleDateString('en-IN', {
                day: '2-digit',
                month: 'long',
                year: 'numeric',
              })}
            </p>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-9">
          {stats.map((stat) => {
            const Icon = stat.icon

            return (
              <div
                key={stat.title}
                className="bg-white border border-[#eee3da] rounded-2xl p-6 shadow-sm hover:shadow-md transition"
              >
                <div className="flex justify-between items-center mb-5">
                  <div className="w-12 h-12 rounded-xl bg-[#f3e9df] flex items-center justify-center">
                    <Icon className="text-2xl text-[#765640]" />
                  </div>

                  <span className="flex items-center gap-1 text-xs text-green-700">
                    <HiOutlineArrowTrendingUp />
                    {stat.change}
                  </span>
                </div>

                <p className="text-sm text-[#998579]">{stat.title}</p>

                <h2 className="text-2xl font-semibold text-[#49382e] mt-2">
                  {stat.value}
                </h2>
              </div>
            )
          })}
        </div>

        {/* Overview and Quick Actions */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-9">

          {/* Sales Overview */}
          <div className="xl:col-span-2 bg-white border border-[#eee3da] rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-7">
              <div>
                <h2 className="font-serif text-2xl text-[#49382e]">
                  Sales Overview
                </h2>
                <p className="text-xs text-[#a18d7e] mt-1">
                  Monthly sales performance
                </p>
              </div>

              <span className="text-xs text-[#98785f] bg-[#f7f0e9] px-3 py-2 rounded-lg">
                This Year
              </span>
            </div>

            <div className="flex items-end justify-between gap-3 h-48 border-b border-[#eee3da] px-2">
              {[
                { month: 'Jan', height: '40%' },
                { month: 'Feb', height: '58%' },
                { month: 'Mar', height: '48%' },
                { month: 'Apr', height: '75%' },
                { month: 'May', height: '60%' },
                { month: 'Jun', height: '90%' },
                { month: 'Jul', height: '68%' },
                { month: 'Aug', height: '82%' },
                { month: 'Sep', height: '55%' },
                { month: 'Oct', height: '95%' },
                { month: 'Nov', height: '73%' },
                { month: 'Dec', height: '100%' },
              ].map((item) => (
                <div
                  key={item.month}
                  className="flex flex-col items-center justify-end gap-2 flex-1 h-full"
                >
                  <div
                    className="w-full max-w-8 bg-[#b89b82] hover:bg-[#49382e] rounded-t-md transition"
                    style={{ height: item.height }}
                    title={item.month}
                  />
                  <span className="text-[10px] text-[#a18d7e]">
                    {item.month}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#b89b82]" />
              <span className="text-xs text-[#998579]">
                Monthly sales (sample data)
              </span>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-[#49382e] rounded-2xl p-6 text-white shadow-sm">
            <h2 className="font-serif text-2xl mb-2">Quick Actions</h2>

            <p className="text-xs text-[#d6bda7] mb-7">
              Manage your boutique easily.
            </p>

            <div className="space-y-3">
              {[
                { label: 'Manage Products', path: '/admin/products' },
                { label: 'View Orders', path: '/admin/orders' },
                { label: 'View Customers', path: '/admin/customers' },
                { label: 'Custom Requests', path: '/admin/custom-requests' },
                { label: 'Sales Reports', path: '/admin/sales-reports' },
              ].map((item) => (
                <a
                  key={item.path}
                  href={item.path}
                  className="flex items-center justify-between gap-3 border border-white/15 rounded-lg px-4 py-3 text-sm text-[#f2e7de] hover:bg-white/10 transition"
                >
                  {item.label}
                  <HiOutlineArrowUpRight />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white border border-[#eee3da] rounded-2xl p-6 shadow-sm mb-9">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
            <div>
              <h2 className="font-serif text-2xl text-[#49382e]">
                Recent Orders
              </h2>
              <p className="text-xs text-[#a18d7e] mt-1">
                Latest customer purchases
              </p>
            </div>

            <a
              href="/admin/orders"
              className="text-sm text-[#98785f] hover:text-[#49382e]"
            >
              View All Orders →
            </a>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[650px]">
              <thead>
                <tr className="border-b border-[#eee3da] text-xs text-[#a18d7e]">
                  <th className="py-4 font-medium">ORDER ID</th>
                  <th className="py-4 font-medium">CUSTOMER</th>
                  <th className="py-4 font-medium">PRODUCT</th>
                  <th className="py-4 font-medium">AMOUNT</th>
                  <th className="py-4 font-medium">STATUS</th>
                </tr>
              </thead>

              <tbody>
                {recentOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b border-[#f2ebe5] last:border-0 text-sm"
                  >
                    <td className="py-4 font-medium text-[#765640]">
                      {order.id}
                    </td>
                    <td className="py-4 text-[#49382e]">
                      {order.customer}
                    </td>
                    <td className="py-4 text-[#8c7b70]">
                      {order.product}
                    </td>
                    <td className="py-4 font-medium text-[#49382e]">
                      {order.amount}
                    </td>
                    <td className="py-4">
                      <span className={`px-3 py-1.5 rounded-full text-xs ${statusStyle[order.status]}`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Best Selling Products */}
        <div className="bg-white border border-[#eee3da] rounded-2xl p-6 shadow-sm">
          <h2 className="font-serif text-2xl text-[#49382e] mb-2">
            Best Selling Products
          </h2>

          <p className="text-xs text-[#a18d7e] mb-6">
            Popular products in your boutique (sample data)
          </p>

          <div className="space-y-5">
            {bestProducts.map((product, index) => (
              <div
                key={product.name}
                className="flex items-center justify-between gap-4 border-b border-[#f2ebe5] last:border-0 pb-4 last:pb-0"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#f3e9df] flex items-center justify-center text-[#765640] font-serif">
                    0{index + 1}
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-[#49382e]">
                      {product.name}
                    </h3>
                    <p className="text-xs text-[#a18d7e] mt-1">
                      {product.category}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-sm font-medium text-[#49382e]">
                    {product.price}
                  </p>
                  <p className="text-xs text-[#a18d7e] mt-1">
                    {product.sold} sold
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </main>
    </div>
  )
}

export default AdminDashboard
