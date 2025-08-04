"use client"

import { useState, useEffect } from "react"
import "../styles/Form.css"

function UserForm({ user, subscriptions, onSubmit, onCancel, isUserForm = false }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone_number: "",
    address: "",
    city: "",
    postal_code: "",
    photo_url: "",
    subscriptionId: "",
  })

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        phone_number: user.phone_number || "",
        address: user.address || "",
        city: user.city || "",
        postal_code: user.postal_code || "",
        photo_url: user.photo_url || "",
        subscriptionId: user.subscription_id || "",
      })
    }
  }, [user])

  const handleSubmit = (e) => {
    e.preventDefault()
    const submitData = { ...formData }
    if (submitData.subscriptionId) {
      submitData.subscriptionId = submitData.subscriptionId
    }
    onSubmit(submitData)
  }

  return (
      <div className="modal-overlay">
        <div className="modal">
          <h3>{user ? "Edit User" : "Add New User"}</h3>
          <form onSubmit={handleSubmit} className="professional-form">
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
              />
            </div>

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
              <label htmlFor="phone_number">Phone Number</label>
              <input
                  type="tel"
                  id="phone_number"
                  value={formData.phone_number}
                  onChange={(e) => setFormData({ ...formData, phone_number: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label htmlFor="address">Address</label>
              <input
                  type="text"
                  id="address"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label htmlFor="city">City</label>
              <input
                  type="text"
                  id="city"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label htmlFor="postal_code">Postal Code</label>
              <input
                  type="text"
                  id="postal_code"
                  value={formData.postal_code}
                  onChange={(e) => setFormData({ ...formData, postal_code: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label htmlFor="photo_url">Photo URL</label>
              <input
                  type="url"
                  id="photo_url"
                  value={formData.photo_url}
                  onChange={(e) => setFormData({ ...formData, photo_url: e.target.value })}
              />
            </div>

            {isUserForm && (
                <div className="form-group">
                  <label htmlFor="subscription">Subscription Plan</label>
                  <select
                      id="subscription"
                      value={formData.subscriptionId}
                      onChange={(e) => setFormData({ ...formData, subscriptionId: e.target.value })}
                  >
                    <option value="">Select Subscription</option>
                    {subscriptions.map((sub) => (
                        <option key={sub.id} value={sub.id}>
                          {sub.name || sub.type} - ${sub.price}
                        </option>
                    ))}
                  </select>
                </div>
            )}

            <div className="professional-actions">
              <button type="button" className="btn btn-secondary" onClick={onCancel}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                {user ? "Update User" : "Create User"}
              </button>
            </div>
          </form>
        </div>
      </div>
  )
}

export default UserForm
