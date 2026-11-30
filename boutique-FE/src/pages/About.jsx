
import { Link } from 'react-router-dom'
import { HiOutlineArrowRight } from 'react-icons/hi'
import {
  motion,
  useReducedMotion,
} from 'framer-motion'

const About = () => {
  const reduceMotion = useReducedMotion()

  // Reusable animation settings
  const fadeUp = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 45 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  }

  const slideLeft = {
    hidden: { opacity: 0, x: reduceMotion ? 0 : -90 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 1, ease: [0.22, 1, 0.36, 1] },
    },
  }

  const slideRight = {
    hidden: { opacity: 0, x: reduceMotion ? 0 : 90 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 1, ease: [0.22, 1, 0.36, 1] },
    },
  }

  const stagger = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.18,
      },
    },
  }

  const reveal = {
    initial: { opacity: 0, y: 35 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
  }

  const imageReveal = {
    initial: {
      opacity: 0,
      scale: reduceMotion ? 1 : 0.88,
      y: reduceMotion ? 0 : 35,
    },
    whileInView: {
      opacity: 1,
      scale: 1,
      y: 0,
    },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] },
  }

  const values = [
    {
      number: '01',
      title: 'Timeless Elegance',
      description:
        'Beautiful styles that move beyond fleeting trends and help you build a wardrobe you love.',
    },
  {
      number: '02',
      title: 'Thoughtful Choices',
      description:
        'Collections selected with an eye for colour, design and details that make an outfit special.',
    },
    {
      number: '03',
      title: 'Personal Expression',
      description:
        'Fashion that gives you the freedom to embrace your individuality and feel like yourself.',
    },
  ]

  return (
    <main className="overflow-hidden bg-[#fcfaf7] text-[#51443b]">

      {/* FOUNDER EDITORIAL HERO */}
      <section className="relative isolate min-h-[480px] overflow-hidden bg-[#bcb2a4] px-5 py-12 sm:min-h-[580px] md:min-h-[680px] md:px-12">

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 -z-10 bg-gradient-to-br from-[#d5ccc0] via-[#bcb2a4] to-[#a99c8c]"
        />

        {/* Three editorial images */}
        <div className="relative mx-auto mt-12 grid max-w-6xl grid-cols-3 items-center gap-3 sm:gap-6 md:mt-16 md:gap-12">

          <motion.div
            variants={slideLeft}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="mt-12 overflow-hidden md:mt-16"
          >
            <motion.img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=700&auto=format&fit=crop"
              alt="Fashion editorial portrait"
              className="h-[180px] w-full object-cover grayscale sm:h-[240px] md:h-[330px]"
              whileHover={reduceMotion ? {} : { scale: 1.06 }}
              transition={{ duration: 0.8 }}
            />
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : 80,
              scale: reduceMotion ? 1 : 0.9,
            }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <motion.img
              src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=900&auto=format&fit=crop"
              alt="Elegant fashion portrait"
              className="h-[240px] w-full object-cover object-center sm:h-[320px] md:h-[420px]"
              whileHover={reduceMotion ? {} : { scale: 1.05 }}
              transition={{ duration: 0.8 }}
            />
          </motion.div>

          <motion.div
            variants={slideRight}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.45 }}
            className="mt-12 overflow-hidden md:mt-16"
          >
            <motion.img
              src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=700&auto=format&fit=crop"
              alt="Fashion portrait in a classic style"
              className="h-[180px] w-full object-cover grayscale sm:h-[240px] md:h-[330px]"
              whileHover={reduceMotion ? {} : { scale: 1.06 }}
              transition={{ duration: 0.8 }}
            />
          </motion.div>

          {/* Overlapping typography */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="pointer-events-none absolute inset-x-0 top-[-32px] z-10 text-center sm:top-[-45px]"
          >
            <motion.h1
              variants={fadeUp}
              className="font-serif text-[clamp(3.4rem,10vw,8rem)] leading-[0.85] tracking-[-0.065em] text-[#fffaf2]/95"
            >
              Meet the
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-24 font-serif text-[clamp(3rem,9vw,7rem)] italic leading-none tracking-[-0.06em] text-[#fffaf2]/95 sm:mt-32 md:mt-48"
            >
              Founder
            </motion.p>
          </motion.div>
        </div>

        <motion.p
          initial={{ opacity: 0, x: reduceMotion ? 0 : -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="absolute bottom-5 left-5 font-serif text-sm italic text-white/90 md:bottom-8 md:left-12 md:text-base"
        >
          The story behind LUNA.
        </motion.p>

        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 1 }}
          className="absolute bottom-6 right-5 text-[9px] tracking-[0.3em] text-white/80 md:right-12"
        >
          EST. WITH LOVE
        </motion.span>
      </section>

      {/* BRAND STORY */}
      <section className="px-6 py-16 md:px-14 md:py-24">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 md:gap-20"
        >

          <motion.div variants={slideLeft}>
            <p className="font-serif text-2xl leading-snug sm:text-3xl md:text-4xl">
              Materials and soul.
              <br />
              Design and expression.
              <br />
              Beauty in every detail.
            </p>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-md text-sm leading-7 text-[#84766b]"
            >
              At LUNA Boutique, fashion is a personal expression of
              who you are. We believe the clothes you choose should
              make you feel confident, comfortable and beautifully
              yourself.
            </motion.p>
          </motion.div>

          <motion.div variants={slideRight} className="md:pt-2">
            <p className="text-sm leading-7 text-[#84766b]">
              Our collections bring together graceful traditional
              wear and contemporary styles, thoughtfully selected
              for different moods, moments and occasions.
            </p>

            <p className="mt-4 text-sm leading-7 text-[#84766b]">
              From everyday favourites to outfits for celebrations,
              our vision is to make finding your style feel effortless.
              Each piece is an opportunity to express your individuality.
            </p>

            <Link
              to="/shop"
              className="group mt-7 inline-flex items-center gap-3 border-b border-[#ad8170] pb-2 text-[10px] tracking-[0.2em] transition hover:text-[#ad8170]"
            >
              DISCOVER LUNA
              <HiOutlineArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* OUR MISSION */}
      <section className="px-5 py-12 sm:px-8 md:px-14 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2 md:gap-20">

          {/* Asymmetric photographs */}
          <div className="relative mx-auto min-h-[390px] w-full max-w-[510px] sm:min-h-[460px]">

            <motion.div
              initial={{ scaleX: reduceMotion ? 1 : 0, opacity: 0 }}
              whileInView={{ scaleX: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-0 top-0 h-[320px] w-[72%] origin-left bg-[#e9e1d8]"
            />

            <motion.div
              {...imageReveal}
              className="absolute left-0 top-0 h-[320px] w-[72%] overflow-hidden sm:h-[370px]"
            >
              <motion.img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&auto=format&fit=crop"
                alt="Curated fashion and clothing details"
                loading="lazy"
                className="h-full w-full object-cover"
                whileHover={reduceMotion ? {} : { scale: 1.07 }}
                transition={{ duration: 0.8 }}
              />
            </motion.div>

            <motion.div
              initial={{
                opacity: 0,
                x: reduceMotion ? 0 : 65,
                y: reduceMotion ? 0 : 45,
                rotate: reduceMotion ? 0 : 5,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
                y: 0,
                rotate: 0,
              }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-0 right-0 z-10 h-[210px] w-[66%] overflow-hidden border-[7px] border-[#fcfaf7] sm:h-[270px] sm:border-[10px]"
            >
              <motion.img
                src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900&auto=format&fit=crop"
                alt="Fashion portrait"
                loading="lazy"
                className="h-full w-full object-cover"
                whileHover={reduceMotion ? {} : { scale: 1.07 }}
                transition={{ duration: 0.8 }}
              />
            </motion.div>
          </div>

          {/* Mission text */}
          <motion.div
            variants={slideRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="max-w-lg"
          >
            <p className="text-[10px] tracking-[0.35em] text-[#ad8170]">
              WHAT GUIDES US
            </p>

            <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">
              Our Mission
            </h2>

            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-5 h-px w-14 origin-left bg-[#ad8170]"
            />

            <p className="mt-6 text-sm leading-7 text-[#84766b]">
              Our mission is to celebrate personal style through
              carefully selected fashion that feels timeless,
              expressive and comfortable to wear.
            </p>

            <p className="mt-4 text-sm leading-7 text-[#84766b]">
              We want every customer to discover pieces that reflect
              their personality, create beautiful memories and bring
              confidence to every occasion.
            </p>

            <p className="mt-7 font-serif text-xl italic text-[#ad8170]">
              Your style. Your story.
            </p>
          </motion.div>
        </div>
      </section>

      {/* BRAND VALUES */}
      <section className="bg-[#f1e9e0] px-5 py-16 md:px-12 md:py-24">
        <div className="mx-auto max-w-7xl">

          <motion.div
            {...reveal}
            className="mb-10 text-center md:mb-14"
          >
            <p className="text-[10px] tracking-[0.35em] text-[#ad8170]">
              THE LUNA PHILOSOPHY
            </p>

            <h2 className="mt-4 font-serif text-3xl sm:text-4xl md:text-5xl">
              A Feeling, Not Just Fashion
            </h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid gap-10 sm:grid-cols-2 md:grid-cols-3"
          >
            {values.map((value) => (
              <motion.article
                key={value.number}
                variants={fadeUp}
                whileHover={reduceMotion ? {} : { y: -9 }}
                transition={{ duration: 0.3 }}
                className="group border-t border-[#cbb9a9] pt-5"
              >
                <motion.p
                  whileHover={reduceMotion ? {} : { x: 8 }}
                  className="font-serif text-3xl italic text-[#b39a86]"
                >
                  {value.number}
                </motion.p>

                <h3 className="mt-4 font-serif text-xl">
                  {value.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#84766b]">
                  {value.description}
                </p>

                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="mt-6 h-px w-10 origin-left bg-[#ad8170] group-hover:w-16 transition-all duration-500"
                />
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* EDITORIAL CLOSING */}
      <section className="px-5 py-20 text-center md:py-28">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.p
            variants={fadeUp}
            className="text-[10px] tracking-[0.4em] text-[#ad8170]"
          >
            A LITTLE LUNA MAGIC
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="mx-auto mt-5 max-w-3xl font-serif text-4xl leading-tight sm:text-5xl md:text-7xl"
          >
            Find the pieces
            <br />
            <span className="italic">that feel like you.</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-md text-sm leading-7 text-[#84766b]"
          >
            Explore our collections and discover something beautiful
            for your wardrobe.
          </motion.p>

          <motion.div variants={fadeUp}>
            <Link
              to="/shop"
              className="group mt-8 inline-flex items-center gap-4 bg-[#493e35] px-8 py-4 text-[10px] tracking-[0.2em] text-white transition hover:bg-[#ad8170]"
            >
              EXPLORE THE COLLECTION
              <HiOutlineArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </motion.div>
      </section>

    </main>
  )
}

export default About
