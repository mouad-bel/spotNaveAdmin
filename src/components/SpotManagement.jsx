"use client"

import { useState, useEffect } from "react"
import firebaseService from "../services/firebaseService"
import EnhancedPagination from "./EnhancedPagination"
import SpotForm from "./SpotForm"
import "../styles/SpotManagement.css"

function SpotManagement() {
  const [spots, setSpots] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const [showForm, setShowForm] = useState(false)
  const [editingSpot, setEditingSpot] = useState(null)
  const [viewingSpot, setViewingSpot] = useState(null)
  const [itemsPerPage, setItemsPerPage] = useState(4)
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(null)

  useEffect(() => {
    loadSpots()
  }, [])

  const loadSpots = async () => {
    try {
      setLoading(true)
      const allSpots = await firebaseService.getSpots()
      setSpots(allSpots)
    } catch (error) {
      console.error("Error loading spots:", error)
      alert("Error loading spots. Please check your Firebase connection.")
    } finally {
      setLoading(false)
    }
  }

  const totalPages = Math.ceil(spots.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedSpots = spots.slice(startIndex, startIndex + itemsPerPage)

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this spot?")) {
      try {
        setActionLoading(id)
        await firebaseService.deleteSpot(id)
        await loadSpots()
      } catch (error) {
        console.error("Error deleting spot:", error)
        alert("Error deleting spot. Please try again.")
      } finally {
        setActionLoading(null)
      }
    }
  }

  const handleEdit = (spot) => {
    setEditingSpot(spot)
    setShowForm(true)
  }

  const handleFormSubmit = async (spotData) => {
    try {
      setActionLoading("form")
      if (editingSpot) {
        await firebaseService.updateSpot(editingSpot.id, spotData)
      } else {
        await firebaseService.createSpot(spotData)
      }
      await loadSpots()
      setShowForm(false)
      setEditingSpot(null)
    } catch (error) {
      console.error("Error saving spot:", error)
      alert("Error saving spot. Please try again.")
    } finally {
      setActionLoading(null)
    }
  }

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading spots from Firebase...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h2>Spot Management</h2>
          <p className="page-subtitle">Total Spots: {spots.length} • Firebase Firestore</p>
        </div>
        <button className="btn-add-new" onClick={() => setShowForm(true)} disabled={actionLoading === "form"}>
          <span className="btn-icon">📍</span>
          <span className="btn-text">{actionLoading === "form" ? "Loading..." : "Add New Spot"}</span>
        </button>
      </div>

      <div className="filters">
        <div className="filter-group">
          <label>Show per page:</label>
          <select
            value={itemsPerPage}
            onChange={(e) => {
              setItemsPerPage(Number.parseInt(e.target.value))
              setCurrentPage(1)
            }}
            className="filter-select"
          >
            <option value={4}>4 spots</option>
            <option value={8}>8 spots</option>
            <option value={12}>12 spots</option>
            <option value={20}>20 spots</option>
          </select>
        </div>
      </div>

      <div className="spots-grid">
        {paginatedSpots.map((spot) => (
          <div key={spot.id} className="spot-card">
            <div className="spot-image">
              <img src={spot.cover || "/placeholder.svg"} alt={spot.name} />
            </div>
            <div className="spot-content">
              <h3>{spot.name}</h3>
              <p className="spot-location">
                {spot.location.city}, {spot.location.country}
              </p>
              <div className="spot-rating">
                ⭐ {spot.rating} ({spot.reviewCount} reviews)
              </div>
              <div className="spot-categories">
                {spot.category.map((cat) => (
                  <span key={cat} className="category-tag">
                    {cat}
                  </span>
                ))}
              </div>
              <div className="spot-actions">
                <button className="btn btn-sm btn-info" onClick={() => setViewingSpot(spot)} disabled={actionLoading}>
                  View
                </button>
                <button className="btn btn-sm btn-secondary" onClick={() => handleEdit(spot)} disabled={actionLoading}>
                  Edit
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(spot.id)}
                  disabled={actionLoading}
                >
                  {actionLoading === spot.id ? "Deleting..." : "Delete"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <EnhancedPagination
        currentPage={currentPage}
        totalPages={totalPages}
        itemsPerPage={itemsPerPage}
        totalItems={spots.length}
        onPageChange={setCurrentPage}
        onItemsPerPageChange={(newSize) => {
          setItemsPerPage(newSize)
          setCurrentPage(1)
        }}
      />

      {showForm && (
        <SpotForm
          spot={editingSpot}
          onSubmit={handleFormSubmit}
          onCancel={() => {
            setShowForm(false)
            setEditingSpot(null)
          }}
          loading={actionLoading === "form"}
        />
      )}

      {viewingSpot && (
        <div className="modal-overlay">
          <div className="modal large">
            <div className="spot-detail">
              <h3>{viewingSpot.name}</h3>
              <div className="spot-gallery">
                {viewingSpot.gallery.map((image, index) => (
                  <img key={index} src={image || "/placeholder.svg"} alt={`${viewingSpot.name} ${index + 1}`} />
                ))}
              </div>
              <div className="spot-info">
                <p>
                  <strong>Description:</strong> {viewingSpot.description}
                </p>
                <p>
                  <strong>Address:</strong> {viewingSpot.location.address}
                </p>
                <p>
                  <strong>Best Time to Visit:</strong> {viewingSpot.bestTimeToVisit}
                </p>
                <p>
                  <strong>Activities:</strong> {viewingSpot.activities.join(", ")}
                </p>
                <p>
                  <strong>Rating:</strong> {viewingSpot.rating} ({viewingSpot.reviewCount} reviews)
                </p>
              </div>
              <button className="btn btn-secondary" onClick={() => setViewingSpot(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default SpotManagement
