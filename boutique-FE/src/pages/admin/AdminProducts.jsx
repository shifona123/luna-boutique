
import { useEffect, useState } from 'react'
import AdminSidebar from '../../components/AdminSidebar'
import {
  HiOutlinePlus,
  HiOutlinePencilSquare,
  HiOutlineTrash,
  HiOutlineXMark,
  HiOutlineShoppingBag,
} from 'react-icons/hi2'

const API_URL = 'https://luna-boutique.onrender.com/api/products'

const emptyForm = {
  name: '',
  category: 'Ethnic Wear',
  price: '',
  stock: '',
  image: '',
}

const AdminProducts = () => {
  const [products, setProducts] = useState([])
  const [formData, setFormData] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [previewError, setPreviewError] = useState(false)

  // GET ALL PRODUCTS FROM MONGODB
  const fetchProducts = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await fetch(API_URL)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to load products.')
      }

      setProducts(data.products || [])
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  // UPDATE FORM FIELDS
  const updateField = (e) => {
    const { name, value } = e.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))

    if (name === 'image') {
      setPreviewError(false)
    }
  }

  // OPEN ADD FORM
  const openAddForm = () => {
    setEditingId(null)
    setFormData(emptyForm)
    setPreviewError(false)
    setError('')
    setShowForm(true)
  }

  // OPEN EDIT FORM
  const openEditForm = (product) => {
    setEditingId(product._id)

    setFormData({
      name: product.name || '',
      category: product.category || 'Ethnic Wear',
      price: String(product.price ?? ''),
      stock: String(product.stock ?? ''),
      image: product.image || '',
    })

    setPreviewError(false)
    setError('')
    setShowForm(true)
  }

  // ADD OR UPDATE PRODUCT
  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      setSaving(true)
      setError('')

      const token = localStorage.getItem('lunaToken')

      if (!token) {
        throw new Error('Please login as admin first.')
      }

      const productData = {
        name: formData.name.trim(),
        description: formData.name.trim(),
        category: formData.category,
        price: Number(formData.price),
        stock: Number(formData.stock),
        image: formData.image.trim(),
      }

      const url = editingId
        ? `${API_URL}/${editingId}`
        : API_URL

      const method = editingId ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(productData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to save product.')
      }

      if (editingId) {
        setProducts((previous) =>
          previous.map((product) =>
            product._id === editingId ? data.product : product
          )
        )
      } else {
        setProducts((previous) => [
          data.product,
          ...previous,
        ])
      }

      setFormData(emptyForm)
      setEditingId(null)
      setShowForm(false)
      setPreviewError(false)
    } catch (error) {
      setError(error.message)
    } finally {
      setSaving(false)
    }
  }

  // DELETE PRODUCT
  const deleteProduct = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this product?'
    )

    if (!confirmed) return

    try {
      setError('')

      const token = localStorage.getItem('lunaToken')

      if (!token) {
        throw new Error('Please login as admin first.')
      }

      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to delete product.')
      }

      setProducts((previous) =>
        previous.filter((product) => product._id !== id)
      )
    } catch (error) {
      setError(error.message)
    }
  }

  // SEARCH PRODUCTS
  const filteredProducts = products.filter((product) =>
    `${product.name} ${product.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen flex bg-[#f7f3ef]">

      <AdminSidebar />

      <main className="flex-1 min-w-0 p-5 sm:p-8 lg:p-10">

        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <p className="text-xs tracking-[0.25em] text-[#98785f] mb-2">
              LUNA BOUTIQUE / ADMIN
            </p>

            <h1 className="font-serif text-3xl sm:text-4xl text-[#49382e]">
              Products
            </h1>

            <p className="text-sm text-[#9a897d] mt-2">
              Manage your boutique product collection.
            </p>
          </div>

          <button
            onClick={openAddForm}
            className="flex items-center justify-center gap-2 bg-[#49382e] text-white px-5 py-3 rounded-lg text-sm hover:bg-[#765640] transition"
          >
            <HiOutlinePlus className="text-lg" />
            Add New Product
          </button>
        </div>

        {/* ERROR MESSAGE */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg p-4 mb-6 text-sm">
            {error}
          </div>
        )}

        {/* PRODUCT STATISTICS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-7">

          <div className="bg-white rounded-xl border border-[#eee3da] p-5">
            <p className="text-sm text-[#998579]">Total Products</p>
            <h2 className="text-3xl text-[#49382e] mt-2 font-semibold">
              {products.length}
            </h2>
          </div>

          <div className="bg-white rounded-xl border border-[#eee3da] p-5">
            <p className="text-sm text-[#998579]">Total Stock</p>
            <h2 className="text-3xl text-[#49382e] mt-2 font-semibold">
              {products.reduce(
                (total, product) => total + Number(product.stock || 0),
                0
              )}
            </h2>
          </div>

          <div className="bg-white rounded-xl border border-[#eee3da] p-5">
            <p className="text-sm text-[#998579]">Categories</p>
            <h2 className="text-3xl text-[#49382e] mt-2 font-semibold">
              {new Set(products.map((product) => product.category)).size}
            </h2>
          </div>

        </div>

        {/* SEARCH */}
        <div className="bg-white border border-[#eee3da] rounded-xl p-4 mb-6">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products by name or category..."
            className="w-full outline-none text-sm text-[#49382e] placeholder:text-[#b6a79c]"
          />
        </div>

        {/* ADD / EDIT FORM */}
        {showForm && (
          <div className="bg-white border border-[#eee3da] rounded-2xl p-6 mb-7 shadow-sm">

            <div className="flex justify-between items-center mb-6">
              <h2 className="font-serif text-2xl text-[#49382e]">
                {editingId ? 'Edit Product' : 'Add New Product'}
              </h2>

              <button
                type="button"
                onClick={() => {
                  setShowForm(false)
                  setError('')
                }}
                className="text-[#98785f] text-xl"
                aria-label="Close form"
              >
                <HiOutlineXMark />
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 sm:grid-cols-2 gap-5"
            >

              {/* PRODUCT NAME */}
              <div>
                <label className="block text-sm text-[#57463b] mb-2">
                  Product Name
                </label>

                <input
                  name="name"
                  value={formData.name}
                  onChange={updateField}
                  placeholder="Enter product name"
                  required
                  className="w-full border border-[#e4d8cc] rounded-lg px-4 py-3 text-sm outline-none focus:border-[#98785f]"
                />
              </div>

              {/* CATEGORY */}
              <div>
                <label className="block text-sm text-[#57463b] mb-2">
                  Category
                </label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={updateField}
                  className="w-full border border-[#e4d8cc] rounded-lg px-4 py-3 text-sm outline-none focus:border-[#98785f] bg-white"
                >
                  <option>Ethnic Wear</option>
                  <option>Casual Wear</option>
                  <option>Party Wear</option>
                  <option>Western Wear</option>
                  <option>Traditional Wear</option>
                </select>
              </div>

              {/* PRICE */}
              <div>
                <label className="block text-sm text-[#57463b] mb-2">
                  Price (₹)
                </label>

                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={updateField}
                  placeholder="Enter price"
                  min="1"
                  required
                  className="w-full border border-[#e4d8cc] rounded-lg px-4 py-3 text-sm outline-none focus:border-[#98785f]"
                />
              </div>

              {/* STOCK */}
              <div>
                <label className="block text-sm text-[#57463b] mb-2">
                  Available Stock
                </label>

                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={updateField}
                  placeholder="Enter stock quantity"
                  min="0"
                  required
                  className="w-full border border-[#e4d8cc] rounded-lg px-4 py-3 text-sm outline-none focus:border-[#98785f]"
                />
              </div>

              {/* INDIVIDUAL PRODUCT IMAGE */}
              <div className="sm:col-span-2">

                <label className="block text-sm text-[#57463b] mb-2">
                  Product Image URL
                </label>

                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={updateField}
                  placeholder="Paste a unique image URL for this dress"
                  className="w-full border border-[#e4d8cc] rounded-lg px-4 py-3 text-sm outline-none focus:border-[#98785f]"
                />

                <p className="text-xs text-[#a18d7e] mt-2">
                  Add a separate image URL for every product.
                </p>

                {/* IMAGE PREVIEW */}
                {formData.image.trim() && (
                  <div className="mt-5">

                    <p className="text-xs tracking-wider text-[#98785f] mb-3">
                      IMAGE PREVIEW
                    </p>

                    {previewError ? (
                      <div className="w-32 h-40 rounded-lg bg-red-50 border border-red-200 flex flex-col items-center justify-center p-3 text-center">
                        <HiOutlineShoppingBag className="text-2xl text-red-400 mb-2" />
                        <p className="text-xs text-red-500">
                          Image could not be loaded
                        </p>
                      </div>
                    ) : (
                      <img
                        src={formData.image.trim()}
                        alt="Product preview"
                        onLoad={() => setPreviewError(false)}
                        onError={() => setPreviewError(true)}
                        className="w-32 h-40 object-cover rounded-lg border border-[#eee3da] bg-[#f3e9df]"
                      />
                    )}

                  </div>
                )}

              </div>

              {/* FORM BUTTONS */}
              <div className="sm:col-span-2 flex flex-wrap gap-3">

                <button
                  type="submit"
                  disabled={saving}
                  className="bg-[#49382e] text-white px-7 py-3 rounded-lg text-sm hover:bg-[#765640] transition disabled:opacity-60"
                >
                  {saving
                    ? 'Saving...'
                    : editingId
                      ? 'Update Product'
                      : 'Save Product'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false)
                    setError('')
                  }}
                  className="border border-[#d9c9bb] text-[#765640] px-7 py-3 rounded-lg text-sm hover:bg-[#f7f0e9] transition"
                >
                  Cancel
                </button>

              </div>

            </form>
          </div>
        )}

        {/* PRODUCTS TABLE */}
        <div className="bg-white border border-[#eee3da] rounded-2xl shadow-sm overflow-hidden">

          <div className="p-6 border-b border-[#eee3da]">
            <h2 className="font-serif text-2xl text-[#49382e]">
              Product Collection
            </h2>

            <p className="text-xs text-[#a18d7e] mt-1">
              All products added to your admin collection.
            </p>
          </div>

          {loading ? (
            <div className="text-center py-16 text-[#98785f]">
              Loading products...
            </div>
          ) : filteredProducts.length === 0 ? (

            <div className="text-center py-16 px-4">
              <HiOutlineShoppingBag className="text-4xl text-[#b89b82] mx-auto mb-3" />

              <p className="text-[#49382e] font-medium">
                No products found
              </p>

              <p className="text-sm text-[#a18d7e] mt-2">
                Add a new product or try another search.
              </p>
            </div>

          ) : (

            <div className="overflow-x-auto">
              <table className="w-full min-w-[750px] text-left">

                <thead>
                  <tr className="bg-[#faf7f4] text-xs text-[#a18d7e]">
                    <th className="px-6 py-4 font-medium">PRODUCT</th>
                    <th className="px-6 py-4 font-medium">CATEGORY</th>
                    <th className="px-6 py-4 font-medium">PRICE</th>
                    <th className="px-6 py-4 font-medium">STOCK</th>
                    <th className="px-6 py-4 font-medium">ACTIONS</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredProducts.map((product) => (

                    <tr
                      key={product._id}
                      className="border-t border-[#f2ebe5] text-sm"
                    >

                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">

                          {product.image ? (
                            <img
                              src={product.image}
                              alt={product.name}
                              onError={(e) => {
                                e.currentTarget.style.display = 'none'
                              }}
                              className="w-12 h-14 rounded-lg object-cover bg-[#f3e9df]"
                            />
                          ) : (
                            <div className="w-12 h-14 rounded-lg bg-[#f3e9df] flex items-center justify-center">
                              <HiOutlineShoppingBag className="text-xl text-[#98785f]" />
                            </div>
                          )}

                          <span className="font-medium text-[#49382e]">
                            {product.name}
                          </span>

                        </div>
                      </td>

                      <td className="px-6 py-4 text-[#8c7b70]">
                        {product.category}
                      </td>

                      <td className="px-6 py-4 font-medium text-[#49382e]">
                        ₹{Number(product.price).toLocaleString('en-IN')}
                      </td>

                      <td className="px-6 py-4 text-[#8c7b70]">
                        {product.stock}
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">

                          <button
                            onClick={() => openEditForm(product)}
                            title="Edit product"
                            className="text-[#98785f] hover:text-[#49382e] text-xl"
                          >
                            <HiOutlinePencilSquare />
                          </button>

                          <button
                            onClick={() => deleteProduct(product._id)}
                            title="Delete product"
                            className="text-red-500 hover:text-red-700 text-xl"
                          >
                            <HiOutlineTrash />
                          </button>

                        </div>
                      </td>

                    </tr>

                  ))}
                </tbody>

              </table>
            </div>

          )}

        </div>

      </main>
    </div>
  )
}

export default AdminProducts
