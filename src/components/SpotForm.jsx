"use client"

import { useState, useEffect } from "react"
import "../styles/Form.css"

function SpotForm({ spot, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    name: "",
    cover: "",
    gallery: [""],
    location: {
      latitude: "",
      longitude: "",
      address: "",
      city: "",
      country: "",
    },
    category: [""],
    description: "",
    rating: "",
    reviewCount: "",
    bestTimeToVisit: "",
    activities: [""],
    imageSources: [""],
  })

  useEffect(() => {
    if (spot) {
      setFormData({
        name: spot.name,
        cover: spot.cover,
        gallery: spot.gallery,
        location: spot.location,
        category: spot.category,
        description: spot.description,
        rating: spot.rating,
        reviewCount: spot.reviewCount,
        bestTimeToVisit: spot.bestTimeToVisit,
        activities: spot.activities,
        imageSources: spot.imageSources,
      })
    }
  }, [spot])

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit({
      ...formData,
      rating: Number.parseFloat(formData.rating),
      reviewCount: Number.parseInt(formData.reviewCount),
      location: {
        ...formData.location,
        latitude: Number.parseFloat(formData.location.latitude),
        longitude: Number.parseFloat(formData.location.longitude),
      },
      gallery: formData.gallery.filter((url) => url.trim()),
      category: formData.category.filter((cat) => cat.trim()),
      activities: formData.activities.filter((act) => act.trim()),
      imageSources: formData.imageSources.filter((src) => src.trim()),
    })
  }

  const handleArrayChange = (field, index, value) => {
    const newArray = [...formData[field]]
    newArray[index] = value
    setFormData({ ...formData, [field]: newArray })
  }

  const addArrayItem = (field) => {
    setFormData({ ...formData, [field]: [...formData[field], ""] })
  }

  const removeArrayItem = (field, index) => {
    const newArray = formData[field].filter((_, i) => i !== index)
    setFormData({ ...formData, [field]: newArray })
  }

  return (
      <div className="modal-overlay">
        <div className="modal large">
          <h3>{spot ? "Edit Spot" : "Add New Spot"}</h3>
          <form onSubmit={handleSubmit} className="spot-form">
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
                <label>Cover Image URL:</label>
                <input
                    type="url"
                    value={formData.cover}
                    onChange={(e) => setFormData({ ...formData, cover: e.target.value })}
                    required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Gallery URLs:</label>
              {formData.gallery.map((url, index) => (
                  <div key={index} className="array-input">
                    <input type="url" value={url} onChange={(e) => handleArrayChange("gallery", index, e.target.value)} />
                    <button type="button" onClick={() => removeArrayItem("gallery", index)}>
                      Remove
                    </button>
                  </div>
              ))}
              <button type="button" onClick={() => addArrayItem("gallery")}>
                Add Gallery Image
              </button>
            </div>

            <div className="form-section">
              <h4>Location</h4>
              <div className="form-row">
                <div className="form-group">
                  <label>Latitude:</label>
                  <input
                      type="number"
                      step="any"
                      value={formData.location.latitude}
                      onChange={(e) =>
                          setFormData({
                            ...formData,
                            location: { ...formData.location, latitude: e.target.value },
                          })
                      }
                      required
                  />
                </div>
                <div className="form-group">
                  <label>Longitude:</label>
                  <input
                      type="number"
                      step="any"
                      value={formData.location.longitude}
                      onChange={(e) =>
                          setFormData({
                            ...formData,
                            location: { ...formData.location, longitude: e.target.value },
                          })
                      }
                      required
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Address:</label>
                <input
                    type="text"
                    value={formData.location.address}
                    onChange={(e) =>
                        setFormData({
                          ...formData,
                          location: { ...formData.location, address: e.target.value },
                        })
                    }
                    required
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>City:</label>
                  <input
                      type="text"
                      value={formData.location.city}
                      onChange={(e) =>
                          setFormData({
                            ...formData,
                            location: { ...formData.location, city: e.target.value },
                          })
                      }
                      required
                  />
                </div>
                <div className="form-group">
                  <label>Country:</label>
                  <input
                      type="text"
                      value={formData.location.country}
                      onChange={(e) =>
                          setFormData({
                            ...formData,
                            location: { ...formData.location, country: e.target.value },
                          })
                      }
                      required
                  />
                </div>
              </div>
            </div>

            <div className="form-group">
              <label>Categories:</label>
              {formData.category.map((cat, index) => (
                  <div key={index} className="array-input">
                    <input type="text" value={cat} onChange={(e) => handleArrayChange("category", index, e.target.value)} />
                    <button type="button" onClick={() => removeArrayItem("category", index)}>
                      Remove
                    </button>
                  </div>
              ))}
              <button type="button" onClick={() => addArrayItem("category")}>
                Add Category
              </button>
            </div>

            <div className="form-group">
              <label>Description:</label>
              <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Rating:</label>
                <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="5"
                    value={formData.rating}
                    onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
                    required
                />
              </div>
              <div className="form-group">
                <label>Review Count:</label>
                <input
                    type="number"
                    value={formData.reviewCount}
                    onChange={(e) => setFormData({ ...formData, reviewCount: e.target.value })}
                    required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Best Time to Visit:</label>
              <input
                  type="text"
                  value={formData.bestTimeToVisit}
                  onChange={(e) => setFormData({ ...formData, bestTimeToVisit: e.target.value })}
                  required
              />
            </div>

            <div className="form-group">
              <label>Activities:</label>
              {formData.activities.map((activity, index) => (
                  <div key={index} className="array-input">
                    <input
                        type="text"
                        value={activity}
                        onChange={(e) => handleArrayChange("activities", index, e.target.value)}
                    />
                    <button type="button" onClick={() => removeArrayItem("activities", index)}>
                      Remove
                    </button>
                  </div>
              ))}
              <button type="button" onClick={() => addArrayItem("activities")}>
                Add Activity
              </button>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                {spot ? "Update" : "Create"}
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

export default SpotForm
