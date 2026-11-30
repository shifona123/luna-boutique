
import {
  HiOutlineHeart,
  HiHeart,
  HiOutlineShoppingBag,
} from 'react-icons/hi2'

import { motion, useReducedMotion } from 'framer-motion'

const ProductCard = ({
  product = {},
  onAddToCart = () => {},
  onToggleWishlist = () => {},
  isWishlisted = false,
}) => {
  const shouldReduceMotion = useReducedMotion()

  const name = product.name || product.title || 'Elegant Dress'
  const price = Number(product.price) || 0

  const cardAnimation = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 35 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.6, ease: 'easeOut' },
      }

  return (
    <motion.article
      className="group"
      {...cardAnimation}
      whileHover={shouldReduceMotion ? undefined : { y: -6 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      {/* Product Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-[#f5f0e9]">
        <motion.img
          src={
            product.image ||
            'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80'
          }
          alt={name}
          loading="lazy"
          className="h-full w-full object-cover"
          whileHover={shouldReduceMotion ? undefined : { scale: 1.08 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        />

        {/* Wishlist Button */}
        <motion.button
          type="button"
          onClick={() => onToggleWishlist(product)}
          aria-label={
            isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'
          }
          aria-pressed={isWishlisted}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.8 }}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.1 }}
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#49382e] shadow-sm transition-colors hover:bg-[#49382e] hover:text-white"
        >
          <motion.span
            key={isWishlisted ? 'liked' : 'unliked'}
            initial={shouldReduceMotion ? false : { scale: 0.5 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.2 }}
          >
            {isWishlisted ? (
              <HiHeart size={20} />
            ) : (
              <HiOutlineHeart size={20} />
            )}
          </motion.span>
        </motion.button>

        {/* Product Badge */}
        {product.badge && (
          <span className="absolute left-3 top-3 bg-white px-3 py-2 text-[9px] uppercase tracking-[0.15em] text-[#49382e]">
            {product.badge}
          </span>
        )}
      </div>

      {/* Product Information */}
      <div className="pt-4">
        <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-[#98785f]">
          {product.category || 'LUNA COLLECTION'}
        </p>

        <h3 className="font-serif text-lg text-[#49382e]">
          {name}
        </h3>

        <p className="mt-2 text-sm font-medium text-[#49382e]">
          ₹{price.toLocaleString('en-IN')}
        </p>

        {/* Add to Bag Button */}
        <motion.button
          type="button"
          onClick={() => onAddToCart(product)}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
          className="mt-4 flex w-full items-center justify-center gap-2 border border-[#49382e] px-3 py-3 text-[10px] uppercase tracking-[0.15em] text-[#49382e] transition-colors hover:bg-[#49382e] hover:text-white"
        >
          <HiOutlineShoppingBag size={17} />
          Add to Bag
        </motion.button>
      </div>
    </motion.article>
  )
}

export default ProductCard
