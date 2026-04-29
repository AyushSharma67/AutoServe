import { useState, useRef, useEffect } from 'react'
import API from '../api'

export default function Documents() {
  const [files, setFiles] = useState([
    {
      name: 'insurance_certificate.pdf',
      size: '245 KB',
      status: 'uploaded'
    },
    {
      name: 'rc_book_scan.jpg',
      size: '1.2 MB',
      status: 'uploaded'
    }
  ])

  const [invoices, setInvoices] = useState([])
  const [dragging, setDragging] = useState(false)

  const inputRef = useRef()

  useEffect(() => {
    fetchInvoices()
  }, [])

  const fetchInvoices = async () => {
    try {
      const res = await API.get('/invoices')
      setInvoices(res.data)
    } catch (error) {
      console.log(error)
    }
  }

  const addFile = (file) => {
    const sizeMB = (file.size / (1024 * 1024)).toFixed(1)

    const sizeStr =
      file.size > 1024 * 1024
        ? `${sizeMB} MB`
        : `${Math.round(file.size / 1024)} KB`

    const entry = {
      name: file.name,
      size: sizeStr,
      status: 'uploading'
    }

    setFiles(prev => [...prev, entry])

    // Demo upload simulation
    setTimeout(() => {
      setFiles(prev =>
        prev.map(f =>
          f.name === file.name
            ? { ...f, status: 'uploaded' }
            : f
        )
      )
    }, 1500)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragging(false)

    Array.from(e.dataTransfer.files).forEach(addFile)
  }

  const handleFileInput = (e) => {
    Array.from(e.target.files).forEach(addFile)
  }

  return (
    <div className="page-content">

      <div className="page-header">
        <div>
          <h1 className="page-title">Documents</h1>
          <p className="page-sub">
            Upload vehicle documents and download service invoices.
          </p>
        </div>
      </div>

      {/* Upload Section */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">
            Upload Vehicle Documents
          </span>
        </div>

        <div
          className={`dropzone ${dragging ? 'dragging' : ''}`}
          onDragOver={(e) => {
            e.preventDefault()
            setDragging(true)
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current.click()}
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="currentColor"
            style={{
              opacity: 0.4,
              marginBottom: 8
            }}
          >
            <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM14 13v4h-4v-4H7l5-5 5 5h-3z"/>
          </svg>

          <p style={{ margin: 0, fontSize: 13 }}>
            Click to upload or drag files here
          </p>

          <p
            style={{
              margin: '4px 0 0',
              fontSize: 11,
              opacity: 0.6
            }}
          >
            PDF, JPG, PNG up to 10MB
          </p>

          <input
            ref={inputRef}
            type="file"
            multiple
            accept=".pdf,.jpg,.png"
            style={{ display: 'none' }}
            onChange={handleFileInput}
          />
        </div>

        <div className="file-list">
          {files.map((f, i) => (
            <div key={i} className="file-item">

              <div className="file-icon">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="#185FA5"
                >
                  <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm4 18H6V4h7v5h5v11z"/>
                </svg>
              </div>

              <span className="file-name">{f.name}</span>

              <span className="file-size">{f.size}</span>

              <span
                className={`badge ${
                  f.status === 'uploaded'
                    ? 'badge-done'
                    : 'badge-progress'
                }`}
                style={{ fontSize: 10 }}
              >
                {f.status === 'uploaded'
                  ? 'Uploaded'
                  : 'Uploading...'}
              </span>

            </div>
          ))}
        </div>
      </div>

      {/* Invoice Section */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">
            Service Invoices
          </span>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Invoice ID</th>
              <th>Service</th>
              <th>Date</th>
              <th>Amount</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {invoices.map(inv => (
              <tr key={inv._id}>

                <td className="id-cell">
                  #{inv._id.slice(-4)}
                </td>

                <td>
                  {inv.serviceType || 'Service Invoice'}
                </td>

                <td>
                  {new Date(
                    inv.generatedAt
                  ).toLocaleDateString()}
                </td>

                <td style={{ fontWeight: 500 }}>
                  ₹{inv.amount}
                </td>

                <td>
                  <button className="btn-outline-sm">
                    Download PDF
                  </button>
                </td>

              </tr>
            ))}
          </tbody>
        </table>

        {invoices.length === 0 && (
          <div className="empty-state">
            No invoices available
          </div>
        )}
      </div>

    </div>
  )
}