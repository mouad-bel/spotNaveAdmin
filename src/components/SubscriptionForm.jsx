"use client"

import { useState, useEffect } from "react"
import "../styles/Form.css"

function SubscriptionForm({ subscription, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    name: "",
    type: "",
    price: "",
    description: "",
    features: [""],
    is_active: true,
    has_premium_support: false,
    has_offline_access: false,
    has_advanced_analytics: false,
    max_destinations: "",
  })

  useEffect(() => {
    if (subscription) {
      setFormData({
        name: subscription.name || subscription.type || "",
        type: subscription.type || "",
        price: subscription.price || "",
        description: subscription.description || "",
        features: subscription.features || [""],
        is_active: subscription.is_active !== undefined ? subscription.is_active : true,
        has_premium_support: subscription.has_premium_support || false,
        has_offline_access: subscription.has_offline_access || false,
        has_advanced_analytics: subscription.has_advanced_analytics || false,
        max_destinations: subscription.max_destinations || "",
      })
    }
  }, [subscription])

  const handleSubmit = (e) => {
    e.preventDefault()
    const submitData = {
      ...formData,
      price: Number.parseFloat(formData.price),
      max_destinations: formData.max_destinations ? Number.parseInt(formData.max_destinations) : null,
      features: formData.features.filter((feature) => feature.trim()),
    }
    onSubmit(submitData)
  }

  const handleFeatureChange = (index, value) => {
    const newFeatures = [...formData.features]
    newFeatures[index] = value
    setFormData({ ...formData, features: newFeatures })
  }

  const addFeature = () => {
    setFormData({ ...formData, features: [...formData.features, ""] })
  }

  const removeFeature = (index) => {
    const newFeatures = formData.features.filter((_, i) => i !== index)
    setFormData({ ...formData, features: newFeatures })
  }

  return (
      <div className="modal-overlay">
        <div className="modal large">
          <h3>{subscription ? "Edit Subscription" : "Add New Subscription"}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Name:</label>
                <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                />
              </div>
              <div className="form-group">
                <label>Type:</label>
                <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    required
                >
                  <option value="">Select Type</option>
                  <option value="basic">Basic</option>
                  <option value="premium">Premium</option>
                  <option value="pro">Pro</option>
                  <option value="enterprise">Enterprise</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Price:</label>
                <input
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    required
                />
              </div>
              <div className="form-group">
                <label>Max Destinations:</label>
                <input
                    type="number"
                    value={formData.max_destinations}
                    onChange={(e) => setFormData({ ...formData, max_destinations: e.target.value })}
                    placeholder="Leave empty for unlimited"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Description:</label>
              <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows="3"
              />
            </div>

            <div className="form-group">
              <label>Features:</label>
              {formData.features.map((feature, index) => (
                  <div key={index} className="array-input">
                    <input
                        type="text"
                        value={feature}
                        onChange={(e) => handleFeatureChange(index, e.target.value)}
                        placeholder="Enter feature"
                    />
                    <button type="button" onClick={() => removeFeature(index)}>
                      Remove
                    </button>
                  </div>
              ))}
              <button type="button" onClick={addFeature}>
                Add Feature
              </button>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>
                  <input
                      type="checkbox"
                      checked={formData.is_active}
                      onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                  />
                  Active
                </label>
              </div>
              <div className="form-group">
                <label>
                  <input
                      type="checkbox"
                      checked={formData.has_premium_support}
                      onChange={(e) => setFormData({ ...formData, has_premium_support: e.target.checked })}
                  />
                  Premium Support
                </label>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>
                  <input
                      type="checkbox"
                      checked={formData.has_offline_access}
                      onChange={(e) => setFormData({ ...formData, has_offline_access: e.target.checked })}
                  />
                  Offline Access
                </label>
              </div>
              <div className="form-group">
                <label>
                  <input
                      type="checkbox"
                      checked={formData.has_advanced_analytics}
                      onChange={(e) => setFormData({ ...formData, has_advanced_analytics: e.target.checked })}
                  />
                  Advanced Analytics
                </label>
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                {subscription ? "Update" : "Create"}
              </button>
              <button type="button" className="btn btn-secondary" onClick={onCancel}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
  )
}

export default SubscriptionForm
