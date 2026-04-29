import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import API from '../api'



const statusClass = {
  Pending: 'badge-pending',
  Assigned: 'badge-pending',
  'In Progress': 'badge-progress',
  Completed: 'badge-done',
  Cancelled: 'badge-cancelled'
}

export default function Dashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const [bookings, setBookings] = useState([])

  useEffect(() => {
    fetchBookings()
  }, [])

const fetchBookings = async () => {
  try {
    const res = await API.get(
      `/bookings/customer/${user._id}`
    )

    setBookings(res.data)

  } catch (error) {
    console.log(error)
  }
}

  const total = bookings.length
  const pending = bookings.filter(b => b.status === 'Pending').length
  const progress = bookings.filter(b => b.status === 'In Progress').length
  const completed = bookings.filter(b => b.status === 'Completed').length

  const recentBookings = bookings.slice(0, 5)

  return (
    <div className="page-content">

      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-sub">
            Welcome back, {user?.name}
          </p>
        </div>

        <button
          className="btn-primary"
          onClick={() => navigate('/book')}
        >
          + Book Service
        </button>
      </div>

      <div className="metrics-grid">

        <div className="metric-card">
          <div className="metric-label">Total Bookings</div>
          <div className="metric-value">{total}</div>
        </div>

        <div className="metric-card">
          <div className="metric-label">In Progress</div>
          <div className="metric-value">{progress}</div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Completed</div>
          <div className="metric-value">{completed}</div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Pending</div>
          <div className="metric-value">{pending}</div>
        </div>

      </div>

      <div className="card">
        <div className="card-header">
          <span className="card-title">
            Recent Bookings
          </span>

          <button
            className="btn-outline-sm"
            onClick={() => navigate('/bookings')}
          >
            View all
          </button>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Vehicle</th>
              <th>Service</th>
              <th>Date</th>
              <th>Mechanic</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {recentBookings.map((b, index) => (
              <tr key={b._id}>
                <td className="id-cell">
                  #{index + 1001}
                </td>

                <td>{b.vehicleNumber}</td>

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
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  )
}