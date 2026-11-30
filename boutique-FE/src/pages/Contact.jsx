
import { Link } from 'react-router-dom'
import {
  HiOutlineEnvelope,
  HiOutlinePhone,
  HiOutlineMapPin,
  HiOutlineArrowRight,
  HiOutlineSparkles,
} from 'react-icons/hi2'
import { motion, useReducedMotion } from 'framer-motion'

const galleryImages = [
  {
    name: 'Elegant Sarees',
    image:
      'https://images.unsplash.com/photo-1778882482268-048b110b2d13?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
  {
    name: 'Anarkali Collection',
    image:
      'https://images.unsplash.com/photo-1725192760254-1a22250c01eb?q=80&w=626&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
  {
    name: 'Modern Ethnic Wear',
    image:
      'https://images.unsplash.com/photo-1763971922552-fa9cbe06db7a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
  {
    name: 'Festive Looks',
    image:
      'https://images.unsplash.com/photo-1571587289339-cb7da03fb5a6?q=80&w=1025&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
  {
    name: 'Timeless Style',
    image:
      'https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?auto=format&fit=crop&w=650&q=85',
  },
]

const Contact = () => {
  const reduceMotion = useReducedMotion()

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 40,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

  const slideLeft = {
    hidden: {
      opacity: 0,
      x: reduceMotion ? 0 : -80,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 1,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

  const slideRight = {
    hidden: {
      opacity: 0,
      x: reduceMotion ? 0 : 80,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 1,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

  const stagger = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.15,
      },
    },
  }

  const scrollReveal = {
    initial: {
      opacity: 0,
      y: reduceMotion ? 0 : 40,
    },
    whileInView: {
      opacity: 1,
      y: 0,
    },
    viewport: {
      once: true,
      amount: 0.2,
    },
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  }

  const contactDetails = [
    {
      icon: HiOutlineEnvelope,
      label: 'WRITE TO US',
      value: 'hello@lunaboutique.com',
    },
    {
      icon: HiOutlinePhone,
      label: 'CALL US',
      value: '+91 XXXXX XXXXX',
    },
    {
      icon: HiOutlineMapPin,
      label: 'FIND OUR BOUTIQUE',
      value: 'Your City, India',
    },
  ]

  return (
    <main className="overflow-hidden bg-[#fcfaf7] text-[#493e35]">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#eee5dc] px-5 py-20 text-center sm:py-24 md:py-28">

        <motion.span
          initial={{ opacity: 0, rotate: -20, scale: 0.7 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          transition={{ duration: 1.1 }}
          className="absolute left-8 top-8 hidden font-serif text-5xl italic text-[#cdb7a5]/50 md:block"
        >
          L.
        </motion.span>

        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          <motion.p
            variants={fadeUp}
            className="text-[10px] tracking-[0.4em] text-[#ad8170]"
          >
            WE ARE HERE FOR YOU
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="mt-5 font-serif text-5xl sm:text-6xl md:text-8xl"
          >
            Let's Talk<span className="text-[#ad8170]">.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#796b60] sm:text-base"
          >
            Every beautiful outfit begins with an idea.
            Tell us yours, and let's make something special together.
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mx-auto mt-8 h-px w-16 origin-center bg-[#ad8170]"
          />

          <motion.p
            variants={fadeUp}
            className="mt-5 text-[9px] tracking-[0.3em] text-[#8c7b6e]"
          >
            PERSONAL STYLING · COLLECTIONS · CUSTOM DESIGNS
          </motion.p>
        </motion.div>
      </section>

      {/* INQUIRY SECTION */}
      <section className="px-4 py-16 sm:px-8 md:px-12 md:py-24">
        <div className="mx-auto grid max-w-7xl items-stretch gap-8 lg:grid-cols-2 lg:gap-12">

          {/* LARGE FASHION IMAGE */}
          <motion.div
            variants={slideLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="group relative min-h-[450px] overflow-hidden bg-[#e8ded4] sm:min-h-[600px]"
          >
            <motion.img
              initial={{
                scale: reduceMotion ? 1 : 1.15,
              }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1200&q=90"
              alt="Elegant boutique fashion collection"
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#241b16]/75 via-transparent to-transparent" />

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="absolute bottom-0 left-0 p-7 text-white sm:p-10 md:p-12"
            >
              <motion.p
                variants={fadeUp}
                className="text-[10px] tracking-[0.35em] text-[#ead1bf]"
              >
                YOUR STYLE, YOUR STORY
              </motion.p>

              <motion.h2
                variants={fadeUp}
                className="mt-4 max-w-md font-serif text-4xl leading-tight sm:text-5xl md:text-6xl"
              >
                Made to feel
                <br />
                beautifully you.
              </motion.h2>

              <motion.p
                variants={fadeUp}
                className="mt-5 max-w-sm text-sm leading-7 text-white/80"
              >
                Looking for the perfect outfit or dreaming of a
                custom design? We would love to help.
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="mt-7 flex items-center gap-3 text-[10px] tracking-[0.25em]"
              >
                <span className="h-px w-10 bg-[#d9b9a3]" />
                THE LUNA EXPERIENCE
              </motion.div>
            </motion.div>
          </motion.div>

          {/* INQUIRY FORM - UI ONLY */}
          <motion.div
            variants={slideRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col justify-center border border-[#e8ded4] bg-white p-6 sm:p-9 md:p-12 lg:p-10 xl:p-14"
          >

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.div
                variants={fadeUp}
                className="flex items-center gap-2 text-[#ad8170]"
              >
                <HiOutlineSparkles className="text-lg" />
                <p className="text-[10px] tracking-[0.3em]">
                  WE WOULD LOVE TO HEAR FROM YOU
                </p>
              </motion.div>

              <motion.h2
                variants={fadeUp}
                className="mt-5 font-serif text-4xl sm:text-5xl"
              >
                Make an inquiry<span className="text-[#ad8170]">.</span>
              </motion.h2>

              <motion.p
                variants={fadeUp}
                className="mt-4 text-sm leading-7 text-[#84766b]"
              >
                Share your questions, outfit ideas, or special
                requests. Our team will be ready to assist you
                once the form is connected.
              </motion.p>

              <motion.form
                variants={stagger}
                onSubmit={(event) => event.preventDefault()}
                className="mt-9 space-y-6"
              >
                <motion.div
                  variants={fadeUp}
                  className="grid gap-6 sm:grid-cols-2"
                >
                  <div>
                    <label htmlFor="inquiry-name" className="mb-2 block text-xs">
                      Full Name
                    </label>
                    <input
                      id="inquiry-name"
                      name="name"
                      type="text"
                      placeholder="Your name"
                      className="w-full border-b border-[#ded3c9] bg-transparent px-0 py-3 text-sm outline-none transition placeholder:text-[#b5a89d] focus:border-[#ad8170]"
                    />
                  </div>

                  <div>
                    <label htmlFor="inquiry-email" className="mb-2 block text-xs">
                      Email Address
                    </label>
                    <input
                      id="inquiry-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      className="w-full border-b border-[#ded3c9] bg-transparent px-0 py-3 text-sm outline-none transition placeholder:text-[#b5a89d] focus:border-[#ad8170]"
                    />
                  </div>
                </motion.div>

                <motion.div variants={fadeUp}>
                  <label htmlFor="inquiry-type" className="mb-2 block text-xs">
                    What can we help you with?
                  </label>
                  <select
                    id="inquiry-type"
                    name="inquiryType"
                    defaultValue=""
                    className="w-full border-b border-[#ded3c9] bg-transparent px-0 py-3 text-sm outline-none focus:border-[#ad8170]"
                  >
                    <option value="" disabled>
                      Select an inquiry
                    </option>
                    <option>Product Enquiry</option>
                    <option>Order Enquiry</option>
                    <option>Custom Dress Design</option>
                    <option>Size and Styling Advice</option>
                    <option>Returns and Exchanges</option>
                    <option>Other</option>
                  </select>
                </motion.div>

                <motion.div variants={fadeUp}>
                  <label htmlFor="inquiry-order" className="mb-2 block text-xs">
                    Order Number <span className="text-[#a89a8e]">(Optional)</span>
                  </label>
                  <input
                    id="inquiry-order"
                    name="orderNumber"
                    type="text"
                    placeholder="Enter your order number"
                    className="w-full border-b border-[#ded3c9] bg-transparent px-0 py-3 text-sm outline-none transition placeholder:text-[#b5a89d] focus:border-[#ad8170]"
                  />
                </motion.div>

                <motion.div variants={fadeUp}>
                  <label htmlFor="inquiry-message" className="mb-2 block text-xs">
                    Your Message
                  </label>
                  <textarea
                    id="inquiry-message"
                    name="message"
                    rows={4}
                    placeholder="Tell us what you have in mind..."
                    className="w-full resize-y border-b border-[#ded3c9] bg-transparent px-0 py-3 text-sm outline-none transition placeholder:text-[#b5a89d] focus:border-[#ad8170]"
                  />
                </motion.div>

                <motion.div variants={fadeUp}>
                  <motion.button
                    type="button"
                    whileHover={reduceMotion ? {} : { scale: 1.03 }}
                    whileTap={reduceMotion ? {} : { scale: 0.97 }}
                    className="group inline-flex w-full items-center justify-center gap-4 bg-[#493e35] px-6 py-4 text-[10px] tracking-[0.22em] text-white transition duration-300 hover:bg-[#ad8170] sm:w-auto"
                  >
                    SUBMIT INQUIRY
                    <HiOutlineArrowRight className="text-base transition-transform group-hover:translate-x-1" />
                  </motion.button>
                </motion.div>

                <motion.p
                  variants={fadeUp}
                  className="text-[11px] leading-5 text-[#a19488]"
                >
                  Inquiry submission will be enabled when the admin
                  system is connected.
                </motion.p>
              </motion.form>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CONTACT DETAILS */}
      <section className="border-y border-[#e8ded4] bg-[#f4eee7] px-5 py-10 sm:px-8">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-3"
        >
          {contactDetails.map((detail) => {
            const Icon = detail.icon

            return (
              <motion.div
                key={detail.label}
                variants={fadeUp}
                whileHover={reduceMotion ? {} : { y: -6 }}
                className="flex items-center justify-center gap-4 sm:justify-start"
              >
                <Icon className="shrink-0 text-2xl text-[#ad8170]" />
                <div>
                  <p className="text-[9px] tracking-[0.2em] text-[#9b897b]">
                    {detail.label}
                  </p>
                  <p className="mt-1 font-serif text-base">
                    {detail.value}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </section>

      {/* FASHION GALLERY */}
      <section className="py-16 md:py-24">
        <motion.div
          {...scrollReveal}
          className="px-5 text-center sm:px-8"
        >
          <p className="text-[10px] tracking-[0.35em] text-[#ad8170]">
            A LITTLE LUNA INSPIRATION
          </p>

          <h2 className="mt-4 font-serif text-4xl sm:text-5xl md:text-6xl">
            Styles you'll fall for
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#84766b]">
            From timeless traditional wear to modern statement
            pieces, find the look that feels like you.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 1 }}
          className="gallery-marquee mt-10 overflow-hidden md:mt-14"
        >
          <div className="gallery-track flex w-max gap-4 px-2">
            {[...galleryImages, ...galleryImages].map((item, index) => (
              <Link
                to="/shop"
                key={`${item.name}-${index}`}
                aria-label={`Explore ${item.name}`}
                className="group w-[230px] shrink-0 sm:w-[280px] md:w-[320px]"
              >
                <div className="relative h-[320px] overflow-hidden bg-[#eee5dc] sm:h-[390px] md:h-[440px]">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

                  <div className="absolute bottom-0 left-0 flex w-full items-end justify-between p-5 text-white">
                    <div>
                      <p className="text-[9px] tracking-[0.25em] text-white/75">
                        DISCOVER LUNA
                      </p>
                      <h3 className="mt-2 font-serif text-2xl">
                        {item.name}
                      </h3>
                    </div>

                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/60 transition group-hover:bg-white group-hover:text-[#493e35]">
                      <HiOutlineArrowRight />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </motion.div>

        <motion.div
          {...scrollReveal}
          className="mt-10 text-center"
        >
          <Link
            to="/shop"
            className="inline-flex items-center gap-3 border-b border-[#ad8170] pb-2 text-[10px] tracking-[0.22em] transition hover:text-[#ad8170]"
          >
            SHOP THE COLLECTION
            <HiOutlineArrowRight />
          </Link>
        </motion.div>
      </section>

      {/* CLOSING BANNER */}
      <section className="overflow-hidden bg-[#eae1d7] px-5 py-16 text-center sm:py-20 md:py-24">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.p
            variants={fadeUp}
            className="text-[10px] tracking-[0.35em] text-[#ad8170]"
          >
            YOUR STYLE JOURNEY STARTS HERE
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="mx-auto mt-5 max-w-3xl font-serif text-4xl leading-tight sm:text-5xl md:text-7xl"
          >
            Beautifully dressed.
            <br />
            <span className="italic text-[#ad8170]">Uniquely you.</span>
          </motion.h2>

          <motion.div variants={fadeUp}>
            <Link
              to="/shop"
              className="mt-8 inline-flex items-center gap-4 bg-[#493e35] px-7 py-4 text-[10px] tracking-[0.2em] text-white transition hover:bg-[#ad8170]"
            >
              EXPLORE LUNA
              <HiOutlineArrowRight />
            </Link>
          </motion.div>
        </motion.div>
      </section>

    </main>
  )
}

export default Contact
