import { useLocation, useNavigate } from 'react-router-dom'

export default function BookingSuccess() {
  const { state } = useLocation()
  const navigate = useNavigate()

  const booking = state?.booking
  const form = state?.form

  const bookingId = booking?._id
    ? '#' + booking._id.slice(-6).toUpperCase()
    : '#SRV-1001'

  return (
    <div className="page-content">
      <div className="success-wrap">

        <div className="success-icon">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="#3B6D11"
          >
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
          </svg>
        </div>

        <h2 className="success-title">
          Booking Confirmed!
        </h2>

        <p className="success-id">
          Service ID: <strong>{bookingId}</strong>
        </p>

        {form && (
          <p className="success-detail">
            {form.serviceType} · {form.date} · {form.timeSlot}
          </p>
        )}

        <p className="success-detail">
          Status: <strong>Pending</strong>
        </p>

        <p className="success-detail">
          Mechanic will be assigned shortly.
        </p>

        <div className="success-actions">

          <button
            className="btn-outline"
            onClick={() => navigate('/book')}
          >
            Book Another
          </button>

          <button
            className="btn-primary"
            onClick={() => navigate('/bookings')}
          >
            View My Bookings
          </button>

        </div>

      </div>
    </div>
  )
}