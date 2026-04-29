import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import API from '../api'
const SERVICE_TYPES = ['Oil Change', 'Brake Inspection', 'Tyre Rotation', 'AC Repair', 'Full Service', 'Battery Check', 'Engine Tune-up']
const TIME_SLOTS = ['09:00 AM – 11:00 AM', '11:00 AM – 01:00 PM', '02:00 PM – 04:00 PM', '04:00 PM – 06:00 PM']
//const MECHANICS = ['Auto Assign', 'Ravi Kumar (Engine Expert)', 'Suresh M. (Brake & Tyre)', 'Deepak Yadav (Electricals)', 'Priya Kapoor (Tyres & Alignment)']

export default function BookService() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)

  const [form, setForm] = useState({
    serviceType: 'Oil Change',
    date: '',
    timeSlot: TIME_SLOTS[0],
    description: '',
    vehicleNumber: user?.vehicleNumber || '',
    vehicleModel: user?.vehicleType || ''
  })
  const [errors, setErrors] = useState({})

  const update = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    setErrors(prev => ({ ...prev, [field]: '' }))
  }

  const validateStep1 = () => {
    const e = {}
    if (!form.date) e.date = 'Please select a date'
    if (!form.description.trim()) e.description = 'Please describe the issue'
    return e
  }

  const handleNext = () => {
    const e = validateStep1()
    if (Object.keys(e).length > 0) { setErrors(e); return }
    setStep(2)
  }

const handleSubmit = async () => {
  setLoading(true)

  try {
    const payload = {
      customerId: user?._id,
      mechanicId: null,
      serviceDate: form.date,
      timeSlot: form.timeSlot,
      serviceType: form.serviceType,
      issueDescription: form.description,
      vehicleNumber: form.vehicleNumber,
      vehicleModel: form.vehicleModel,
      status: "Pending"
    }

    const res = await API.post('/bookings', payload)

    navigate('/booking-success', {
      state: { booking: res.data, form }
    })

  } catch (error) {
    alert("Booking Failed")
  } finally {
    setLoading(false)
  }
}

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <h1 className="page-title">Book a Service</h1>
          <p className="page-sub">Schedule a new service appointment for your vehicle.</p>
        </div>
      </div>

      <div className="steps-bar">
        {['Service Details', 'Confirm & Book'].map((s, i) => (
          <div key={s} className={`step ${step === i + 1 ? 'active' : ''} ${step > i + 1 ? 'done' : ''}`}>
            <div className="step-num">{step > i + 1 ? '✓' : i + 1}</div>
            <span>{s}</span>
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="card">
          <div className="card-header"><span className="card-title">Service Information</span></div>
          <div className="form-grid">
            <div className="form-group">
              <label>Service Type</label>
              <select value={form.serviceType} onChange={e => update('serviceType', e.target.value)}>
                {SERVICE_TYPES.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Preferred Date</label>
              <input type="date" value={form.date} min={new Date().toISOString().split('T')[0]} onChange={e => update('date', e.target.value)} />
              {errors.date && <span className="field-error">{errors.date}</span>}
            </div>
            <div className="form-group">
              <label>Time Slot</label>
              <select value={form.timeSlot} onChange={e => update('timeSlot', e.target.value)}>
                {TIME_SLOTS.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="form-group full">
              <label>Mechanic Assignment</label>
              <div className="info-box">
                Mechanic will be assigned by service center after booking.
              </div>
            </div>
            <div className="form-group full">
              <label>Issue Description</label>
              <textarea rows={3} value={form.description} onChange={e => update('description', e.target.value)} placeholder="Describe the problem or service needed..." />
              {errors.description && <span className="field-error">{errors.description}</span>}
            </div>
            <div className="form-group">
              <label>Vehicle Number</label>
              <input value={form.vehicleNumber} onChange={e => update('vehicleNumber', e.target.value)} />
            </div>
            <div className="form-group">
              <label>Vehicle Model</label>
              <input value={form.vehicleModel} onChange={e => update('vehicleModel', e.target.value)} />
            </div>
          </div>
          <div className="form-actions">
            <button className="btn-outline" onClick={() => navigate('/dashboard')}>Cancel</button>
            <button className="btn-primary" onClick={handleNext}>Next →</button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="card">
          <div className="card-header"><span className="card-title">Confirm Booking</span></div>
          <div className="confirm-grid">
            <div className="confirm-row"><span>Service Type</span><strong>{form.serviceType}</strong></div>
            <div className="confirm-row"><span>Date</span><strong>{form.date}</strong></div>
            <div className="confirm-row"><span>Time Slot</span><strong>{form.timeSlot}</strong></div>
            <div className="confirm-row"><span>Mechanic</span><strong>Will be assigned later</strong></div>
            <div className="confirm-row"><span>Vehicle</span><strong>{form.vehicleNumber} – {form.vehicleModel}</strong></div>
            <div className="confirm-row"><span>Issue</span><strong>{form.description}</strong></div>
          </div>
          <div className="form-actions">
            <button className="btn-outline" onClick={() => setStep(1)}>← Back</button>
            <button className="btn-primary" onClick={handleSubmit} disabled={loading}>
              {loading ? 'Booking...' : 'Confirm Booking'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
