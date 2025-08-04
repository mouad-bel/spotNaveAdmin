"use client"

import { useState, useEffect } from "react"
import firebaseService from "../services/firebaseService"
import EnhancedPagination from "./EnhancedPagination"
import SubscriptionForm from "./SubscriptionForm"
import "../styles/SubscriptionManagement.css"

function SubscriptionManagement() {
  const [subscriptions, setSubscriptions] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const [showForm, setShowForm] = useState(false)
  const [editingSubscription, setEditingSubscription] = useState(null)
  const [itemsPerPage, setItemsPerPage] = useState(5)
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(null)

  useEffect(() => {
    const unsubscribe = firebaseService.onSubscriptionsChange((newSubscriptions) => {
      setSubscriptions(newSubscriptions)
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  const totalPages = Math.ceil(subscriptions.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedSubscriptions = subscriptions.slice(startIndex, startIndex + itemsPerPage)

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this subscription?")) {
      try {
        setActionLoading(id)
        await firebaseService.deleteSubscription(id)
      } catch (error) {
        console.error("Error deleting subscription:", error)
        alert("Error deleting subscription. Please try again.")
      } finally {
        setActionLoading(null)
      }
    }
  }

  const handleEdit = (subscription) => {
    setEditingSubscription(subscription)
    setShowForm(true)
  }

  const handleFormSubmit = async (subscriptionData) => {
    try {
      setActionLoading("form")
      if (editingSubscription) {
        await firebaseService.updateSubscription(editingSubscription.id, subscriptionData)
      } else {
        await firebaseService.createSubscription(subscriptionData)
      }
      setShowForm(false)
      setEditingSubscription(null)
    } catch (error) {
      console.error("Error saving subscription:", error)
      alert("Error saving subscription. Please try again.")
    } finally {
      setActionLoading(null)
    }
  }

  if (loading) {
    return (
        <div className="page-container">
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Loading subscriptions from Firebase...</p>
          </div>
        </div>
    )
  }

  return (
      <div className="page-container">
        <div className="page-header">
          <div>
            <h2>Subscription Management</h2>
            <p className="page-subtitle">Total Subscriptions: {subscriptions.length} • Firebase Firestore</p>
          </div>
          <button className="btn-add-new" onClick={() => setShowForm(true)} disabled={actionLoading === "form"}>
            <span className="btn-icon">💳</span>
            <span className="btn-text">{actionLoading === "form" ? "Loading..." : "Add New Subscription"}</span>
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
              <option value={5}>5 subscriptions</option>
              <option value={10}>10 subscriptions</option>
              <option value={20}>20 subscriptions</option>
              <option value={50}>50 subscriptions</option>
            </select>
          </div>
        </div>

        <div className="table-container">
          <table className="data-table">
            <thead>
            <tr>
              <th>Name</th>
              <th>Type</th>
              <th>Price</th>
              <th>Features</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
            </thead>
            <tbody>
            {paginatedSubscriptions.map((subscription) => (
                <tr key={subscription.id}>
                  <td>{subscription.name || subscription.type}</td>
                  <td>
                    <span className="subscription-badge">{subscription.type}</span>
                  </td>
                  <td>${subscription.price}</td>
                  <td>
                    <div className="features-list">
                      {(subscription.features || []).slice(0, 2).map((feature, index) => (
                          <span key={index} className="feature-tag">
                        {feature}
                      </span>
                      ))}
                      {(subscription.features || []).length > 2 && (
                          <span className="feature-more">+{subscription.features.length - 2} more</span>
                      )}
                    </div>
                  </td>
                  <td>
                  <span className={`status-badge ${subscription.is_active ? "active" : "inactive"}`}>
                    {subscription.is_active ? "Active" : "Inactive"}
                  </span>
                  </td>
                  <td>
                    <button
                        className="btn btn-sm btn-secondary"
                        onClick={() => handleEdit(subscription)}
                        disabled={actionLoading}
                    >
                      Edit
                    </button>
                    <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(subscription.id)}
                        disabled={actionLoading}
                    >
                      {actionLoading === subscription.id ? "Deleting..." : "Delete"}
                    </button>
                  </td>
                </tr>
            ))}
            </tbody>
          </table>
        </div>

        <EnhancedPagination
            currentPage={currentPage}
            totalPages={totalPages}
            itemsPerPage={itemsPerPage}
            totalItems={subscriptions.length}
            onPageChange={setCurrentPage}
            onItemsPerPageChange={(newSize) => {
              setItemsPerPage(newSize)
              setCurrentPage(1)
            }}
        />

        {showForm && (
            <SubscriptionForm
                subscription={editingSubscription}
                onSubmit={handleFormSubmit}
                onCancel={() => {
                  setShowForm(false)
                  setEditingSubscription(null)
                }}
                loading={actionLoading === "form"}
            />
        )}
      </div>
  )
}

export default SubscriptionManagement
