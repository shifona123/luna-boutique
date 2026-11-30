
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  HiOutlineLockClosed,
  HiOutlineEye,
  HiOutlineEyeSlash,
  HiOutlineArrowRight,
} from 'react-icons/hi2'

const AdminLogin = () => {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch(
        'https://luna-boutique.onrender.com/api/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: email.trim().toLowerCase(),
            password,
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        setError(data.message || 'Invalid admin email or password.')
        return
      }

      if (data.user.role !== 'admin') {
        setError('Access denied. Admin account required.')
        return
      }

      localStorage.setItem('lunaToken', data.token)
      localStorage.setItem('lunaUser', JSON.stringify(data.user))
      localStorage.setItem('lunaAdminLoggedIn', 'true')

      navigate('/admin/dashboard')
    } catch (error) {
      setError('Unable to connect to server. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main
      className="luna-admin-login h-screen w-full overflow-hidden flex items-center justify-center px-4 sm:px-6 bg-cover bg-center bg-no-repeat relative"
      style={{
        backgroundImage: `
          linear-gradient(rgba(43, 30, 23, 0.55), rgba(43, 30, 23, 0.65)),
          url('https://images.unsplash.com/photo-1481437156560-3205f6a55735?auto=format&fit=crop&w=2000&q=85')
        `,
      }}
    >
      <div className="absolute inset-0 bg-[#49382e]/10" />

      <div className="relative z-10 w-full max-w-[440px]">

        <div className="text-center mb-5">
          <p className="text-[10px] sm:text-xs tracking-[0.5em] text-[#f0d9c3] mb-2">
            LUNA BOUTIQUE
          </p>

          <h1 className="font-serif text-3xl sm:text-4xl text-white tracking-wide">
            Admin Portal
          </h1>

          <p className="text-xs sm:text-sm text-white/80 mt-2 tracking-wide">
            Manage your boutique with elegance.
          </p>
        </div>

        <div className="bg-[#fffaf5]/90 backdrop-blur-xl border border-white/50 shadow-2xl rounded-2xl sm:rounded-3xl p-5 sm:p-7">

          <div className="w-12 h-12 rounded-full bg-[#efe3d8] flex items-center justify-center mx-auto mb-3">
            <HiOutlineLockClosed className="text-2xl text-[#765640]" />
          </div>

          <h2 className="text-center font-serif text-2xl sm:text-3xl text-[#49382e] mb-1">
            Welcome Back
          </h2>

          <p className="text-center text-xs text-[#998579] mb-5">
            Sign in to your administration account
          </p>

          <form onSubmit={handleLogin} className="space-y-4">

            <div>
              <label className="block text-sm font-medium text-[#57463b] mb-1.5">
                Admin Email
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter admin email"
                required
                className="w-full rounded-lg border border-[#e4d8cc] bg-white/80 px-4 py-3 text-sm text-[#49382e] outline-none focus:border-[#98785f] focus:ring-2 focus:ring-[#98785f]/10 transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#57463b] mb-1.5">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  required
                  className="w-full rounded-lg border border-[#e4d8cc] bg-white/80 px-4 py-3 pr-12 text-sm text-[#49382e] outline-none focus:border-[#98785f] focus:ring-2 focus:ring-[#98785f]/10 transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#98785f] text-xl"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <HiOutlineEyeSlash /> : <HiOutlineEye />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-xs text-red-600 bg-red-50 border border-red-100 rounded-lg p-3">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 rounded-lg bg-[#49382e] text-white py-3 text-sm tracking-[0.15em] hover:bg-[#765640] transition duration-300 shadow-lg disabled:opacity-60"
            >
              {loading ? 'SIGNING IN...' : 'SIGN IN'}
              {!loading && <HiOutlineArrowRight className="text-lg" />}
            </button>

          </form>

          <div className="flex items-center gap-3 my-4">
            <div className="h-px bg-[#e7dcd1] flex-1" />

            <span className="text-[9px] tracking-[0.3em] text-[#a18d7e]">
              LUNA ADMIN
            </span>

            <div className="h-px bg-[#e7dcd1] flex-1" />
          </div>

          <p className="text-center text-[11px] text-[#a18d7e]">
            Authorized administrators only
          </p>

        </div>

        <p className="text-center text-[10px] text-white/70 mt-4 tracking-wide">
          © 2026 LUNA BOUTIQUE. ALL RIGHTS RESERVED.
        </p>

      </div>
    </main>
  )
}

export default AdminLogin
