import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import API from '../api'

export default function MechanicDashboard() {
  const { user } = useAuth()

  const [jobs, setJobs] = useState([])

  useEffect(() => {
    if (user?._id) {
      fetchJobs()
    }
  }, [user])

  const fetchJobs = async () => {
    try {
      const res = await API.get(
        `/api/mechanic/jobs/${user._id}`
      )

      setJobs(res.data)

    } catch (error) {
      console.log(error)
    }
  }

  const updateStatus = async (bookingId, status) => {
    try {
      await API.put(
        `/api/mechanic/status/${bookingId}`,
        { status }
      )

      fetchJobs()

    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <h1 className="page-title">
            Mechanic Dashboard
          </h1>

          <p className="page-sub">
            View assigned service jobs.
          </p>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <span className="card-title">
            My Assigned Jobs
          </span>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Service</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {jobs.map(job => (
              <tr key={job._id}>
                <td>
                  {job.customerId?.name || 'Customer'}
                </td>

                <td>
                  {job.serviceType}
                </td>

                <td>
                  {new Date(job.serviceDate).toLocaleDateString()}
                </td>

                <td>
                  <span
                    className={`badge ${
                      job.status === 'Assigned'
                        ? 'badge-pending'
                        : job.status === 'In Progress'
                        ? 'badge-progress'
                        : 'badge-done'
                    }`}
                  >
                    {job.status}
                  </span>
                </td>

                <td>
                  {job.status === 'Assigned' && (
                    <button
                      className="btn-outline-sm"
                      onClick={() =>
                        updateStatus(
                          job._id,
                          'In Progress'
                        )
                      }
                    >
                      Start
                    </button>
                  )}

                  {job.status === 'In Progress' && (
                    <button
                      className="btn-primary-sm"
                      onClick={() =>
                        updateStatus(
                          job._id,
                          'Completed'
                        )
                      }
                    >
                      Complete
                    </button>
                  )}

                  {job.status === 'Completed' && (
                    <span className="muted">
                      Done
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {jobs.length === 0 && (
          <div className="empty-state">
            No jobs assigned yet.
          </div>
        )}
      </div>
    </div>
  )
}