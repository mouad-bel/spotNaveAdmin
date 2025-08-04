"use client"

import { useState, useEffect } from "react"
import "../styles/Form.css"

function AdminForm({ admin, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "collaborateur",
  })

  const [showPassword, setShowPassword] = useState(false)

  useEffect(() => {
    if (admin) {
      setFormData({
        email: admin.email,
        password: admin.password,
        role: admin.role,
      })
    }
  }, [admin])

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
      <div className="modal-overlay">
        <div className="modal">
          <h3>{admin ? "Edit Admin" : "Add New Admin"}</h3>
          <form onSubmit={handleSubmit} className="professional-form">
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
              />
              <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <div className="form-group">
              <label htmlFor="role">Role</label>
              <select
                  id="role"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              >
                <option value="collaborateur">Collaborateur</option>
                <option value="admin">Administrator</option>
              </select>
            </div>

            <div className="professional-actions">
              <button type="button" className="btn btn-secondary" onClick={onCancel}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                {admin ? "Update Admin" : "Create Admin"}
              </button>
            </div>
          </form>
        </div>
      </div>
  )
}

export default AdminForm
