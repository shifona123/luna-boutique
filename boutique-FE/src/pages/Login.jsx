
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { HiOutlineEye, HiOutlineEyeSlash } from 'react-icons/hi2'

const Login = () => {
  const navigate = useNavigate()

  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState(
    localStorage.getItem('lunaRememberedEmail') || ''
  )
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(
    Boolean(localStorage.getItem('lunaRememberedEmail'))
  )
  const [error, setError] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')

    // Check empty fields
    if (!email.trim() || !password) {
      setError('Please enter your email and password.')
      return
    }

    try {
      // Send login details to backend
      const response = await fetch(
        'https://luna-boutique.onrender.com/api/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: email.trim().toLowerCase(),
            password: password,
          }),
        }
      )

      const data = await response.json()

      // Check login response
      if (!response.ok) {
        setError(data.message || 'Login failed. Please try again.')
        return
      }

      // Save login details
      localStorage.setItem('lunaToken', data.token)
      localStorage.setItem('lunaUser', JSON.stringify(data.user))

      // Remember email
      if (rememberMe) {
        localStorage.setItem('lunaRememberedEmail', email.trim())
      } else {
        localStorage.removeItem('lunaRememberedEmail')
      }

      // Notify CartContext and WishlistContext after login
      window.dispatchEvent(new Event('luna-auth-changed'))

      // Go to Home page after successful login
      navigate('/')

    } catch (error) {
      console.error('Login error:', error)
      setError('Unable to connect to the server. Please try again.')
    }
  }

  return (
    <main className="min-h-screen bg-[#f8f5f0] px-4 py-12 md:px-8">
      <div className="mx-auto grid max-w-6xl overflow-hidden bg-white shadow-sm md:min-h-[650px] md:grid-cols-2">

        {/* Left image section */}
        <div className="relative hidden min-h-[650px] md:block">
          <img
            src="https://images.unsplash.com/photo-1632267575852-4b91143bb52b?q=80&w=777&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            alt="Elegant fashion collection"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-black/10" />

          <div className="absolute inset-x-0 bottom-0 p-12 text-white">
            <p className="mb-4 text-xs uppercase tracking-[0.35em]">
              The Art of Dressing
            </p>

            <h2 className="font-serif text-4xl leading-tight lg:text-5xl">
              Every woman has
              <br />
              her own story.
            </h2>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/85">
              Discover timeless elegance and pieces that feel beautifully
              and uniquely you.
            </p>
          </div>
        </div>

        {/* Right login section */}
        <div className="flex items-center justify-center px-5 py-10 sm:px-12 md:px-14 lg:px-20">
          <div className="w-full max-w-md">

            {/* Logo */}
            <Link
              to="/"
              className="mb-12 block text-center font-serif text-3xl tracking-[0.28em] text-[#49382e]"
            >
              LUNA
              <span className="mt-1 block font-sans text-[9px] tracking-[0.5em]">
                B O U T I Q U E
              </span>
            </Link>

            {/* Heading */}
            <div className="mb-9 text-center">
              <p className="mb-3 text-[10px] uppercase tracking-[0.3em] text-[#98785f]">
                Welcome Back
              </p>

              <h1 className="font-serif text-3xl text-[#40352e] sm:text-4xl">
                Sign in to your account
              </h1>

              <p className="mt-3 text-sm leading-6 text-[#8b8178]">
                Your favourite styles are waiting for you.
              </p>
            </div>

            {/* Login form */}
            <form onSubmit={handleLogin} className="space-y-5">

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-xs font-medium tracking-wide text-[#49382e]"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full border border-[#e5ddd4] bg-[#fdfcfb] px-4 py-3.5 text-sm text-[#40352e] outline-none transition focus:border-[#98785f]"
                />
              </div>

              {/* Password */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="text-xs font-medium tracking-wide text-[#49382e]"
                  >
                    Password
                  </label>

                  <Link
                    to="/forgot-password"
                    className="text-xs text-[#98785f] transition hover:text-[#49382e]"
                  >
                    Forgot password?
                  </Link>
                </div>

                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full border border-[#e5ddd4] bg-[#fdfcfb] px-4 py-3.5 pr-12 text-sm text-[#40352e] outline-none transition focus:border-[#98785f]"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? 'Hide password' : 'Show password'
                    }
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

              {/* Remember email */}
              <label className="flex cursor-pointer items-center gap-2 text-xs text-[#766b62]">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="accent-[#49382e]"
                />
                Remember my email
              </label>

              {/* Error message */}
              {error && (
                <p
                  role="alert"
                  className="border border-red-200 bg-red-50 px-4 py-3 text-xs leading-5 text-red-700"
                >
                  {error}
                </p>
              )}

              {/* Submit button */}
              <button
                type="submit"
                className="w-full bg-[#49382e] py-4 text-xs uppercase tracking-[0.25em] text-white transition duration-300 hover:bg-[#6b5142]"
              >
                Sign In
              </button>
            </form>

            {/* Register link */}
            <div className="my-7 flex items-center gap-4">
              <div className="h-px flex-1 bg-[#e9e2da]" />

              <span className="text-[10px] uppercase tracking-widest text-[#a69a8f]">
                New to Luna?
              </span>

              <div className="h-px flex-1 bg-[#e9e2da]" />
            </div>

            <Link
              to="/register"
              className="block w-full border border-[#49382e] py-4 text-center text-xs uppercase tracking-[0.2em] text-[#49382e] transition hover:bg-[#49382e] hover:text-white"
            >
              Create an Account
            </Link>

            {/* Footer */}
            <p className="mt-10 text-center text-[10px] leading-5 text-[#aaa096]">
              LUNA BOUTIQUE · TIMELESS STYLE, YOUR WAY
            </p>

          </div>
        </div>
      </div>
    </main>
  )
}

export default Login
