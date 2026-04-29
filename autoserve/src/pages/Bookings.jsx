import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import API from '../api'

const statusClass = {
  Pending: 'badge-pending',
  Assigned: 'badge-pending',
  'In Progress': 'badge-progress',
  Completed: 'badge-done',
  Cancelled: 'badge-cancelled'
}

export default function Bookings() {
  const { user } = useAuth()
  const [filter, setFilter] = useState('All')
  const [bookings, setBookings] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    if (user?._id) {
      fetchBookings()
    }
  }, [user])

  const fetchBookings = async () => {
    try {
      const res = await API.get(`/bookings/customer/${user._id}`)
      setBookings(res.data)
    } catch (error) {
      console.log(error)
    }
  }

  const filtered =
    filter === 'All'
      ? bookings
      : bookings.filter(b => b.status === filter)

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <h1 className="page-title">My Bookings</h1>
          <p className="page-sub">
            Track and manage all your service appointments.
          </p>
        </div>

        <button
          className="btn-primary"
          onClick={() => navigate('/book')}
        >
          + New Booking
        </button>
      </div>

      <div className="card">
        <div className="card-header">
          <span className="card-title">All Service Bookings</span>

          <select
            className="filter-select"
            value={filter}
            onChange={e => setFilter(e.target.value)}
          >
            {['All', 'Pending', 'Assigned', 'In Progress', 'Completed', 'Cancelled'].map(s => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Service</th>
              <th>Date</th>
              <th>Mechanic</th>
              <th>Status</th>
              <th>Invoice</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((b, index) => (
              <tr key={b._id}>
                <td className="id-cell">#{index + 1001}</td>

                <td>{b.serviceType}</td>

                <td>
                  {new Date(b.serviceDate).toLocaleDateString()}
                </td>

                <td>
                  {b.mechanicId?.name || 'Awaiting Assignment'}
                </td>

                <td>
                  <span className={`badge ${statusClass[b.status]}`}>
                    {b.status}
                  </span>
                </td>

                <td>
                  {b.status === 'Completed'
                    ? <button className="btn-outline-sm">Download</button>
                    : <span className="muted">Not available</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <div className="empty-state">
            No bookings found
          </div>
        )}
      </div>
    </div>
  )
}