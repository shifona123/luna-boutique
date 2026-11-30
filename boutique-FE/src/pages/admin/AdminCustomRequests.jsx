
import { useEffect, useState } from 'react'
import AdminSidebar from '../../components/AdminSidebar'

import {
  HiOutlineScissors,
  HiOutlineMagnifyingGlass,
  HiOutlineEye,
  HiOutlineTrash,
  HiOutlineXMark,
} from 'react-icons/hi2'

const API_URL = 'https://luna-boutique.onrender.com/api/custom-requests'

const statusOptions = [
  'Pending',
  'Reviewed',
  'In Progress',
  'Completed',
  'Cancelled',
]

const statusStyles = {
  Pending: 'bg-yellow-100 text-yellow-700',
  Reviewed: 'bg-blue-100 text-blue-700',
  'In Progress': 'bg-purple-100 text-purple-700',
  Completed: 'bg-green-100 text-green-700',
  Cancelled: 'bg-red-100 text-red-700',
}

const normalizeRequests = (data) => {
  if (!Array.isArray(data)) return []

  return data
    .filter((request) => request && typeof request === 'object')
    .map((request) => ({
      id: String(request._id ?? request.id ?? ''),
      customer: String(
        request.customer ??
        request.customerName ??
        request.name ??
        'Unknown Customer'
      ),
      email: String(request.email ?? ''),
      phone: String(request.phone ?? ''),
      dressStyle: String(
        request.dressStyle ??
        request.style ??
        request.dressType ??
        'Not specified'
      ),
      fabric: String(request.fabric ?? 'Not specified'),
      color: String(request.color ?? 'Not specified'),
      neckStyle: String(
        request.neckStyle ??
        request.neckline ??
        'Not specified'
      ),
      sleeves: String(request.sleeves ?? 'Not specified'),
      dressLength: String(request.dressLength ?? 'Not specified'),
      fit: String(request.fit ?? 'Not specified'),
      waistDesign: String(request.waistDesign ?? 'Not specified'),
      embroidery: String(request.embroidery ?? 'Not specified'),
      lining: String(request.lining ?? 'Not specified'),
      closure: String(request.closure ?? 'Not specified'),
      pockets: String(request.pockets ?? 'Not specified'),
      dupatta: String(request.dupatta ?? 'Not specified'),
      standardSize: String(request.standardSize ?? 'Not specified'),
      measurements:
        request.measurements &&
        typeof request.measurements === 'object'
          ? request.measurements
          : {},
      occasion: String(request.occasion ?? 'Not specified'),
      deliveryDate: String(request.deliveryDate ?? ''),
      notes: String(
        request.notes ??
        request.description ??
        request.additionalNotes ??
        ''
      ),
      date: String(
        request.createdAt ??
        request.date ??
        new Date().toISOString()
      ),
      status: statusOptions.includes(request.status)
        ? request.status
        : 'Pending',
    }))
    .filter((request) => request.id)
}

const AdminCustomRequests = () => {
  const [requests, setRequests] = useState([])
  const [search, setSearch] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('All')
  const [selectedRequest, setSelectedRequest] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // GET CUSTOM REQUESTS FROM MONGODB
  const fetchRequests = async () => {
    try {
      setLoading(true)
      setError('')

      const token = localStorage.getItem('lunaToken')

      if (!token) {
        throw new Error('Please login as an admin to view custom requests.')
      }

      const response = await fetch(API_URL, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to load custom requests.')
      }

      setRequests(normalizeRequests(data.requests))
    } catch (err) {
      console.error('Unable to fetch custom requests:', err)
      setError(err.message || 'Something went wrong while loading requests.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRequests()
  }, [])

  // UPDATE REQUEST STATUS IN MONGODB
  const updateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem('lunaToken')

      if (!token) {
        alert('Please login again as an admin.')
        return
      }

      const response = await fetch(`${API_URL}/${id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to update request status.')
      }

      setRequests((previous) =>
        previous.map((request) =>
          request.id === id
            ? { ...request, status: data.request?.status ?? status }
            : request
        )
      )

      setSelectedRequest((previous) =>
        previous?.id === id
          ? { ...previous, status: data.request?.status ?? status }
          : previous
      )

    } catch (err) {
      console.error('Unable to update request:', err)
      alert(err.message || 'Unable to update request status.')
    }
  }

  // DELETE REQUEST FROM MONGODB
  const deleteRequest = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this custom dress request?'
    )

    if (!confirmed) return

    try {
      const token = localStorage.getItem('lunaToken')

      if (!token) {
        alert('Please login again as an admin.')
        return
      }

      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to delete request.')
      }

      setRequests((previous) =>
        previous.filter((request) => request.id !== id)
      )

      setSelectedRequest((previous) =>
        previous?.id === id ? null : previous
      )

      alert('Custom dress request deleted successfully.')

    } catch (err) {
      console.error('Unable to delete request:', err)
      alert(err.message || 'Unable to delete request.')
    }
  }

  // SEARCH AND FILTER
  const filteredRequests = requests.filter((request) => {
    const searchText = search.toLowerCase()

    const matchesSearch = [
      request.id,
      request.customer,
      request.email,
      request.dressStyle,
    ].some((value) =>
      String(value ?? '').toLowerCase().includes(searchText)
    )

    const matchesStatus =
      selectedStatus === 'All' ||
      request.status === selectedStatus

    return matchesSearch && matchesStatus
  })

  // STATISTICS
  const pendingCount = requests.filter(
    (request) => request.status === 'Pending'
  ).length

  const inProgressCount = requests.filter(
    (request) => request.status === 'In Progress'
  ).length

  const completedCount = requests.filter(
    (request) => request.status === 'Completed'
  ).length

  // FORMAT DATE
  const formatDate = (date) => {
    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) return 'Not available'

    return parsedDate.toLocaleDateString('en-IN')
  }

  return (
    <div className="min-h-screen flex bg-[#f7f3ef]">

      <AdminSidebar />

      <main className="flex-1 min-w-0 p-5 sm:p-8 lg:p-10">

        {/* Header */}
        <div className="mb-8">
          <p className="text-xs tracking-[0.25em] text-[#98785f] mb-2">
            LUNA BOUTIQUE / ADMIN
          </p>

          <h1 className="font-serif text-3xl sm:text-4xl text-[#49382e]">
            Custom Dress Requests
          </h1>

          <p className="text-sm text-[#9a897d] mt-2">
            View and manage your customers' customized dress requests.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-7">

          <div className="bg-white border border-[#eee3da] rounded-xl p-5">
            <p className="text-sm text-[#998579]">
              Total Requests
            </p>

            <h2 className="text-3xl font-semibold text-[#49382e] mt-2">
              {requests.length}
            </h2>
          </div>

          <div className="bg-white border border-[#eee3da] rounded-xl p-5">
            <p className="text-sm text-[#998579]">
              Pending Requests
            </p>

            <h2 className="text-3xl font-semibold text-[#49382e] mt-2">
              {pendingCount}
            </h2>
          </div>

          <div className="bg-white border border-[#eee3da] rounded-xl p-5">
            <p className="text-sm text-[#998579]">
              In Progress
            </p>

            <h2 className="text-3xl font-semibold text-[#49382e] mt-2">
              {inProgressCount}
            </h2>
          </div>

          <div className="bg-white border border-[#eee3da] rounded-xl p-5">
            <p className="text-sm text-[#998579]">
              Completed Requests
            </p>

            <h2 className="text-3xl font-semibold text-[#49382e] mt-2">
              {completedCount}
            </h2>
          </div>

        </div>

        {/* Search and Filter */}
        <div className="bg-white border border-[#eee3da] rounded-xl p-4 mb-6 flex flex-col sm:flex-row gap-4">

          <div className="relative flex-1">
            <HiOutlineMagnifyingGlass className="absolute left-4 top-1/2 -translate-y-1/2 text-[#98785f] text-xl" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search request ID, customer or dress style..."
              className="w-full border border-[#e4d8cc] rounded-lg pl-11 pr-4 py-3 text-sm outline-none focus:border-[#98785f]"
            />
          </div>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="border border-[#e4d8cc] rounded-lg px-4 py-3 text-sm text-[#49382e] outline-none focus:border-[#98785f] bg-white"
          >
            <option value="All">All Requests</option>

            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

        </div>

        {/* Requests Table */}
        <div className="bg-white border border-[#eee3da] rounded-2xl shadow-sm overflow-hidden">

          <div className="p-6 border-b border-[#eee3da]">
            <h2 className="font-serif text-2xl text-[#49382e]">
              All Custom Requests
            </h2>

            <p className="text-xs text-[#a18d7e] mt-1">
              {filteredRequests.length} requests found
            </p>
          </div>

          {loading ? (
            <div className="text-center py-16">
              <p className="text-[#98785f]">
                Loading custom requests...
              </p>
            </div>
          ) : error ? (
            <div className="text-center py-16 px-5">
              <p className="text-red-600 font-medium">
                {error}
              </p>

              <button
                onClick={fetchRequests}
                className="mt-4 bg-[#49382e] text-white px-5 py-2 rounded-lg text-sm hover:bg-[#765640]"
              >
                Try Again
              </button>
            </div>
          ) : filteredRequests.length === 0 ? (
            <div className="text-center py-16 px-5">
              <HiOutlineScissors className="text-4xl text-[#b89b82] mx-auto mb-3" />

              <p className="text-[#49382e] font-medium">
                No custom requests found
              </p>

              <p className="text-sm text-[#a18d7e] mt-2">
                Customer customization requests will appear here when submitted.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-left">

                <thead>
                  <tr className="bg-[#faf7f4] text-xs text-[#a18d7e]">
                    <th className="px-6 py-4 font-medium">REQUEST ID</th>
                    <th className="px-6 py-4 font-medium">CUSTOMER</th>
                    <th className="px-6 py-4 font-medium">DRESS STYLE</th>
                    <th className="px-6 py-4 font-medium">FABRIC</th>
                    <th className="px-6 py-4 font-medium">DATE</th>
                    <th className="px-6 py-4 font-medium">STATUS</th>
                    <th className="px-6 py-4 font-medium">ACTIONS</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredRequests.map((request) => (
                    <tr
                      key={request.id}
                      className="border-t border-[#f2ebe5] text-sm"
                    >
                      <td className="px-6 py-4 font-medium text-[#765640]">
                        #{request.id.slice(-6).toUpperCase()}
                      </td>

                      <td className="px-6 py-4">
                        <p className="font-medium text-[#49382e]">
                          {request.customer}
                        </p>

                        <p className="text-xs text-[#a18d7e] mt-1">
                          {request.email}
                        </p>
                      </td>

                      <td className="px-6 py-4 text-[#8c7b70]">
                        {request.dressStyle}
                      </td>

                      <td className="px-6 py-4 text-[#8c7b70]">
                        {request.fabric}
                      </td>

                      <td className="px-6 py-4 text-[#8c7b70]">
                        {formatDate(request.date)}
                      </td>

                      <td className="px-6 py-4">
                        <select
                          value={request.status}
                          onChange={(e) =>
                            updateStatus(request.id, e.target.value)
                          }
                          className={`rounded-full px-3 py-2 text-xs border-0 outline-none cursor-pointer ${
                            statusStyles[request.status] ||
                            'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {statusOptions.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">

                          <button
                            onClick={() => setSelectedRequest(request)}
                            title="View request"
                            className="text-[#98785f] hover:text-[#49382e] text-xl"
                          >
                            <HiOutlineEye />
                          </button>

                          <button
                            onClick={() => deleteRequest(request.id)}
                            title="Delete request"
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

        {/* Request Details Modal */}
        {selectedRequest && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">

            <div className="bg-white w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl p-6 sm:p-8 shadow-2xl">

              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-xs tracking-widest text-[#98785f]">
                    LUNA BOUTIQUE
                  </p>

                  <h2 className="font-serif text-2xl text-[#49382e] mt-1">
                    Request Details
                  </h2>
                </div>

                <button
                  onClick={() => setSelectedRequest(null)}
                  className="text-[#98785f] text-2xl"
                  aria-label="Close details"
                >
                  <HiOutlineXMark />
                </button>
              </div>

              <div className="space-y-4 text-sm">

                <div className="flex justify-between gap-3">
                  <span className="text-[#a18d7e]">Request ID</span>
                  <span className="text-[#49382e] font-medium">
                    #{selectedRequest.id.slice(-6).toUpperCase()}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#a18d7e]">Customer</span>
                  <span className="text-[#49382e] font-medium text-right">
                    {selectedRequest.customer}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#a18d7e]">Email</span>
                  <span className="text-[#49382e] font-medium text-right">
                    {selectedRequest.email || 'Not provided'}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#a18d7e]">Phone</span>
                  <span className="text-[#49382e] font-medium">
                    {selectedRequest.phone || 'Not provided'}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#a18d7e]">Dress Style</span>
                  <span className="text-[#49382e] font-medium text-right">
                    {selectedRequest.dressStyle}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#a18d7e]">Fabric</span>
                  <span className="text-[#49382e] font-medium">
                    {selectedRequest.fabric}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#a18d7e]">Color</span>
                  <span className="text-[#49382e] font-medium">
                    {selectedRequest.color}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#a18d7e]">Neck Style</span>
                  <span className="text-[#49382e] font-medium">
                    {selectedRequest.neckStyle}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#a18d7e]">Sleeves</span>
                  <span className="text-[#49382e] font-medium">
                    {selectedRequest.sleeves}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#a18d7e]">Dress Length</span>
                  <span className="text-[#49382e] font-medium">
                    {selectedRequest.dressLength}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#a18d7e]">Fit</span>
                  <span className="text-[#49382e] font-medium">
                    {selectedRequest.fit}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#a18d7e]">Waist Design</span>
                  <span className="text-[#49382e] font-medium">
                    {selectedRequest.waistDesign}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#a18d7e]">Embroidery</span>
                  <span className="text-[#49382e] font-medium">
                    {selectedRequest.embroidery}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#a18d7e]">Lining</span>
                  <span className="text-[#49382e] font-medium">
                    {selectedRequest.lining}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#a18d7e]">Closure</span>
                  <span className="text-[#49382e] font-medium">
                    {selectedRequest.closure}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#a18d7e]">Pockets</span>
                  <span className="text-[#49382e] font-medium">
                    {selectedRequest.pockets}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#a18d7e]">Dupatta</span>
                  <span className="text-[#49382e] font-medium">
                    {selectedRequest.dupatta}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#a18d7e]">Standard Size</span>
                  <span className="text-[#49382e] font-medium">
                    {selectedRequest.standardSize}
                  </span>
                </div>

                <div className="border-t border-[#eee3da] pt-4">
                  <h3 className="font-medium text-[#49382e] mb-3">
                    Measurements
                  </h3>

                  {Object.keys(selectedRequest.measurements).length === 0 ? (
                    <p className="text-[#a18d7e]">
                      No measurements provided.
                    </p>
                  ) : (
                    <div className="grid grid-cols-2 gap-3">
                      {Object.entries(selectedRequest.measurements).map(
                        ([key, value]) => (
                          <div
                            key={key}
                            className="bg-[#faf7f4] rounded-lg p-3"
                          >
                            <p className="text-xs text-[#a18d7e] capitalize">
                              {key.replace(/([A-Z])/g, ' $1')}
                            </p>

                            <p className="text-[#49382e] font-medium mt-1">
                              {String(value || 'Not provided')}
                            </p>
                          </div>
                        )
                      )}
                    </div>
                  )}
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#a18d7e]">Occasion</span>
                  <span className="text-[#49382e] font-medium">
                    {selectedRequest.occasion}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#a18d7e]">Delivery Date</span>
                  <span className="text-[#49382e] font-medium">
                    {selectedRequest.deliveryDate
                      ? formatDate(selectedRequest.deliveryDate)
                      : 'Not specified'}
                  </span>
                </div>

                <div className="border-t border-[#eee3da] pt-4">
                  <p className="text-[#a18d7e] mb-2">
                    Additional Notes
                  </p>

                  <p className="text-[#49382e]">
                    {selectedRequest.notes || 'No additional notes.'}
                  </p>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#a18d7e]">Request Date</span>
                  <span className="text-[#49382e] font-medium">
                    {formatDate(selectedRequest.date)}
                  </span>
                </div>

                <div className="flex justify-between items-center gap-3">
                  <span className="text-[#a18d7e]">Status</span>

                  <span
                    className={`px-3 py-1 rounded-full text-xs ${
                      statusStyles[selectedRequest.status] || ''
                    }`}
                  >
                    {selectedRequest.status}
                  </span>
                </div>

              </div>

              <button
                onClick={() => setSelectedRequest(null)}
                className="w-full mt-7 bg-[#49382e] text-white rounded-lg py-3 text-sm hover:bg-[#765640] transition"
              >
                Close
              </button>

            </div>
          </div>
        )}

      </main>
    </div>
  )
}

export default AdminCustomRequests
