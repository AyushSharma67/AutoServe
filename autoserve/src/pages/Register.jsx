import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import API from '../api'
export default function Register() {
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '',
    phone: '', vehicleNumber: '', vehicleModel: '', password: '', confirmPassword: ''
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const { login } = useAuth()
  const navigate = useNavigate()

  const update = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    setErrors(prev => ({ ...prev, [field]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.firstName.trim()) e.firstName = 'Required'
    if (!form.lastName.trim()) e.lastName = 'Required'
    if (!form.email.includes('@')) e.email = 'Invalid email'
    if (form.phone.length < 10) e.phone = 'Invalid phone number'
    if (!form.vehicleNumber.trim()) e.vehicleNumber = 'Required'
    if (!form.vehicleModel.trim()) e.vehicleModel = 'Required'
    if (form.password.length < 6) e.password = 'Min 6 characters'
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match'
    return e
  }

  // const handleSubmit = async (e) => {
  //   e.preventDefault()
  //   const errs = validate()
  //   if (Object.keys(errs).length > 0) {
  //     setErrors(errs)
  //     return
  //   }

  //   setLoading(true)
  //   await new Promise(res => setTimeout(res, 800))

  //   // TODO: Replace with real API call → POST /api/auth/register
  //   const userData = {
  //     name: `${form.firstName} ${form.lastName}`,
  //     email: form.email,
  //     role: 'Customer',
  //     vehicleNumber: form.vehicleNumber,
  //     vehicleModel: form.vehicleModel,
  //     token: 'mock-jwt-token'
  //   }
  //   login(userData)
  //   navigate('/dashboard')
  //   setLoading(false)
  // }


  const handleSubmit = async (e) => {
  e.preventDefault()

  const errs = validate()

  if (Object.keys(errs).length > 0) {
    setErrors(errs)
    return
  }

  setLoading(true)

  try {
    const payload = {
      name: `${form.firstName} ${form.lastName}`,
      email: form.email,
      phone: form.phone,
      password: form.password,
      vehicleNumber: form.vehicleNumber,
      vehicleType: form.vehicleModel,
      role: 'customer'
    }

    const res = await API.post('/api/auth/register', payload)

    const userData = {
    ...res.data.user,
    token: 'demo-token'
  }

    login(userData)

    alert("Registration Successful")
    navigate('/dashboard')

  }catch (error) {
  console.log(error)
  console.log(error.response?.data)

  alert(
    error.response?.data?.message ||
    error.message ||
    "Registration Failed"
  )
}
   finally {
    setLoading(false)
  }
}
  return (
    <div className="auth-wrap">
      <div className="auth-card" style={{ width: 400 }}>
        <div className="auth-logo">
          <div className="auth-logo-icon">
            <svg viewBox="0 0 24 24" fill="white" width="18" height="18">
              <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
            </svg>
          </div>
          <span className="auth-logo-text">AutoServe</span>
        </div>

        <h1 className="auth-title">Create account</h1>
        <p className="auth-sub">Register as a new customer</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-row">
            <div className="form-group">
              <label>First Name</label>
              <input value={form.firstName} onChange={e => update('firstName', e.target.value)} placeholder="name" />
              {errors.firstName && <span className="field-error">{errors.firstName}</span>}
            </div>
            <div className="form-group">
              <label>Last Name</label>
              <input value={form.lastName} onChange={e => update('lastName', e.target.value)} placeholder="last name" />
              {errors.lastName && <span className="field-error">{errors.lastName}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Email</label>
              <input type="email" value={form.email} onChange={e => update('email', e.target.value)} placeholder="givemail@email.com" />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input value={form.phone} onChange={e => update('phone', e.target.value)} placeholder="9987456231" />
              {errors.phone && <span className="field-error">{errors.phone}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Vehicle Number</label>
              <input value={form.vehicleNumber} onChange={e => update('vehicleNumber', e.target.value)} placeholder="DL 01 AB 1234" />
              {errors.vehicleNumber && <span className="field-error">{errors.vehicleNumber}</span>}
            </div>
            <div className="form-group">
              <label>Vehicle Model</label>
              <input value={form.vehicleModel} onChange={e => update('vehicleModel', e.target.value)} placeholder="Maruti Swift 2021" />
              {errors.vehicleModel && <span className="field-error">{errors.vehicleModel}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Password</label>
              <input type="password" value={form.password} onChange={e => update('password', e.target.value)} placeholder="Min 6 characters" />
              {errors.password && <span className="field-error">{errors.password}</span>}
            </div>
            <div className="form-group">
              <label>Confirm Password</label>
              <input type="password" value={form.confirmPassword} onChange={e => update('confirmPassword', e.target.value)} placeholder="Repeat password" />
              {errors.confirmPassword && <span className="field-error">{errors.confirmPassword}</span>}
            </div>
          </div>

          <button type="submit" className="btn-primary-full" disabled={loading}>
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  )
}
