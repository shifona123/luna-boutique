
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  HiOutlineUserCircle,
  HiOutlineClipboardDocumentList,
  HiOutlineHeart,
  HiOutlineShoppingBag,
  HiOutlineMapPin,
  HiOutlineCog6Tooth,
  HiOutlinePencilSquare,
  HiOutlinePlus,
  HiOutlineTrash,
  HiOutlineArrowRight,
  HiOutlineShieldCheck,
  HiOutlineXMark,
  HiOutlineCheck,
} from 'react-icons/hi2'

const menuItems = [
  { id: 'profile', label: 'My Profile', icon: HiOutlineUserCircle },
  { id: 'orders', label: 'My Orders', icon: HiOutlineClipboardDocumentList },
  { id: 'wishlist', label: 'My Wishlist', icon: HiOutlineHeart },
  { id: 'cart', label: 'Shopping Bag', icon: HiOutlineShoppingBag },
  { id: 'addresses', label: 'My Addresses', icon: HiOutlineMapPin },
  { id: 'settings', label: 'Account Settings', icon: HiOutlineCog6Tooth },
]

// Read data from browser storage
const readStorage = (key, fallback) => {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

const MyAccount = () => {
  const [activeSection, setActiveSection] = useState('profile')
  const [editingProfile, setEditingProfile] = useState(false)

  // Load logged-in customer details
  const [profile, setProfile] = useState(() => {
    const user = readStorage('lunaUser', {})

    return {
      fullName: user.name || '',
      email: user.email || '',
      phone: user.phone || '',
    }
  })

  const [profileForm, setProfileForm] = useState(profile)

  // Load saved addresses from MongoDB
  const [addresses, setAddresses] = useState([])

  // Address form
  const [addressForm, setAddressForm] = useState({
    _id: null,
    label: 'Home',
    fullName: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  })

  const [editingAddress, setEditingAddress] = useState(false)
  const [message, setMessage] = useState('')

  // Load other customer data
  const wishlist = readStorage('lunaWishlist', [])
  const cart = readStorage('lunaCart', [])
  const orders = readStorage('lunaOrders', [])

  const displayName = profile.fullName || 'LUNA Customer'

  // Get the first letter of the customer's name
  const initials = profile.fullName
    ? profile.fullName.charAt(0).toUpperCase()
    : 'L'

  // GET CUSTOMER ADDRESSES FROM MONGODB
  useEffect(() => {
    const loadAddresses = async () => {
      try {
        const token = localStorage.getItem('lunaToken')

        if (!token) {
          setMessage('Please login to view your saved addresses.')
          return
        }

        const response = await fetch(
          'https://luna-boutique.onrender.com/api/addresses',
          {
            method: 'GET',
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load addresses.')
        }

        setAddresses(data.addresses || [])
      } catch (error) {
        setMessage(error.message || 'Unable to load addresses.')
      }
    }

    loadAddresses()
  }, [])

  // SAVE CUSTOMER PROFILE IN MONGODB
  const saveProfile = async (event) => {
    event.preventDefault()

    setMessage('')

    try {
      const token = localStorage.getItem('lunaToken')

      if (!token) {
        setMessage('Please login again to update your profile.')
        return
      }

      const response = await fetch(
        'https://luna-boutique.onrender.com/api/auth/profile',
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name: profileForm.fullName.trim(),
            email: profileForm.email.trim().toLowerCase(),
            phone: profileForm.phone.trim(),
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Profile update failed')
      }

      // Update customer details in browser storage
      localStorage.setItem('lunaUser', JSON.stringify(data.user))

      const updatedProfile = {
        fullName: data.user.name,
        email: data.user.email,
        phone: data.user.phone,
      }

      setProfile(updatedProfile)
      setProfileForm(updatedProfile)
      setEditingProfile(false)

      setMessage('Your profile has been updated successfully.')
    } catch (error) {
      setMessage(error.message || 'Unable to update profile.')
    }
  }

  // START ADDING A NEW ADDRESS
  const startNewAddress = () => {
    setAddressForm({
      _id: null,
      label: 'Home',
      fullName: profile.fullName,
      phone: profile.phone,
      address: '',
      city: '',
      state: '',
      pincode: '',
    })

    setEditingAddress(true)
    setMessage('')
  }

  // EDIT AN EXISTING ADDRESS
  const editAddress = (address) => {
    setAddressForm({
      _id: address._id,
      label: address.label || 'Home',
      fullName: address.fullName || '',
      phone: address.phone || '',
      address: address.address || '',
      city: address.city || '',
      state: address.state || '',
      pincode: address.pincode || '',
    })

    setEditingAddress(true)
    setMessage('')
  }

  // SAVE ADDRESS IN MONGODB
  const saveAddress = async (event) => {
    event.preventDefault()

    setMessage('')

    try {
      const token = localStorage.getItem('lunaToken')

      if (!token) {
        setMessage('Please login again to save your address.')
        return
      }

      const addressData = {
        label: addressForm.label,
        fullName: addressForm.fullName.trim(),
        phone: addressForm.phone.trim(),
        address: addressForm.address.trim(),
        city: addressForm.city.trim(),
        state: addressForm.state.trim(),
        pincode: addressForm.pincode.trim(),
      }

      const isEditing = Boolean(addressForm._id)

      const url = isEditing
        ? `https://luna-boutique.onrender.com/api/addresses/${addressForm._id}`
        : 'https://luna-boutique.onrender.com/api/addresses'

      const response = await fetch(url, {
        method: isEditing ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(addressData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to save address.')
      }

      if (isEditing) {
        setAddresses((previousAddresses) =>
          previousAddresses.map((address) =>
            address._id === data.address._id
              ? data.address
              : address
          )
        )
      } else {
        setAddresses((previousAddresses) => [
          ...previousAddresses,
          data.address,
        ])
      }

      setEditingAddress(false)

      setMessage(
        isEditing
          ? 'Your address has been updated successfully.'
          : 'Your address has been saved successfully.'
      )
    } catch (error) {
      setMessage(error.message || 'Unable to save address.')
    }
  }

  // DELETE ADDRESS FROM MONGODB
  const deleteAddress = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this address?'
    )

    if (!confirmDelete) {
      return
    }

    setMessage('')

    try {
      const token = localStorage.getItem('lunaToken')

      if (!token) {
        setMessage('Please login again to delete your address.')
        return
      }

      const response = await fetch(
        `https://luna-boutique.onrender.com/api/addresses/${id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to delete address.')
      }

      setAddresses((previousAddresses) =>
        previousAddresses.filter((address) => address._id !== id)
      )

      setMessage('Address deleted successfully.')
    } catch (error) {
      setMessage(error.message || 'Unable to delete address.')
    }
  }

  // CHANGE ACCOUNT SECTION
  const showSection = (section) => {
    setActiveSection(section)
    setMessage('')
    setEditingProfile(false)
    setEditingAddress(false)
  }

  // PROFILE SECTION
  const renderProfile = () => (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-2 text-[10px] uppercase tracking-[0.25em] text-[#98785f]">
            Your personal details
          </p>
          <h2 className="font-serif text-3xl">My Profile</h2>
          <p className="mt-2 text-sm leading-6 text-[#887b70]">
            Keep your contact details up to date.
          </p>
        </div>

        {!editingProfile && (
          <button
            type="button"
            onClick={() => {
              setProfileForm(profile)
              setEditingProfile(true)
              setMessage('')
            }}
            className="inline-flex items-center gap-2 border border-[#d9cbbf] px-5 py-3 text-xs uppercase tracking-widest transition hover:bg-[#49382e] hover:text-white"
          >
            <HiOutlinePencilSquare size={17} />
            Edit Profile
          </button>
        )}
      </div>

      <div className="flex items-center gap-5 border-b border-[#e9e0d7] pb-8">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#e9dfd5] font-serif text-2xl text-[#604a3b]">
          {initials}
        </div>

        <div className="min-w-0">
          <h3 className="font-serif text-xl">{displayName}</h3>
          <p className="mt-1 break-words text-sm text-[#887b70]">
            {profile.email || 'Add your email address'}
          </p>
          <span className="mt-3 inline-block border border-[#d9cbbf] px-3 py-1 text-[9px] uppercase tracking-[0.16em] text-[#80644e]">
            Customer Account
          </span>
        </div>
      </div>

      {editingProfile ? (
        <form onSubmit={saveProfile} className="space-y-5">
          <div>
            <label className="mb-2 block text-xs uppercase tracking-widest">
              Full Name
            </label>
            <input
              required
              value={profileForm.fullName}
              onChange={(event) =>
                setProfileForm({
                  ...profileForm,
                  fullName: event.target.value,
                })
              }
              placeholder="Enter your full name"
              className="w-full border border-[#e0d6cc] bg-white px-4 py-3 text-sm outline-none focus:border-[#98785f]"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs uppercase tracking-widest">
              Email Address
            </label>
            <input
              type="email"
              value={profileForm.email}
              onChange={(event) =>
                setProfileForm({
                  ...profileForm,
                  email: event.target.value,
                })
              }
              placeholder="you@example.com"
              className="w-full border border-[#e0d6cc] bg-white px-4 py-3 text-sm outline-none focus:border-[#98785f]"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs uppercase tracking-widest">
              Phone Number
            </label>
            <input
              type="tel"
              value={profileForm.phone}
              onChange={(event) =>
                setProfileForm({
                  ...profileForm,
                  phone: event.target.value,
                })
              }
              placeholder="Enter your phone number"
              className="w-full border border-[#e0d6cc] bg-white px-4 py-3 text-sm outline-none focus:border-[#98785f]"
            />
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 bg-[#49382e] px-6 py-3 text-xs uppercase tracking-widest text-white hover:bg-[#745b49]"
            >
              <HiOutlineCheck size={17} />
              Save Details
            </button>

            <button
              type="button"
              onClick={() => setEditingProfile(false)}
              className="border border-[#d9cbbf] px-6 py-3 text-xs uppercase tracking-widest"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="border-b border-[#e9e0d7] pb-5">
            <p className="text-xs uppercase tracking-widest text-[#887b70]">
              Full Name
            </p>
            <p className="mt-3 text-sm">
              {profile.fullName || 'Not added yet'}
            </p>
          </div>

          <div className="border-b border-[#e9e0d7] pb-5">
            <p className="text-xs uppercase tracking-widest text-[#887b70]">
              Email Address
            </p>
            <p className="mt-3 break-words text-sm">
              {profile.email || 'Not added yet'}
            </p>
          </div>

          <div className="border-b border-[#e9e0d7] pb-5">
            <p className="text-xs uppercase tracking-widest text-[#887b70]">
              Phone Number
            </p>
            <p className="mt-3 text-sm">
              {profile.phone || 'Not added yet'}
            </p>
          </div>
        </div>
      )}

      <div className="border border-[#e7ddd3] bg-[#f5f0ea] p-5">
        <div className="flex items-start gap-3">
          <HiOutlineShieldCheck
            size={23}
            className="mt-1 shrink-0 text-[#98785f]"
          />
          <div>
            <h3 className="font-serif text-lg">Your account, your way</h3>
            <p className="mt-2 text-sm leading-6 text-[#887b70]">
              Your customer details are loaded after login. Profile edits
              are saved securely in your account.
            </p>
          </div>
        </div>
      </div>
    </div>
  )

  // ADDRESS SECTION
  const renderAddresses = () => (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-2 text-[10px] uppercase tracking-[0.25em] text-[#98785f]">
            Where your favourites arrive
          </p>
          <h2 className="font-serif text-3xl">My Addresses</h2>
          <p className="mt-2 text-sm text-[#887b70]">
            Your delivery addresses are saved to your account.
          </p>
        </div>

        {!editingAddress && (
          <button
            type="button"
            onClick={startNewAddress}
            className="inline-flex items-center gap-2 bg-[#49382e] px-5 py-3 text-xs uppercase tracking-widest text-white hover:bg-[#745b49]"
          >
            <HiOutlinePlus size={17} />
            Add Address
          </button>
        )}
      </div>

      {editingAddress && (
        <form
          onSubmit={saveAddress}
          className="space-y-5 border border-[#e4d8cc] bg-white p-5 sm:p-7"
        >
          <h3 className="font-serif text-xl">
            {addressForm._id ? 'Edit Address' : 'New Delivery Address'}
          </h3>

          <div>
            <label className="mb-2 block text-xs uppercase tracking-widest">
              Address Label
            </label>
            <select
              value={addressForm.label}
              onChange={(event) =>
                setAddressForm({ ...addressForm, label: event.target.value })
              }
              className="w-full border border-[#e0d6cc] bg-white px-4 py-3 text-sm outline-none focus:border-[#98785f]"
            >
              <option>Home</option>
              <option>Work</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-xs uppercase tracking-widest">
              Full Name
            </label>
            <input
              required
              value={addressForm.fullName}
              onChange={(event) =>
                setAddressForm({ ...addressForm, fullName: event.target.value })
              }
              className="w-full border border-[#e0d6cc] bg-white px-4 py-3 text-sm outline-none focus:border-[#98785f]"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs uppercase tracking-widest">
              Phone Number
            </label>
            <input
              required
              type="tel"
              value={addressForm.phone}
              onChange={(event) =>
                setAddressForm({ ...addressForm, phone: event.target.value })
              }
              className="w-full border border-[#e0d6cc] bg-white px-4 py-3 text-sm outline-none focus:border-[#98785f]"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs uppercase tracking-widest">
              Street Address
            </label>
            <textarea
              required
              rows={3}
              value={addressForm.address}
              onChange={(event) =>
                setAddressForm({ ...addressForm, address: event.target.value })
              }
              className="w-full resize-y border border-[#e0d6cc] bg-white px-4 py-3 text-sm outline-none focus:border-[#98785f]"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs uppercase tracking-widest">
                City
              </label>
              <input
                required
                value={addressForm.city}
                onChange={(event) =>
                  setAddressForm({ ...addressForm, city: event.target.value })
                }
                className="w-full border border-[#e0d6cc] bg-white px-4 py-3 text-sm outline-none focus:border-[#98785f]"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs uppercase tracking-widest">
                State
              </label>
              <input
                required
                value={addressForm.state}
                onChange={(event) =>
                  setAddressForm({ ...addressForm, state: event.target.value })
                }
                className="w-full border border-[#e0d6cc] bg-white px-4 py-3 text-sm outline-none focus:border-[#98785f]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-xs uppercase tracking-widest">
                PIN Code
              </label>
              <input
                required
                inputMode="numeric"
                pattern="[0-9]{6}"
                maxLength={6}
                value={addressForm.pincode}
                onChange={(event) =>
                  setAddressForm({
                    ...addressForm,
                    pincode: event.target.value.replace(/\D/g, '').slice(0, 6),
                  })
                }
                placeholder="6-digit PIN code"
                className="w-full border border-[#e0d6cc] bg-white px-4 py-3 text-sm outline-none focus:border-[#98785f]"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="submit"
              className="bg-[#49382e] px-6 py-3 text-xs uppercase tracking-widest text-white hover:bg-[#745b49]"
            >
              Save Address
            </button>

            <button
              type="button"
              onClick={() => setEditingAddress(false)}
              className="border border-[#d9cbbf] px-6 py-3 text-xs uppercase tracking-widest"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {addresses.length === 0 && !editingAddress ? (
        <div className="border border-dashed border-[#d9cbbf] px-5 py-14 text-center">
          <HiOutlineMapPin
            size={34}
            className="mx-auto mb-4 text-[#98785f]"
          />
          <h3 className="font-serif text-2xl">No saved addresses</h3>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[#887b70]">
            Add a delivery address to keep your details organised.
          </p>
          <button
            type="button"
            onClick={startNewAddress}
            className="mt-6 border border-[#49382e] px-6 py-3 text-xs uppercase tracking-widest hover:bg-[#49382e] hover:text-white"
          >
            Add Your First Address
          </button>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {addresses.map((address) => (
            <article
              key={address._id}
              className="border border-[#e4d8cc] bg-white p-5 sm:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="border border-[#d9cbbf] px-3 py-1 text-[10px] uppercase tracking-widest text-[#80644e]">
                  {address.label}
                </span>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => editAddress(address)}
                    aria-label="Edit address"
                    className="text-[#80644e] hover:text-[#49382e]"
                  >
                    <HiOutlinePencilSquare size={19} />
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteAddress(address._id)}
                    aria-label="Delete address"
                    className="text-[#80644e] hover:text-red-700"
                  >
                    <HiOutlineTrash size={19} />
                  </button>
                </div>
              </div>

              <h3 className="mt-5 font-serif text-xl">{address.fullName}</h3>
              <p className="mt-2 text-sm leading-6 text-[#887b70]">
                {address.address}
                <br />
                {address.city}, {address.state} - {address.pincode}
              </p>
              <p className="mt-4 text-sm">{address.phone}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  )

  // SETTINGS SECTION
  const renderSettings = () => (
    <div className="space-y-8">
      <div>
        <p className="mb-2 text-[10px] uppercase tracking-[0.25em] text-[#98785f]">
          Personal preferences
        </p>
        <h2 className="font-serif text-3xl">Account Settings</h2>
        <p className="mt-2 text-sm leading-6 text-[#887b70]">
          Review your account settings.
        </p>
      </div>

      <div className="divide-y divide-[#e9e0d7] border-y border-[#e9e0d7]">
        <div className="flex items-start gap-4 py-6">
          <HiOutlineShieldCheck
            size={23}
            className="mt-1 shrink-0 text-[#98785f]"
          />
          <div>
            <h3 className="font-serif text-xl">Sign-in and Security</h3>
            <p className="mt-2 text-sm leading-6 text-[#887b70]">
              Customer registration and login are connected to the backend.
              Password changes and additional security features are not
              available yet.
            </p>
            <span className="mt-3 inline-block text-[10px] uppercase tracking-widest text-[#98785f]">
              Login connected
            </span>
          </div>
        </div>

        <div className="flex items-start gap-4 py-6">
          <HiOutlineUserCircle
            size={23}
            className="mt-1 shrink-0 text-[#98785f]"
          />
          <div>
            <h3 className="font-serif text-xl">Profile Information</h3>
            <p className="mt-2 text-sm leading-6 text-[#887b70]">
              Your profile edits are saved to your account.
            </p>
            <button
              type="button"
              onClick={() => showSection('profile')}
              className="mt-3 text-xs uppercase tracking-widest underline underline-offset-4"
            >
              Edit Profile
            </button>
          </div>
        </div>

        <div className="flex items-start gap-4 py-6">
          <HiOutlineMapPin
            size={23}
            className="mt-1 shrink-0 text-[#98785f]"
          />
          <div>
            <h3 className="font-serif text-xl">Saved Addresses</h3>
            <p className="mt-2 text-sm leading-6 text-[#887b70]">
              You have {addresses.length} saved{' '}
              {addresses.length === 1 ? 'address' : 'addresses'}.
            </p>
            <button
              type="button"
              onClick={() => showSection('addresses')}
              className="mt-3 text-xs uppercase tracking-widest underline underline-offset-4"
            >
              Manage Addresses
            </button>
          </div>
        </div>
      </div>

      <div className="border border-[#e7ddd3] bg-[#f5f0ea] p-5 sm:p-6">
        <h3 className="font-serif text-xl">About LUNA Boutique</h3>
        <p className="mt-3 text-sm leading-7 text-[#887b70]">
          Customer registration, login, profile and addresses are connected
          to the backend. Wishlist, shopping bag and order history are
          still stored in this browser and will be connected to the backend
          later.
        </p>
      </div>
    </div>
  )

  // QUICK LINKS
  const renderQuickLinks = () => (
    <div className="grid gap-4 sm:grid-cols-2">
      <Link
        to="/order-history"
        className="group flex items-center justify-between border border-[#e4d8cc] bg-white p-5 transition hover:border-[#98785f]"
      >
        <div className="flex items-center gap-4">
          <HiOutlineClipboardDocumentList
            size={24}
            className="text-[#98785f]"
          />
          <div>
            <h3 className="font-serif text-lg">My Orders</h3>
            <p className="mt-1 text-xs text-[#887b70]">
              {orders.length} saved orders
            </p>
          </div>
        </div>
        <HiOutlineArrowRight className="transition group-hover:translate-x-1" />
      </Link>

      <Link
        to="/wishlist"
        className="group flex items-center justify-between border border-[#e4d8cc] bg-white p-5 transition hover:border-[#98785f]"
      >
        <div className="flex items-center gap-4">
          <HiOutlineHeart size={24} className="text-[#98785f]" />
          <div>
            <h3 className="font-serif text-lg">My Wishlist</h3>
            <p className="mt-1 text-xs text-[#887b70]">
              {wishlist.length} saved pieces
            </p>
          </div>
        </div>
        <HiOutlineArrowRight className="transition group-hover:translate-x-1" />
      </Link>

      <Link
        to="/cart"
        className="group flex items-center justify-between border border-[#e4d8cc] bg-white p-5 transition hover:border-[#98785f]"
      >
        <div className="flex items-center gap-4">
          <HiOutlineShoppingBag size={24} className="text-[#98785f]" />
          <div>
            <h3 className="font-serif text-lg">Shopping Bag</h3>
            <p className="mt-1 text-xs text-[#887b70]">
              {cart.length} product types in your bag
            </p>
          </div>
        </div>
        <HiOutlineArrowRight className="transition group-hover:translate-x-1" />
      </Link>

      <button
        type="button"
        onClick={() => showSection('addresses')}
        className="group flex items-center justify-between border border-[#e4d8cc] bg-white p-5 text-left transition hover:border-[#98785f]"
      >
        <div className="flex items-center gap-4">
          <HiOutlineMapPin size={24} className="text-[#98785f]" />
          <div>
            <h3 className="font-serif text-lg">My Addresses</h3>
            <p className="mt-1 text-xs text-[#887b70]">
              {addresses.length} saved addresses
            </p>
          </div>
        </div>
        <HiOutlineArrowRight className="transition group-hover:translate-x-1" />
      </button>
    </div>
  )

  // DISPLAY THE SELECTED SECTION
  const renderSection = () => {
    switch (activeSection) {
      case 'profile':
        return renderProfile()

      case 'orders':
        return (
          <div className="space-y-6">
            <div>
              <p className="mb-2 text-[10px] uppercase tracking-[0.25em] text-[#98785f]">
                Your LUNA purchases
              </p>
              <h2 className="font-serif text-3xl">My Orders</h2>
              <p className="mt-2 text-sm leading-6 text-[#887b70]">
                View your previously saved orders.
              </p>
            </div>

            <div className="border border-[#e4d8cc] bg-[#f5f0ea] p-6">
              <p className="font-serif text-2xl">
                {orders.length} {orders.length === 1 ? 'Order' : 'Orders'}
              </p>
              <p className="mt-2 text-sm leading-6 text-[#887b70]">
                Your order history is stored in this browser.
              </p>
              <Link
                to="/order-history"
                className="mt-5 inline-flex items-center gap-2 bg-[#49382e] px-5 py-3 text-xs uppercase tracking-widest text-white hover:bg-[#745b49]"
              >
                View Order History
                <HiOutlineArrowRight size={16} />
              </Link>
            </div>
          </div>
        )

      case 'wishlist':
        return (
          <div className="space-y-6">
            <div>
              <p className="mb-2 text-[10px] uppercase tracking-[0.25em] text-[#98785f]">
                The pieces you love
              </p>
              <h2 className="font-serif text-3xl">My Wishlist</h2>
              <p className="mt-2 text-sm text-[#887b70]">
                {wishlist.length} saved pieces
              </p>
            </div>

            <div className="border border-[#e4d8cc] bg-white p-6">
              {wishlist.length === 0 ? (
                <>
                  <p className="text-sm leading-7 text-[#887b70]">
                    Your wishlist is empty. Visit the shop to save your
                    favourite dresses.
                  </p>
                  <Link
                    to="/shop"
                    className="mt-5 inline-flex items-center gap-2 bg-[#49382e] px-5 py-3 text-xs uppercase tracking-widest text-white"
                  >
                    Explore Collection
                    <HiOutlineArrowRight size={16} />
                  </Link>
                </>
              ) : (
                <div className="space-y-4">
                  {wishlist.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 border-b border-[#eee6df] pb-4 last:border-0"
                    >
                      <img
                        src={item.image}
                        alt={item.name || item.title || 'Saved dress'}
                        className="h-20 w-16 bg-[#f3eee8] object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <h3 className="font-serif text-lg">
                          {item.name || item.title || 'Beautiful Dress'}
                        </h3>
                        <p className="mt-1 text-sm">
                          ₹{Number(item.price || 0).toLocaleString('en-IN')}
                        </p>
                      </div>
                    </div>
                  ))}

                  <Link
                    to="/wishlist"
                    className="inline-flex items-center gap-2 pt-2 text-xs uppercase tracking-widest underline underline-offset-4"
                  >
                    Open Wishlist
                    <HiOutlineArrowRight size={16} />
                  </Link>
                </div>
              )}
            </div>
          </div>
        )

      case 'cart':
        return (
          <div className="space-y-6">
            <div>
              <p className="mb-2 text-[10px] uppercase tracking-[0.25em] text-[#98785f]">
                Ready when you are
              </p>
              <h2 className="font-serif text-3xl">Shopping Bag</h2>
              <p className="mt-2 text-sm text-[#887b70]">
                {cart.length} product types in your bag
              </p>
            </div>

            <div className="border border-[#e4d8cc] bg-white p-6">
              <p className="text-sm leading-7 text-[#887b70]">
                {cart.length === 0
                  ? 'Your shopping bag is empty. Discover something you love.'
                  : 'Your saved bag is ready to view.'}
              </p>
              <Link
                to="/cart"
                className="mt-5 inline-flex items-center gap-2 bg-[#49382e] px-5 py-3 text-xs uppercase tracking-widest text-white"
              >
                Open Shopping Bag
                <HiOutlineArrowRight size={16} />
              </Link>
            </div>
          </div>
        )

      case 'addresses':
        return renderAddresses()

      case 'settings':
        return renderSettings()

      default:
        return renderProfile()
    }
  }

  return (
    <main className="min-h-screen bg-[#faf8f5] text-[#40352e]">
      {/* PAGE BANNER */}
      <section className="border-b border-[#e8dfd6] bg-[#f3eee8] px-5 py-12 text-center sm:py-16">
        <p className="mb-4 text-[10px] uppercase tracking-[0.4em] text-[#98785f]">
          Welcome to your personal space
        </p>
        <h1 className="font-serif text-4xl font-normal sm:text-6xl">
          My Account
        </h1>
        <p className="mt-4 text-sm text-[#887b70]">
          A little space for everything you love.
        </p>
        <div className="mx-auto mt-6 h-px w-16 bg-[#98785f]" />
      </section>

      {/* ACCOUNT DASHBOARD */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-14">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs text-[#887b70]">Hello,</p>
            <h2 className="mt-1 font-serif text-2xl">{displayName}</h2>
          </div>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest transition hover:text-[#98785f]"
          >
            Continue Shopping
            <HiOutlineArrowRight size={16} />
          </Link>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
          {/* SIDEBAR */}
          <aside className="border border-[#e7ddd3] bg-white">
            <div className="border-b border-[#e7ddd3] bg-[#f5f0ea] p-5">
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#98785f]">
                Your account
              </p>
              <p className="mt-2 font-serif text-xl">{displayName}</p>
              <p className="mt-1 break-all text-xs text-[#887b70]">
                {profile.email || 'No customer email found'}
              </p>
            </div>

            <nav className="p-2">
              {menuItems.map((item) => {
                const Icon = item.icon
                const active = activeSection === item.id

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => showSection(item.id)}
                    className={`flex w-full items-center gap-3 border-l-2 px-4 py-4 text-left text-sm transition ${
                      active
                        ? 'border-[#98785f] bg-[#f7f2ed] text-[#49382e]'
                        : 'border-transparent text-[#887b70] hover:bg-[#faf8f5] hover:text-[#49382e]'
                    }`}
                  >
                    <Icon size={19} />
                    <span className="flex-1">{item.label}</span>
                    {active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#98785f]" />
                    )}
                  </button>
                )
              })}
            </nav>

            <div className="m-4 border-t border-[#e9e0d7] pt-4">
              <p className="text-[10px] leading-5 text-[#887b70]">
                Your LUNA customer account. Login is connected.
              </p>
            </div>
          </aside>

          {/* MAIN CONTENT */}
          <section className="min-w-0 border border-[#e7ddd3] bg-white p-5 sm:p-8 lg:p-10">
            {message && (
              <div
                role="status"
                className="mb-6 flex items-start gap-3 border border-[#d9cbbf] bg-[#f7f2ed] p-4 text-sm text-[#49382e]"
              >
                <HiOutlineCheck size={19} className="mt-0.5 shrink-0" />
                <span className="flex-1">{message}</span>
                <button
                  type="button"
                  onClick={() => setMessage('')}
                  aria-label="Dismiss message"
                >
                  <HiOutlineXMark size={18} />
                </button>
              </div>
            )}

            {renderSection()}
          </section>
        </div>

        {/* QUICK LINKS */}
        <div className="mt-12">
          <div className="mb-5">
            <p className="mb-2 text-[10px] uppercase tracking-[0.25em] text-[#98785f]">
              Everything within reach
            </p>
            <h2 className="font-serif text-2xl">Your LUNA Shortcuts</h2>
          </div>

          {renderQuickLinks()}
        </div>
      </section>
    </main>
  )
}

export default MyAccount
