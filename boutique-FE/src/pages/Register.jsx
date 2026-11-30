
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { HiOutlineEye, HiOutlineEyeSlash } from 'react-icons/hi2'

const Register = () => {
  const navigate = useNavigate()

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  })

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })

    setError('')
    setSuccess('')
  }

  // Register customer
  const handleRegister = async (e) => {
    e.preventDefault()

    setError('')
    setSuccess('')

    const { name, email, phone, password, confirmPassword } = formData

    // Check empty fields
    if (
      !name.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !password ||
      !confirmPassword
    ) {
      setError('Please fill in all required fields.')
      return
    }

    // Check email
    const emailAddress = email.trim()

    if (!emailAddress.includes('@') || !emailAddress.includes('.')) {
      setError('Please enter a valid email address.')
      return
    }

    // Check phone number
    const phoneNumber = phone.trim()

    if (phoneNumber.length !== 10) {
      setError('Phone number must contain exactly 10 digits.')
      return
    }

    if (isNaN(phoneNumber)) {
      setError('Phone number must contain only numbers.')
      return
    }

    // Check password length
    if (password.length < 8) {
      setError('Your password must contain at least 8 characters.')
      return
    }

    // Check password confirmation
    if (password !== confirmPassword) {
      setError('Passwords do not match. Please try again.')
      return
    }

    try {
      const response = await fetch(
        'https://luna-boutique.onrender.com/api/auth/register',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: name.trim(),
            email: emailAddress.toLowerCase(),
            phone: phoneNumber,
            password,
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed')
      }

      // Store authentication details
      localStorage.setItem('lunaToken', data.token)
      localStorage.setItem('lunaUser', JSON.stringify(data.user))

      setSuccess(
        'Your account has been created successfully! Redirecting to login...'
      )

      setTimeout(() => {
        navigate('/login')
      }, 1200)

    } catch (error) {
      console.error('Registration error:', error)

      setError(
        error.message || 'Unable to create your account. Please try again.'
      )
    }
  }

  return (
    <main className="min-h-screen bg-[#f8f5f0] px-4 py-10 md:px-8">
      <div className="mx-auto grid max-w-6xl overflow-hidden bg-white shadow-sm md:min-h-[700px] md:grid-cols-2">

        {/* LEFT FASHION IMAGE */}
        <div className="relative hidden min-h-[700px] md:block">
          <img
            src="https://images.unsplash.com/photo-1754573433927-14ccf59e6763?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            alt="Elegant boutique fashion"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-black/10" />

          <div className="absolute bottom-0 p-12 text-white">
            <p className="mb-4 text-xs uppercase tracking-[0.35em]">
              Your Style, Your Story
            </p>

            <h2 className="font-serif text-4xl leading-tight lg:text-5xl">
              Elegance begins
              <br />
              with you.
            </h2>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/85">
              Create your LUNA account and discover fashion that celebrates
              your individuality.
            </p>
          </div>
        </div>

        {/* RIGHT REGISTRATION FORM */}
        <div className="flex items-center justify-center px-5 py-8 sm:px-12 md:px-14 lg:px-20">
          <div className="w-full max-w-md">

            <Link
              to="/"
              className="mb-8 block text-center font-serif text-3xl tracking-[0.28em] text-[#49382e]"
            >
              LUNA
              <span className="mt-1 block font-sans text-[9px] tracking-[0.5em]">
                B O U T I Q U E
              </span>
            </Link>

            <div className="mb-7 text-center">
              <p className="mb-3 text-[10px] uppercase tracking-[0.3em] text-[#98785f]">
                Become a Member
              </p>

              <h1 className="font-serif text-3xl text-[#40352e] sm:text-4xl">
                Create an account
              </h1>

              <p className="mt-3 text-sm leading-6 text-[#8b8178]">
                Join us for a more personal shopping experience.
              </p>
            </div>

            <form onSubmit={handleRegister} className="space-y-4">

              {/* FULL NAME */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-xs font-medium tracking-wide text-[#49382e]"
                >
                  Full Name *
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className="w-full border border-[#e5ddd4] bg-[#fdfcfb] px-4 py-3 text-sm outline-none transition focus:border-[#98785f]"
                />
              </div>

              {/* EMAIL */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-xs font-medium tracking-wide text-[#49382e]"
                >
                  Email Address *
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  required
                  className="w-full border border-[#e5ddd4] bg-[#fdfcfb] px-4 py-3 text-sm outline-none transition focus:border-[#98785f]"
                />
              </div>

              {/* PHONE */}
              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-xs font-medium tracking-wide text-[#49382e]"
                >
                  Phone Number *
                </label>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  required
                  className="w-full border border-[#e5ddd4] bg-[#fdfcfb] px-4 py-3 text-sm outline-none transition focus:border-[#98785f]"
                />
              </div>

              {/* PASSWORD */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-xs font-medium tracking-wide text-[#49382e]"
                >
                  Password *
                </label>

                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create a password (8+ characters)"
                    minLength={8}
                    required
                    className="w-full border border-[#e5ddd4] bg-[#fdfcfb] px-4 py-3 pr-12 text-sm outline-none transition focus:border-[#98785f]"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8b8178]"
                  >
                    {showPassword ? (
                      <HiOutlineEyeSlash size={19} />
                    ) : (
                      <HiOutlineEye size={19} />
                    )}
                  </button>
                </div>
              </div>

              {/* CONFIRM PASSWORD */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-2 block text-xs font-medium tracking-wide text-[#49382e]"
                >
                  Confirm Password *
                </label>

                <div className="relative">
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Enter your password again"
                    required
                    className="w-full border border-[#e5ddd4] bg-[#fdfcfb] px-4 py-3 pr-12 text-sm outline-none transition focus:border-[#98785f]"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    aria-label={
                      showConfirmPassword ? 'Hide password' : 'Show password'
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8b8178]"
                  >
                    {showConfirmPassword ? (
                      <HiOutlineEyeSlash size={19} />
                    ) : (
                      <HiOutlineEye size={19} />
                    )}
                  </button>
                </div>
              </div>

              {/* ERROR MESSAGE */}
              {error && (
                <p
                  role="alert"
                  className="border border-red-200 bg-red-50 px-4 py-3 text-xs leading-5 text-red-700"
                >
                  {error}
                </p>
              )}

              {/* SUCCESS MESSAGE */}
              {success && (
                <p
                  role="status"
                  className="border border-green-200 bg-green-50 px-4 py-3 text-xs leading-5 text-green-800"
                >
                  {success}
                </p>
              )}

              <button
                type="submit"
                className="w-full bg-[#49382e] py-4 text-xs uppercase tracking-[0.25em] text-white transition duration-300 hover:bg-[#6b5142]"
              >
                Create My Account
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-[#8b8178]">
              Already have an account?{' '}
              <Link
                to="/login"
                className="font-medium text-[#49382e] underline underline-offset-4 hover:text-[#98785f]"
              >
                Sign In
              </Link>
            </p>

            <p className="mt-8 text-center text-[10px] leading-5 text-[#aaa096]">
              LUNA BOUTIQUE · TIMELESS STYLE, YOUR WAY
            </p>

          </div>
        </div>
      </div>
    </main>
  )
}

export default Register
