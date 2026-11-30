
import { Link } from 'react-router-dom'
import {
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineLocationMarker,
  HiOutlineArrowUp,
} from 'react-icons/hi'
import {
  FaInstagram,
  FaFacebookF,
  FaPinterestP,
  FaWhatsapp,
} from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="relative mt-10 overflow-hidden border-t border-[#e7ddd5] bg-[#f5eee7] text-[#49362e]">

      {/* Blurred boutique name */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-10 -translate-x-1/2 select-none whitespace-nowrap font-serif text-[20vw] font-bold tracking-widest text-[#49362e]/[0.06] blur-[3px]"
      >
        LUNA
      </div>

      {/* Footer content */}
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 pb-12 pt-20 sm:grid-cols-2 md:px-12 lg:grid-cols-4 lg:gap-10 lg:pt-28">

        {/* Brand */}
        <div>
          <Link to="/" className="inline-block">
            <h2 className="font-serif text-4xl tracking-[0.2em]">
              LUNA
            </h2>
            <p className="mt-1 text-[10px] tracking-[0.5em] text-[#ad8170]">
              B O U T I Q U E
            </p>
          </Link>

          <p className="mt-6 max-w-xs text-sm leading-7 text-stone-600">
            Discover timeless fashion, elegant dresses, and
            thoughtfully selected styles made to celebrate you.
            Find something beautiful for every moment with Luna.
          </p>

          <div className="mt-6 flex items-center gap-4">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d8c8bc] transition hover:bg-[#49362e] hover:text-white"
            >
              <FaInstagram size={17} />
            </a>

            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d8c8bc] transition hover:bg-[#49362e] hover:text-white"
            >
              <FaFacebookF size={15} />
            </a>

            <a
              href="https://www.pinterest.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Pinterest"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d8c8bc] transition hover:bg-[#49362e] hover:text-white"
            >
              <FaPinterestP size={16} />
            </a>

            <a
              href="https://www.whatsapp.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d8c8bc] transition hover:bg-[#49362e] hover:text-white"
            >
              <FaWhatsapp size={17} />
            </a>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="text-xs font-semibold tracking-[0.2em]">
            QUICK LINKS
          </h3>

          <ul className="mt-6 space-y-4 text-sm text-stone-600">
            <li>
              <Link to="/" className="transition hover:text-[#ad8170]">
                Home
              </Link>
            </li>
            <li>
              <Link to="/shop" className="transition hover:text-[#ad8170]">
                Shop All
              </Link>
            </li>
            <li>
              <Link to="/customize-dress" className="transition hover:text-[#ad8170]">
                Customize Your Dress
              </Link>
            </li>
            <li>
              <Link to="/wishlist" className="transition hover:text-[#ad8170]">
                My Wishlist
              </Link>
            </li>
            <li>
              <Link to="/cart" className="transition hover:text-[#ad8170]">
                Shopping Cart
              </Link>
            </li>
          </ul>
        </div>

        {/* Customer care */}
        <div>
          <h3 className="text-xs font-semibold tracking-[0.2em]">
            CUSTOMER CARE
          </h3>

          <ul className="mt-6 space-y-4 text-sm text-stone-600">
            <li>
              <a href="mailto:hello@lunaboutique.com" className="transition hover:text-[#ad8170]">
                Contact Us
              </a>
            </li>
            <li>
              <a href="mailto:hello@lunaboutique.com?subject=Order%20Support" className="transition hover:text-[#ad8170]">
                Order Support
              </a>
            </li>
            <li>
              <a href="mailto:hello@lunaboutique.com?subject=Custom%20Dress%20Enquiry" className="transition hover:text-[#ad8170]">
                Custom Dress Enquiries
              </a>
            </li>
            <li>
              <a href="mailto:hello@lunaboutique.com?subject=Returns%20and%20Exchanges" className="transition hover:text-[#ad8170]">
                Returns & Exchanges
              </a>
            </li>
          </ul>
        </div>

        {/* Contact details */}
        <div>
          <h3 className="text-xs font-semibold tracking-[0.2em]">
            GET IN TOUCH
          </h3>

          <ul className="mt-6 space-y-5 text-sm text-stone-600">
            <li className="flex items-start gap-3">
              <HiOutlineMail className="mt-1 shrink-0 text-[#ad8170]" size={19} />
              <a href="mailto:hello@lunaboutique.com" className="break-all transition hover:text-[#ad8170]">
                hello@lunaboutique.com
              </a>
            </li>

            <li className="flex items-start gap-3">
              <HiOutlinePhone className="mt-1 shrink-0 text-[#ad8170]" size={19} />
              <a href="tel:+910000000000" className="transition hover:text-[#ad8170]">
                +91 XXXXX XXXXX
              </a>
            </li>

            <li className="flex items-start gap-3">
              <HiOutlineLocationMarker className="mt-1 shrink-0 text-[#ad8170]" size={19} />
              <span>
                Online Boutique
                <br />
                Serving fashion lovers everywhere
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-[#dfd2c8] px-6 py-6 md:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-stone-500">
            © {new Date().getFullYear()} Luna Boutique. All rights reserved.
          </p>

          <p className="font-serif text-sm italic text-[#ad8170]">
            Elegance in Every Thread
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 text-xs tracking-widest transition hover:text-[#ad8170]"
          >
            BACK TO TOP
            <HiOutlineArrowUp size={16} />
          </button>
        </div>
      </div>

    </footer>
  )
}

export default Footer
