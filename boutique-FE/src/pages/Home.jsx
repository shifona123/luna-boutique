
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { HiOutlineArrowRight, HiOutlineHeart } from 'react-icons/hi'
import Footer from '../components/Footer'

const products = [
  {
    id: 1,
    name: 'The Rose Midi Dress',
    price: '₹1,899',
    category: 'NEW ARRIVAL',
    image:
      'https://images.unsplash.com/photo-1776267034878-f880ea4fd82b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
  {
    id: 2,
    name: 'The Classic Evening Dress',
    price: '₹2,499',
    category: 'BESTSELLER',
    image:
      'https://images.unsplash.com/photo-1765871421513-452fe03d15cc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
  {
    id: 3,
    name: 'The Elegant White Dress',
    price: '₹1,699',
    category: 'JUST ARRIVED',
    image:
      'https://plus.unsplash.com/premium_photo-1669366529919-a042b8526986?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
  {
    id: 4,
    name: 'The Modern Occasion Dress',
    price: '₹2,199',
    category: 'CUSTOM FAVOURITE',
    image:
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=783&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
]

const Home = () => {
  const shouldReduceMotion = useReducedMotion()

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 35,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.8,
        ease: 'easeOut',
      },
    },
  }

  const stagger = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.15,
      },
    },
  }

  const imageReveal = {
    hidden: {
      opacity: 0,
      scale: shouldReduceMotion ? 1 : 1.08,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: shouldReduceMotion ? 0 : 1.2,
        ease: 'easeOut',
      },
    },
  }

  return (
    <main className="overflow-hidden bg-[#fcfaf7] text-[#49362e]">

      {/* Hero section */}
      <section className="grid min-h-[520px] md:min-h-[620px] md:grid-cols-2">

        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="flex flex-col justify-center px-7 py-14 md:px-16 lg:px-24"
        >
          <motion.p
            variants={fadeUp}
            className="mb-5 text-xs tracking-[0.35em] text-[#ad8170]"
          >
            MADE FOR YOUR MOMENTS
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="max-w-lg font-serif text-5xl leading-tight md:text-6xl lg:text-7xl"
          >
            Elegance in
            <span className="block italic text-[#ad8170]">
              Every Thread
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-md text-sm leading-7 text-stone-600"
          >
            Discover timeless dresses, beautiful silhouettes, and
            styles that feel uniquely you. Your next favourite outfit
            starts here.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap gap-3"
          >
            <motion.div whileHover={shouldReduceMotion ? {} : { y: -4 }}>
              <Link
                to="/shop"
                className="inline-flex items-center gap-3 bg-[#49362e] px-7 py-4 text-xs tracking-widest text-white transition-colors hover:bg-[#705346]"
              >
                SHOP COLLECTION
                <HiOutlineArrowRight size={17} />
              </Link>
            </motion.div>

            <motion.div whileHover={shouldReduceMotion ? {} : { y: -4 }}>
              <Link
                to="/customize-dress"
                className="border border-[#49362e] px-6 py-4 text-xs tracking-widest transition-colors hover:bg-[#49362e] hover:text-white"
              >
                CUSTOMIZE YOUR DRESS
              </Link>
            </motion.div>
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="mt-10 font-serif text-lg italic text-stone-500"
          >
            A little luxury, made for you.
          </motion.p>
        </motion.div>

        <motion.div
          variants={imageReveal}
          initial="hidden"
          animate="visible"
          className="group relative min-h-[420px] overflow-hidden md:min-h-full"
        >
          <motion.img
            initial={{ scale: shouldReduceMotion ? 1 : 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2, ease: 'easeOut' }}
            src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=90"
            alt="Elegant women's fashion collection"
            className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-1000 group-hover:scale-105"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7 }}
            className="absolute bottom-6 left-6 bg-[#fcfaf7]/90 px-6 py-4 md:bottom-10 md:left-10"
          >
            <p className="text-[10px] tracking-[0.3em]">
              THE NEW COLLECTION
            </p>
            <p className="mt-1 font-serif text-2xl italic">
              Made to be remembered
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Benefits strip */}
      <motion.section
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        className="grid grid-cols-1 border-y border-stone-200 py-5 text-center text-[10px] tracking-[0.2em] sm:grid-cols-3"
      >
        {[
          'THOUGHTFULLY SELECTED STYLES',
          'BEAUTY IN EVERY DETAIL',
          'MADE FOR YOUR UNIQUE STYLE',
        ].map((item, index) => (
          <motion.p
            key={item}
            variants={fadeUp}
            className={`py-2 ${index === 1 ? 'border-stone-200 sm:border-x' : ''}`}
          >
            {item}
          </motion.p>
        ))}
      </motion.section>

      {/* New arrivals */}
      <section className="px-5 py-16 md:px-12 md:py-24 lg:px-20">

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="mb-10 flex items-end justify-between"
        >
          <div>
            <motion.p
              variants={fadeUp}
              className="mb-3 text-[10px] tracking-[0.3em] text-[#ad8170]"
            >
              YOUR NEXT FAVOURITE
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="font-serif text-4xl md:text-5xl"
            >
              New Arrivals
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-3 text-sm text-stone-500"
            >
              Beautiful pieces to fall in love with.
            </motion.p>
          </div>

          <Link
            to="/shop"
            className="hidden items-center gap-2 border-b border-[#49362e] pb-2 text-xs tracking-widest transition-all hover:gap-4 sm:flex"
          >
            VIEW ALL
            <HiOutlineArrowRight size={16} />
          </Link>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-6"
        >
          {products.map((product) => (
            <motion.article
              key={product.id}
              variants={fadeUp}
              whileHover={shouldReduceMotion ? {} : { y: -7 }}
              className="group"
            >
              <div className="relative overflow-hidden bg-[#f0ebe5]">
                <Link to="/shop">
                  <motion.img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    whileHover={shouldReduceMotion ? {} : { scale: 1.07 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="aspect-[3/4] w-full object-cover"
                  />
                </Link>

                <span className="absolute left-2 top-2 bg-[#fcfaf7] px-2 py-2 text-[8px] tracking-widest sm:left-3 sm:top-3 sm:text-[9px]">
                  {product.category}
                </span>

                <motion.button
                  type="button"
                  aria-label={`Add ${product.name} to wishlist`}
                  whileTap={shouldReduceMotion ? {} : { scale: 0.85 }}
                  whileHover={shouldReduceMotion ? {} : { scale: 1.1 }}
                  className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 transition-colors hover:bg-[#49362e] hover:text-white sm:right-3 sm:top-3"
                >
                  <HiOutlineHeart size={19} />
                </motion.button>
              </div>

              <div className="pt-4">
                <h3 className="font-serif text-base sm:text-lg">
                  {product.name}
                </h3>

                <p className="mt-2 text-sm text-stone-600">
                  {product.price}
                </p>

                <Link
                  to="/shop"
                  className="mt-3 inline-block border-b border-stone-300 pb-1 text-[10px] tracking-widest transition-colors hover:border-[#49362e]"
                >
                  DISCOVER MORE
                </Link>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <div className="mt-10 text-center sm:hidden">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 border-b border-[#49362e] pb-2 text-xs tracking-widest"
          >
            VIEW ALL PRODUCTS
            <HiOutlineArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Custom dress section */}
      <section className="grid bg-[#eee4dc] md:grid-cols-2">

        <motion.div
          initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="min-h-[350px] overflow-hidden md:min-h-[500px]"
        >
          <motion.img
            src="https://images.unsplash.com/photo-1594552072238-b8a33785b261?auto=format&fit=crop&w=1100&q=85"
            alt="Elegant dress inspiration"
            loading="lazy"
            whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
            transition={{ duration: 0.7 }}
            className="h-full w-full object-cover"
          />
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col items-start justify-center px-7 py-14 md:px-14 lg:px-20"
        >
          <motion.p
            variants={fadeUp}
            className="text-[10px] tracking-[0.3em] text-[#ad8170]"
          >
            YOUR VISION, YOUR DRESS
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="mt-5 font-serif text-4xl leading-tight md:text-5xl"
          >
            Designed by you.
            <span className="block italic">Made for you.</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-md text-sm leading-7 text-stone-600"
          >
            Dreaming of a dress that feels truly yours? Explore
            your style, choose your details, and begin creating
            your own unique look.
          </motion.p>

          <motion.div variants={fadeUp}>
            <motion.div
              whileHover={shouldReduceMotion ? {} : { y: -4 }}
            >
              <Link
                to="/customize-dress"
                className="mt-8 inline-flex items-center gap-3 bg-[#49362e] px-7 py-4 text-xs tracking-widest text-white transition-colors hover:bg-[#705346]"
              >
                CREATE YOUR DRESS
                <HiOutlineArrowRight size={17} />
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Footer message */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        variants={stagger}
        className="px-5 py-16 text-center md:py-20"
      >
        <motion.p
          variants={fadeUp}
          className="text-[10px] tracking-[0.3em] text-[#ad8170]"
        >
          WELCOME TO LUNA
        </motion.p>

        <motion.h2
          variants={fadeUp}
          className="mt-4 font-serif text-3xl italic md:text-4xl"
        >
          Find the pieces that feel like you.
        </motion.h2>

        <motion.div variants={fadeUp}>
          <Link
            to="/shop"
            className="mt-6 inline-block border-b border-[#49362e] pb-2 text-xs tracking-widest transition-all hover:tracking-[0.2em]"
          >
            EXPLORE THE COLLECTION
          </Link>
        </motion.div>
      </motion.section>

    </main>
  )
}

export default Home
