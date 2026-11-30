
import { NavLink, useNavigate } from 'react-router-dom'
import {
  HiOutlineSquares2X2,
  HiOutlineShoppingBag,
  HiOutlineClipboardDocumentList,
  HiOutlineUsers,
  HiOutlineScissors,
  HiOutlineChartBar,
  HiOutlineArrowLeftOnRectangle,
  HiOutlineHome,
} from 'react-icons/hi2'

const AdminSidebar = () => {
  const navigate = useNavigate()

  const menuItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: HiOutlineSquares2X2 },
    { name: 'Products', path: '/admin/products', icon: HiOutlineShoppingBag },
    { name: 'Orders', path: '/admin/orders', icon: HiOutlineClipboardDocumentList },
    { name: 'Customers', path: '/admin/customers', icon: HiOutlineUsers },
    { name: 'Custom Requests', path: '/admin/custom-requests', icon: HiOutlineScissors },
    { name: 'Sales Reports', path: '/admin/sales-reports', icon: HiOutlineChartBar },
  ]

  const handleLogout = () => {
    localStorage.removeItem('lunaAdminLoggedIn')
    navigate('/admin')
  }

  return (
    <aside className="w-64 min-h-screen shrink-0 bg-[#49382e] text-white flex flex-col">
      <div className="px-7 py-8 border-b border-white/10">
        <h1 className="font-serif text-3xl tracking-[0.2em]">LUNA</h1>
        <p className="text-[10px] tracking-[0.35em] text-[#d6bda7] mt-2">
          BOUTIQUE ADMIN
        </p>
      </div>

      <div className="px-4 py-7 flex-1">
        <p className="text-[10px] tracking-[0.25em] text-[#b9a394] px-3 mb-4">
          MAIN MENU
        </p>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/admin/dashboard'}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition ${
                    isActive
                      ? 'bg-[#f3e9df] text-[#49382e]'
                      : 'text-[#e5d8cd] hover:bg-white/10'
                  }`
                }
              >
                <Icon className="text-xl" />
                <span>{item.name}</span>
              </NavLink>
            )
          })}
        </nav>
      </div>

      <div className="px-4 py-5 border-t border-white/10 space-y-2">
        <button
          onClick={() => navigate('/')}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-[#e5d8cd] hover:bg-white/10 transition"
        >
          <HiOutlineHome className="text-xl" />
          Visit Website
        </button>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-[#e5d8cd] hover:bg-white/10 transition"
        >
          <HiOutlineArrowLeftOnRectangle className="text-xl" />
          Logout
        </button>
      </div>
    </aside>
  )
}

export default AdminSidebar
