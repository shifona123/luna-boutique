
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  HiOutlineArrowRight,
} from 'react-icons/hi2'

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from 'framer-motion'

import ColorSelector from '../components/ColorSelector.jsx'
import ImageUploader from '../components/ImageUploader.jsx'
import MeasurementForm from '../components/MeasurementForm.jsx'
import SizeSelector from '../components/SizeSelector.jsx'

const CustomizeDress = () => {
  const shouldReduceMotion = useReducedMotion()

  const [referenceImage, setReferenceImage] = useState(null)
  const [submitted, setSubmitted] = useState(false)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    dressStyle: 'Anarkali Dress',
    fabric: 'Cotton',
    colour: '',
    neckline: 'Round Neck',
    sleeves: 'Three-quarter Sleeves',
    dressLength: '',
    fit: 'Regular Fit',
    waistDesign: 'Natural Waist',
    embroidery: 'Minimal',
    lining: 'Yes',
    closure: 'Back Zip',
    pockets: 'Yes',
    dupatta: 'Yes',
    bust: '',
    waistMeasurement: '',
    hip: '',
    shoulder: '',
    sleeveLength: '',
    customLength: '',
    standardSize: 'Custom Measurements',
    occasion: 'Casual Wear',
    deliveryDate: '',
    instructions: '',
  })

  // Scroll reveal animation
  const reveal = {
    initial: shouldReduceMotion
      ? false
      : { opacity: 0, y: 35 },
    whileInView: {
      opacity: 1,
      y: 0,
    },
    viewport: {
      once: true,
      amount: 0.15,
    },
    transition: {
      duration: shouldReduceMotion ? 0 : 0.7,
      ease: 'easeOut',
    },
  }

  // Stagger animation
  const staggerContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.15,
      },
    },
  }

  const staggerItem = {
    hidden: shouldReduceMotion
      ? false
      : { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.6,
        ease: 'easeOut',
      },
    },
  }

  const updateField = (event) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))

    setSubmitted(false)
  }

  const inputClass =
    'mt-2 w-full border border-[#e5dbd1] bg-white px-4 py-3 text-sm text-[#49382e] outline-none transition focus:border-[#98785f]'

  const labelClass =
    'block text-xs uppercase tracking-[0.13em] text-[#79685b]'

  const sectionHeading = (number, title, description) => (
    <div className="mb-7 flex items-start gap-4">
      <span className="font-serif text-3xl italic text-[#b39a83]">
        {number}
      </span>

      <div>
        <h2 className="font-serif text-2xl text-[#40352e] sm:text-3xl">
          {title}
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#8b7b70]">
          {description}
        </p>
      </div>
    </div>
  )

  // SUBMIT CUSTOM DRESS REQUEST TO MONGODB
  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      const response = await fetch(
        'https://luna-boutique.onrender.com/api/custom-requests',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            customer: formData.name,
            email: formData.email,
            phone: formData.phone,

            dressStyle: formData.dressStyle,
            fabric: formData.fabric,
            color: formData.colour,
            neckStyle: formData.neckline,
            sleeves: formData.sleeves,
            dressLength: formData.dressLength,
            fit: formData.fit,
            waistDesign: formData.waistDesign,
            embroidery: formData.embroidery,
            lining: formData.lining,
            closure: formData.closure,
            pockets: formData.pockets,
            dupatta: formData.dupatta,

            standardSize: formData.standardSize,

            measurements: {
              bust: formData.bust,
              waist: formData.waistMeasurement,
              hip: formData.hip,
              shoulder: formData.shoulder,
              sleeveLength: formData.sleeveLength,
              customLength: formData.customLength,
            },

            occasion: formData.occasion,
            deliveryDate: formData.deliveryDate,
            notes: formData.instructions,
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.message || 'Unable to submit your dress request.'
        )
      }

      setSubmitted(true)

      console.log(
        'Custom dress request saved successfully:',
        data.request
      )
    } catch (error) {
      console.error('Custom dress submission failed:', error)

      alert(
        error.message ||
        'Unable to save your dress request. Please try again.'
      )
    }
  }

  return (
    <main className="min-h-screen bg-[#fbf9f6] text-[#49382e]">

      {/* HERO SECTION */}
      <section className="relative flex min-h-[390px] items-center justify-center overflow-hidden bg-[#e9dfd4] px-5 py-20 text-center sm:min-h-[460px]">

        <motion.img
          src="https://plus.unsplash.com/premium_photo-1682141958807-ef18d7d7ee4b?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
          alt="Elegant dress inspiration"
          initial={shouldReduceMotion ? false : { scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 1.5,
            ease: 'easeOut',
          }}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-[#34261e]/55" />

        <motion.div
          className="relative z-10 mx-auto max-w-3xl text-white"
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, y: 40 }
          }
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: shouldReduceMotion ? 0 : 1,
            ease: 'easeOut',
          }}
        >
          <p className="mb-5 text-[10px] uppercase tracking-[0.35em] sm:text-xs">
            LUNA BOUTIQUE · MADE JUST FOR YOU
          </p>

          <h1 className="font-serif text-4xl leading-tight sm:text-6xl md:text-7xl">
            Your Dream Dress,
            <br />
            <span className="italic">
              Our Craftsmanship.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/85 sm:text-base">
            Design a dress that reflects your personality. Choose your
            style, fabric, details and measurements to create something
            uniquely yours.
          </p>

          <motion.a
            href="#dress-designer"
            whileHover={
              shouldReduceMotion ? {} : { scale: 1.05 }
            }
            whileTap={
              shouldReduceMotion ? {} : { scale: 0.97 }
            }
            className="mt-8 inline-flex items-center gap-3 border border-white/70 px-7 py-3 text-[10px] uppercase tracking-[0.2em] transition hover:bg-white hover:text-[#49382e]"
          >
            Start Your Design
            <HiOutlineArrowRight size={16} />
          </motion.a>
        </motion.div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 md:py-20">

        <motion.div
          className="grid gap-8 border-b border-[#e9dfd6] pb-12 md:grid-cols-3 md:gap-12"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div variants={staggerItem}>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#a18a75]">
              Your vision
            </p>

            <h2 className="mt-3 font-serif text-3xl leading-snug">
              Every detail tells your story.
            </h2>
          </motion.div>

          <motion.p
            variants={staggerItem}
            className="text-sm leading-8 text-[#817267]"
          >
            From the perfect neckline to delicate embroidery, personalise
            the details that make your outfit feel like you. Use the
            designer below to describe your preferred stitching style.
          </motion.p>

          <motion.div
            variants={staggerItem}
            className="flex flex-col justify-center gap-4 text-sm text-[#79685b]"
          >
            <p className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#a18a75]" />
              Choose your preferred design
            </p>

            <p className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#a18a75]" />
              Add your stitching reference
            </p>

            <p className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#a18a75]" />
              Enter your measurements
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* CUSTOM DRESS DESIGNER */}
      <section
        id="dress-designer"
        className="mx-auto max-w-7xl scroll-mt-24 px-5 pb-20 sm:px-8"
      >
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">

          {/* FORM */}
          <form onSubmit={handleSubmit} className="min-w-0">

            {/* FORM HEADING */}
            <motion.div
              className="mb-10"
              {...reveal}
            >
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#a18a75]">
                The design studio
              </p>

              <h2 className="mt-3 font-serif text-4xl sm:text-5xl">
                Custom Dress Designer
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#88786c]">
                Tell us about the dress you have in mind. Complete the
                details below and use the sample image upload to show
                your preferred stitching design.
              </p>
            </motion.div>

            {/* 01 PERSONAL DETAILS */}
            <motion.section
              className="border-t border-[#e8dfd6] py-9"
              {...reveal}
            >
              {sectionHeading(
                '01',
                'Your Details',
                'Basic information for your custom design request.'
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                <label className={labelClass}>
                  Full Name *
                  <input
                    required
                    name="name"
                    value={formData.name}
                    onChange={updateField}
                    placeholder="Enter your name"
                    className={inputClass}
                  />
                </label>

                <label className={labelClass}>
                  Email Address *
                  <input
                    required
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={updateField}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </label>

                <label className={labelClass}>
                  Phone Number
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={updateField}
                    placeholder="Enter phone number"
                    className={inputClass}
                  />
                </label>
              </div>
            </motion.section>

            {/* 02 DRESS STYLE */}
            <motion.section
              className="border-t border-[#e8dfd6] py-9"
              {...reveal}
            >
              {sectionHeading(
                '02',
                'Choose Your Silhouette',
                'Select the outfit style you would love to create.'
              )}

              <label className={labelClass}>
                Dress Style *
                <select
                  required
                  name="dressStyle"
                  value={formData.dressStyle}
                  onChange={updateField}
                  className={inputClass}
                >
                  <option>Anarkali Dress</option>
                  <option>Salwar Suit</option>
                  <option>Saree Blouse</option>
                  <option>Western Dress</option>
                  <option>Kurti</option>
                  <option>Lehenga</option>
                  <option>Gown</option>
                  <option>Kids Dress</option>
                  <option>Other Custom Outfit</option>
                </select>
              </label>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {[
                  {
                    name: 'Anarkali Dress',
                    image:
                      'https://images.unsplash.com/photo-1756483511246-12ae36997a1b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
                  },
                  {
                    name: 'Salwar Suit',
                    image:
                      'https://images.unsplash.com/photo-1603124552934-55ab47289722?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
                  },
                  {
                    name: 'Western Dress',
                    image:
                      'https://images.unsplash.com/photo-1710972200290-0ce9d1293e9e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
                  },
                ].map((style) => (
                  <motion.button
                    key={style.name}
                    type="button"
                    onClick={() =>
                      setFormData((previous) => ({
                        ...previous,
                        dressStyle: style.name,
                      }))
                    }
                    whileHover={
                      shouldReduceMotion
                        ? {}
                        : { y: -7, scale: 1.02 }
                    }
                    whileTap={
                      shouldReduceMotion
                        ? {}
                        : { scale: 0.97 }
                    }
                    className={`group overflow-hidden border text-left transition ${
                      formData.dressStyle === style.name
                        ? 'border-[#98785f] bg-[#f3ede6]'
                        : 'border-[#e8dfd6] bg-white hover:border-[#c5ac96]'
                    }`}
                  >
                    <img
                      src={style.image}
                      alt={style.name}
                      className="h-36 w-full object-cover transition duration-700 group-hover:scale-110 sm:h-48"
                    />

                    <span className="block px-3 py-3 text-xs tracking-wide">
                      {style.name}
                    </span>
                  </motion.button>
                ))}
              </div>
            </motion.section>

            {/* 03 FABRIC AND COLOUR */}
            <motion.section
              className="border-t border-[#e8dfd6] py-9"
              {...reveal}
            >
              {sectionHeading(
                '03',
                'Fabric & Colour',
                'Choose the fabric and colour that match your vision.'
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                <label className={labelClass}>
                  Preferred Fabric *
                  <select
                    required
                    name="fabric"
                    value={formData.fabric}
                    onChange={updateField}
                    className={inputClass}
                  >
                    <option>Cotton</option>
                    <option>Silk</option>
                    <option>Soft Silk</option>
                    <option>Georgette</option>
                    <option>Chiffon</option>
                    <option>Chanderi</option>
                    <option>Linen</option>
                    <option>Velvet</option>
                    <option>Satin</option>
                    <option>Organza</option>
                    <option>Not Sure - Need Guidance</option>
                  </select>
                </label>

                <label className={labelClass}>
                  Preferred Colour *
                  <input
                    required
                    type="text"
                    name="colour"
                    value={formData.colour}
                    onChange={updateField}
                    placeholder="e.g. Wine, Ivory, Sage Green"
                    className={inputClass}
                  />
                </label>
              </div>

              <div className="mt-6">
                <p className={labelClass}>Colour Inspiration</p>

                <div className="mt-4">
                  <ColorSelector
                    selectedColor={formData.colour}
                    onChange={(colour) => {
                      setFormData((previous) => ({
                        ...previous,
                        colour,
                      }))
                      setSubmitted(false)
                    }}
                    colors={[
                      { name: 'Ivory', value: '#e9dfce' },
                      { name: 'Dusty Rose', value: '#c58f91' },
                      { name: 'Sage', value: '#a5ad91' },
                      { name: 'Wine', value: '#713d4b' },
                      { name: 'Chocolate', value: '#604538' },
                      { name: 'Black', value: '#282624' },
                      { name: 'Lavender', value: '#c3b5d4' },
                      { name: 'Sky Blue', value: '#a9c8d9' },
                    ]}
                  />
                </div>
              </div>
            </motion.section>

            {/* 04 STITCHING DETAILS */}
            <motion.section
              className="border-t border-[#e8dfd6] py-9"
              {...reveal}
            >
              {sectionHeading(
                '04',
                'Stitching Details',
                'Personalise the neckline, sleeves, fit and finishing.'
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                <label className={labelClass}>
                  Neckline
                  <select
                    name="neckline"
                    value={formData.neckline}
                    onChange={updateField}
                    className={inputClass}
                  >
                    <option>Round Neck</option>
                    <option>V Neck</option>
                    <option>Square Neck</option>
                    <option>Boat Neck</option>
                    <option>Sweetheart Neck</option>
                    <option>High Neck</option>
                    <option>Collar Neck</option>
                    <option>As Per Reference Image</option>
                  </select>
                </label>

                <label className={labelClass}>
                  Sleeve Style
                  <select
                    name="sleeves"
                    value={formData.sleeves}
                    onChange={updateField}
                    className={inputClass}
                  >
                    <option>Sleeveless</option>
                    <option>Cap Sleeves</option>
                    <option>Short Sleeves</option>
                    <option>Elbow Sleeves</option>
                    <option>Three-quarter Sleeves</option>
                    <option>Full Sleeves</option>
                    <option>Puff Sleeves</option>
                    <option>Bell Sleeves</option>
                    <option>As Per Reference Image</option>
                  </select>
                </label>

                <label className={labelClass}>
                  Dress Length
                  <select
                    name="dressLength"
                    value={formData.dressLength}
                    onChange={updateField}
                    className={inputClass}
                  >
                    <option value="">Select Length</option>
                    <option>Short</option>
                    <option>Knee Length</option>
                    <option>Calf Length</option>
                    <option>Ankle Length</option>
                    <option>Floor Length</option>
                    <option>As Per Reference Image</option>
                  </select>
                </label>

                <label className={labelClass}>
                  Fit Preference
                  <select
                    name="fit"
                    value={formData.fit}
                    onChange={updateField}
                    className={inputClass}
                  >
                    <option>Regular Fit</option>
                    <option>Relaxed Fit</option>
                    <option>Fitted</option>
                    <option>Flared</option>
                    <option>A-Line</option>
                  </select>
                </label>

                <label className={labelClass}>
                  Waist Design
                  <select
                    name="waistDesign"
                    value={formData.waistDesign}
                    onChange={updateField}
                    className={inputClass}
                  >
                    <option>Natural Waist</option>
                    <option>High Waist</option>
                    <option>Empire Waist</option>
                    <option>Drawstring Waist</option>
                    <option>No Defined Waist</option>
                  </select>
                </label>

                <label className={labelClass}>
                  Embroidery & Work
                  <select
                    name="embroidery"
                    value={formData.embroidery}
                    onChange={updateField}
                    className={inputClass}
                  >
                    <option>Minimal</option>
                    <option>No Embroidery</option>
                    <option>Thread Work</option>
                    <option>Mirror Work</option>
                    <option>Bead Work</option>
                    <option>Sequin Work</option>
                    <option>Heavy Embroidery</option>
                  </select>
                </label>

                <label className={labelClass}>
                  Lining
                  <select
                    name="lining"
                    value={formData.lining}
                    onChange={updateField}
                    className={inputClass}
                  >
                    <option>Yes</option>
                    <option>No</option>
                    <option>Need Advice</option>
                  </select>
                </label>

                <label className={labelClass}>
                  Closure
                  <select
                    name="closure"
                    value={formData.closure}
                    onChange={updateField}
                    className={inputClass}
                  >
                    <option>Back Zip</option>
                    <option>Side Zip</option>
                    <option>Buttons</option>
                    <option>Hooks</option>
                    <option>Drawstring</option>
                    <option>As Per Design</option>
                  </select>
                </label>

                <label className={labelClass}>
                  Pockets
                  <select
                    name="pockets"
                    value={formData.pockets}
                    onChange={updateField}
                    className={inputClass}
                  >
                    <option>Yes</option>
                    <option>No</option>
                  </select>
                </label>

                <label className={labelClass}>
                  Dupatta / Extra Piece
                  <select
                    name="dupatta"
                    value={formData.dupatta}
                    onChange={updateField}
                    className={inputClass}
                  >
                    <option>Yes</option>
                    <option>No</option>
                    <option>Not Applicable</option>
                  </select>
                </label>
              </div>
            </motion.section>

            {/* 05 MEASUREMENTS */}
            <motion.section
              className="border-t border-[#e8dfd6] py-9"
              {...reveal}
            >
              {sectionHeading(
                '05',
                'Your Measurements',
                'Enter measurements in inches. For a perfect fit, measure carefully or consult a tailor.'
              )}

              <div>
                <p className={labelClass}>Standard Size</p>

                <div className="mt-2">
                  <SizeSelector
                    selectedSize={formData.standardSize}
                    onChange={(standardSize) => {
                      setFormData((previous) => ({
                        ...previous,
                        standardSize,
                      }))
                      setSubmitted(false)
                    }}
                    sizes={[
                      'Custom Measurements',
                      'XS',
                      'S',
                      'M',
                      'L',
                      'XL',
                      'XXL',
                      '3XL',
                    ]}
                  />
                </div>
              </div>

              <MeasurementForm
                measurements={{
                  bust: formData.bust,
                  waist: formData.waistMeasurement,
                  hip: formData.hip,
                  shoulder: formData.shoulder,
                  sleeve: formData.sleeveLength,
                  dressLength: formData.customLength,
                }}
                onChange={(measurements) => {
                  setFormData((previous) => ({
                    ...previous,
                    bust: measurements.bust,
                    waistMeasurement: measurements.waist,
                    hip: measurements.hip,
                    shoulder: measurements.shoulder,
                    sleeveLength: measurements.sleeve,
                    customLength: measurements.dressLength,
                  }))
                  setSubmitted(false)
                }}
              />

              <Link
                to="/measurement-guide"
                className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-[#98785f] underline underline-offset-4 hover:text-[#49382e]"
              >
                View Measurement Guide
                <HiOutlineArrowRight size={14} />
              </Link>

              <p className="mt-4 text-xs leading-6 text-[#9a8b7f]">
                Measurements are optional in this demo. Confirm the correct
                measurements with your tailor before stitching.
              </p>
            </motion.section>

            {/* 06 OCCASION AND DELIVERY */}
            <motion.section
              className="border-t border-[#e8dfd6] py-9"
              {...reveal}
            >
              {sectionHeading(
                '06',
                'Occasion & Delivery',
                'Tell us when and where you plan to wear your outfit.'
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                <label className={labelClass}>
                  Occasion
                  <select
                    name="occasion"
                    value={formData.occasion}
                    onChange={updateField}
                    className={inputClass}
                  >
                    <option>Casual Wear</option>
                    <option>College Wear</option>
                    <option>Office Wear</option>
                    <option>Wedding</option>
                    <option>Engagement</option>
                    <option>Festival</option>
                    <option>Party</option>
                    <option>Reception</option>
                    <option>Other Special Occasion</option>
                  </select>
                </label>

                <label className={labelClass}>
                  Preferred Delivery Date
                  <input
                    type="date"
                    name="deliveryDate"
                    min={new Date().toISOString().split('T')[0]}
                    value={formData.deliveryDate}
                    onChange={updateField}
                    className={inputClass}
                  />
                </label>
              </div>
            </motion.section>

            {/* 07 SAMPLE IMAGE UPLOAD */}
            <motion.section
              className="border-t border-[#e8dfd6] py-9"
              {...reveal}
            >
              {sectionHeading(
                '07',
                'Your Dream Dress',
                'Upload a sample image so you can refer to your preferred stitching design.'
              )}

              <ImageUploader
                onChange={(file) => {
                  if (!file) {
                    setReferenceImage(null)
                    setSubmitted(false)
                    return
                  }

                  if (!file.type.startsWith('image/')) {
                    alert('Please select an image file.')
                    return
                  }

                  if (file.size > 5 * 1024 * 1024) {
                    alert('Please choose an image smaller than 5 MB.')
                    return
                  }

                  const reader = new FileReader()

                  reader.onload = () => {
                    setReferenceImage(reader.result)
                    setSubmitted(false)
                  }

                  reader.readAsDataURL(file)
                }}
              />

              {referenceImage && (
                <motion.button
                  type="button"
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: 10 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  onClick={() => setReferenceImage(null)}
                  className="mt-4 text-xs text-[#98785f] underline underline-offset-4 hover:text-[#49382e]"
                >
                  Remove image and choose another
                </motion.button>
              )}

              <p className="mt-4 text-xs leading-6 text-[#95877b]">
                Upload a reference for the neckline, sleeves, embroidery,
                colour, fabric style, or the complete outfit. This preview
                stays in your current browser session and is not uploaded
                to an admin account.
              </p>
            </motion.section>

            {/* 08 SPECIAL INSTRUCTIONS */}
            <motion.section
              className="border-t border-[#e8dfd6] py-9"
              {...reveal}
            >
              {sectionHeading(
                '08',
                'Additional Instructions',
                'Share any other details you would like to include.'
              )}

              <label className={labelClass}>
                Design Notes
                <textarea
                  name="instructions"
                  rows="5"
                  value={formData.instructions}
                  onChange={updateField}
                  placeholder="Describe any special stitching, embroidery, fabric preferences, fitting requests, or other details..."
                  className={`${inputClass} resize-y leading-7`}
                />
              </label>
            </motion.section>

            {/* SUBMIT */}
            <motion.div
              className="border-t border-[#e8dfd6] pt-8"
              {...reveal}
            >
              <motion.button
                type="submit"
                whileHover={
                  shouldReduceMotion ? {} : { scale: 1.03 }
                }
                whileTap={
                  shouldReduceMotion ? {} : { scale: 0.97 }
                }
                className="flex w-full items-center justify-center gap-3 bg-[#49382e] px-7 py-4 text-xs uppercase tracking-[0.18em] text-white transition hover:bg-[#705744] sm:w-auto"
              >
                Save My Dress Design
                <HiOutlineArrowRight size={16} />
              </motion.button>

              <AnimatePresence>
                {submitted && (
                  <motion.div
                    role="status"
                    initial={
                      shouldReduceMotion
                        ? false
                        : { opacity: 0, y: 15, scale: 0.98 }
                    }
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      y: -10,
                    }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.4,
                    }}
                    className="mt-5 border border-[#d8c7b5] bg-[#f5efe8] p-5"
                  >
                    <h3 className="font-serif text-xl">
                      Your design form is complete!
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-[#79685b]">
                      Your custom dress request has been saved successfully!
                      Our boutique team can now view your design details in
                      the Admin Custom Requests section.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </form>

          {/* RIGHT SIDE DESIGN PANEL */}
          <motion.aside
            className="lg:sticky lg:top-28"
            {...reveal}
          >
            <div className="relative min-h-[400px] overflow-hidden bg-[#e6dbd0]">
              <motion.img
                src="https://images.unsplash.com/photo-1536866466683-719c280a6944?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                alt="Elegant dress inspiration for custom stitching"
                whileHover={
                  shouldReduceMotion ? {} : { scale: 1.06 }
                }
                transition={{ duration: 0.7 }}
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#30231c]/85 via-[#30231c]/10 to-transparent" />

              <div className="absolute bottom-0 left-0 p-7 text-white sm:p-9">
                <p className="text-[10px] uppercase tracking-[0.25em] text-white/80">
                  Designed around you
                </p>

                <h3 className="mt-3 font-serif text-4xl leading-tight">
                  Beautifully
                  <br />
                  <span className="italic">
                    made personal.
                  </span>
                </h3>

                <p className="mt-4 max-w-xs text-sm leading-7 text-white/85">
                  A thoughtful combination of your style, your measurements
                  and the little details you love.
                </p>
              </div>
            </div>

            <div className="mt-7 border border-[#e8dfd6] bg-white p-6 sm:p-7">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#a18a75]">
                The LUNA approach
              </p>

              <div className="mt-6 space-y-6">
                {[
                  {
                    number: '01',
                    title: 'Your Inspiration',
                    description:
                      'Share a sample image and explain the details you love.',
                  },
                  {
                    number: '02',
                    title: 'Your Measurements',
                    description:
                      'Add your measurements to describe your preferred fit.',
                  },
                  {
                    number: '03',
                    title: 'Your Finishing Touches',
                    description:
                      'Choose the fabric, colour, sleeves and neckline.',
                  },
                ].map((item) => (
                  <motion.div
                    key={item.number}
                    whileHover={
                      shouldReduceMotion ? {} : { x: 5 }
                    }
                    className="flex gap-4"
                  >
                    <span className="font-serif text-xl italic text-[#b39a83]">
                      {item.number}
                    </span>

                    <div>
                      <h4 className="font-serif text-lg">
                        {item.title}
                      </h4>

                      <p className="mt-1 text-xs leading-6 text-[#8b7b70]">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-7 border-t border-[#e8dfd6] pt-6">
                <p className="font-serif text-xl italic">
                  “A dress that feels like you.”
                </p>

                <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-[#a18a75]">
                  LUNA BOUTIQUE
                </p>
              </div>
            </div>

            <Link
              to="/shop"
              className="mt-5 flex items-center justify-between border border-[#d9cabc] px-5 py-4 text-xs uppercase tracking-[0.12em] transition hover:bg-[#f2ece4]"
            >
              Explore Our Collection
              <HiOutlineArrowRight size={16} />
            </Link>
          </motion.aside>
        </div>
      </section>
    </main>
  )
}

export default CustomizeDress
