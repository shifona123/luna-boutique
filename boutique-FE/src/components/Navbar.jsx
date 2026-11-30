
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { useCart } from '../context/CartContext.jsx'

import {
  HiOutlineSearch,
  HiOutlineHeart,
  HiOutlineShoppingBag,
  HiOutlineMenuAlt3,
  HiOutlineX,
  HiOutlineUser,
} from 'react-icons/hi'

const navLinks = [
  { name: 'HOME', path: '/' },
  { name: 'SHOP', path: '/shop' },
  { name: 'CUSTOMIZE', path: '/customize-dress' },
  { name: 'ABOUT US', path: '/about' },
  { name: 'CONTACT US', path: '/contact' },
]

const Navbar = () => {
  const { cartCount } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  const closeMenu = () => {
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <motion.header
      initial={{ y: shouldReduceMotion ? 0 : -25, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.6, ease: 'easeOut' }}
      className="sticky top-0 z-50 bg-white"
    >
      {/* Announcement Bar */}
      <div className="overflow-hidden bg-[#49362e] py-2 text-white">
        <div className="flex w-max animate-scroll-right">
          {Array.from({ length: 6 }).map((_, index) => (
            <p
              key={index}
              className="shrink-0 px-4 text-xs tracking-widest"
            >
              COMPLIMENTARY SHIPPING ON ORDERS ABOVE ₹1,999
            </p>
          ))}
        </div>
      </div>

      {/* Logo and icons */}
      <div className="relative flex items-center justify-between border-b border-stone-100 px-5 py-5 md:px-12">

        {/* Left side */}
        <div className="flex items-center gap-4">

          <motion.button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            whileTap={shouldReduceMotion ? {} : { scale: 0.85 }}
            className="md:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? 'close' : 'menu'}
                initial={{ opacity: 0, rotate: -45 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 45 }}
                transition={{ duration: 0.2 }}
                className="block"
              >
                {menuOpen
                  ? <HiOutlineX size={23} />
                  : <HiOutlineMenuAlt3 size={23} />}
              </motion.span>
            </AnimatePresence>
          </motion.button>

          <motion.button
            type="button"
            aria-label="Search"
            whileHover={shouldReduceMotion ? {} : { scale: 1.15 }}
            whileTap={shouldReduceMotion ? {} : { scale: 0.9 }}
            className="hidden text-stone-600 md:block"
          >
            <HiOutlineSearch size={22} />
          </motion.button>
        </div>

        {/* Center: Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="absolute left-1/2 -translate-x-1/2 text-center"
        >
          <motion.span
            whileHover={shouldReduceMotion ? {} : { letterSpacing: '0.28em' }}
            className="block font-serif text-3xl tracking-[0.2em] text-[#49362e]"
          >
            LUNA
          </motion.span>

          <span className="text-[9px] tracking-[0.5em] text-stone-500">
            B O U T I Q U E
          </span>
        </Link>

        {/* Right side */}
        <div className="flex items-center gap-3 text-stone-700 md:gap-5">

          <motion.div whileHover={shouldReduceMotion ? {} : { y: -3 }}>
            <Link
              to="/my-account"
              aria-label="My Account"
              className="flex items-center gap-1.5 text-xs transition-colors hover:text-[#ad8170]"
            >
              <HiOutlineUser size={21} />
              <span className="hidden lg:inline">My Account</span>
            </Link>
          </motion.div>

          <motion.div whileHover={shouldReduceMotion ? {} : { y: -3 }}>
            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="flex items-center gap-1.5 text-xs transition-colors hover:text-[#ad8170]"
            >
              <motion.span
                whileHover={shouldReduceMotion ? {} : { scale: 1.2 }}
                className="inline-flex"
              >
                <HiOutlineHeart size={21} />
              </motion.span>
              <span className="hidden lg:inline">Wishlist</span>
            </Link>
          </motion.div>

          {/* Cart */}
          <motion.div whileHover={shouldReduceMotion ? {} : { y: -3 }}>
            <Link
              to="/cart"
              aria-label={`Cart with ${cartCount} items`}
              className="flex items-center gap-1.5 text-xs transition-colors hover:text-[#ad8170]"
            >
              <span className="relative inline-flex">
                <motion.span
                  whileTap={shouldReduceMotion ? {} : { scale: 0.85 }}
                  className="inline-flex"
                >
                  <HiOutlineShoppingBag size={21} />
                </motion.span>

                <AnimatePresence>
                  {cartCount > 0 && (
                    <motion.span
                      key={cartCount}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                      className="absolute -right-2 -top-2 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#ad8170] px-1 text-[9px] font-semibold text-white"
                    >
                      {cartCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>

              <span className="hidden lg:inline">Cart</span>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden items-center justify-center gap-x-8 border-b border-stone-100 px-4 py-4 text-xs tracking-widest text-[#49362e] md:flex">
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            onClick={closeMenu}
            className="group relative py-1 transition-colors hover:text-[#ad8170]"
          >
            {link.name}

            <motion.span
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1 }}
              className="absolute -bottom-1 left-0 h-px w-full origin-left bg-[#ad8170]"
            />
          </Link>
        ))}
      </nav>

      {/* Animated Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.35, ease: 'easeInOut' }}
            className="overflow-hidden border-b border-stone-100 bg-white md:hidden"
          >
            <div className="flex flex-col px-7 py-3">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: shouldReduceMotion ? 0 : index * 0.07,
                  }}
                  className="border-b border-stone-100 last:border-0"
                >
                  <Link
                    to={link.path}
                    onClick={closeMenu}
                    className="block py-4 text-xs tracking-[0.2em] text-[#49362e] transition-colors hover:pl-2 hover:text-[#ad8170]"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

export default Navbar
