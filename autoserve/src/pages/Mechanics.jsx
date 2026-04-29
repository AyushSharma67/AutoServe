import { useState, useEffect } from 'react'
import API from '../api'

export default function Mechanics() {
  const [mechanics, setMechanics] = useState([])

  useEffect(() => {
    fetchMechanics()
  }, [])

  const fetchMechanics = async () => {
    try {
      const res = await API.get('/mechanics')
      setMechanics(res.data)
    } catch (error) {
      console.log(error)
    }
  }

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <h1 className="page-title">Mechanics</h1>
          <p className="page-sub">
            Browse our certified service technicians.
          </p>
        </div>

        <div className="avail-legend">
          <span className="dot dot-green" /> Available
          <span className="dot dot-red" style={{ marginLeft: 12 }} /> Busy
        </div>
      </div>

      <div className="mechanic-grid">
        {mechanics.map((m) => (
          <div key={m._id} className="mechanic-card">

            <div className="mech-avatar">
              {getInitials(m.name)}
            </div>

            <div className="mech-name">{m.name}</div>

            <div className="mech-spec">
              {m.specialization}
            </div>

            <div className="mech-avail">
              <span
                className={`dot ${
                  m.availability ? 'dot-green' : 'dot-red'
                }`}
              />

              <span
                style={{
                  color: m.availability
                    ? '#3B6D11'
                    : '#A32D2D',
                  fontSize: 12
                }}
              >
                {m.availability ? 'Available' : 'Busy'}
              </span>
            </div>

            <div className="mech-stats">
              Certified Technician
            </div>

          </div>
        ))}
      </div>
    </div>
  )
}