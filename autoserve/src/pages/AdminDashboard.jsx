import { useEffect, useState } from 'react'
import API from '../api'

export default function AdminDashboard() {
  const [bookings, setBookings] = useState([])
  const [mechanics, setMechanics] = useState([])

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const bookingRes = await API.get('/api/admin/bookings')
      const mechanicRes = await API.get('/api/admin/mechanics')

      setBookings(bookingRes.data)
      setMechanics(mechanicRes.data)
    } catch (error) {
      console.log(error)
    }
  }

  const assignMechanic = async (bookingId, mechanicId) => {
    try {
      await API.put(`/api/admin/assign/${bookingId}`, {
        mechanicId
      })

      fetchData()
    } catch (error) {
      console.log(error)
    }
  }

  const updateStatus = async (bookingId, status) => {
    try {
      await API.put(`/api/admin/status/${bookingId}`, {
        status
      })

      fetchData()
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <h1 className="page-title">Admin Dashboard</h1>
          <p className="page-sub">
            Manage bookings and assign mechanics.
          </p>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <span className="card-title">All Bookings</span>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Service</th>
              <th>Date</th>
              <th>Status</th>
              <th>Mechanic</th>
              <th>Assign</th>
            </tr>
          </thead>

          <tbody>
            {bookings.map(b => (
              <tr key={b._id}>
                <td>{b.customerId?.name || 'Customer'}</td>

                <td>{b.serviceType}</td>

                <td>
                  {new Date(b.serviceDate).toLocaleDateString()}
                </td>

                <td>
                  <select
                    value={b.status}
                    onChange={(e) =>
                      updateStatus(b._id, e.target.value)
                    }
                  >
                    <option>Pending</option>
                    <option>Assigned</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                    <option>Cancelled</option>
                  </select>
                </td>

                <td>
                  {b.mechanicId?.name || 'Not Assigned'}
                </td>

                <td>
                  <select
                    onChange={(e) =>
                      assignMechanic(b._id, e.target.value)
                    }
                    defaultValue=""
                  >
                    <option value="">Select</option>

                    {mechanics.map(m => (
                      <option
                        key={m._id}
                        value={m._id}
                      >
                        {m.name}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {bookings.length === 0 && (
          <div className="empty-state">
            No bookings available
          </div>
        )}
      </div>
    </div>
  )
}