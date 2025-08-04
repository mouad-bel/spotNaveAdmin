"use client"

import { useState, useEffect } from "react"
import firebaseService from "../services/firebaseService"
import EnhancedPagination from "./EnhancedPagination"
import UserForm from "./UserForm"
import "../styles/UserManagement.css"

function UserManagement() {
  const [users, setUsers] = useState([])
  const [subscriptions, setSubscriptions] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(5)
  const [showForm, setShowForm] = useState(false)
  const [editingUser, setEditingUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(null)

  useEffect(() => {
    const unsubscribe = firebaseService.onRegularUsersChange((newUsers) => {
      setUsers(newUsers)
      setLoading(false)
    })
    loadSubscriptions()

    return () => unsubscribe() // Cleanup listener on unmount
  }, [])

  const loadSubscriptions = async () => {
    try {
      const allSubscriptions = await firebaseService.getSubscriptions()
      setSubscriptions(allSubscriptions)
    } catch (error) {
      console.error("Error loading subscriptions:", error)
    }
  }

  const totalPages = Math.ceil(users.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedUsers = users.slice(startIndex, startIndex + itemsPerPage)

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        setActionLoading(id)
        await firebaseService.deleteRegularUser(id)
        // Data will automatically update via real-time listener
      } catch (error) {
        console.error("Error deleting user:", error)
        alert("Error deleting user. Please try again.")
      } finally {
        setActionLoading(null)
      }
    }
  }

  const handleEdit = (user) => {
    setEditingUser(user)
    setShowForm(true)
  }

  const handleFormSubmit = async (userData) => {
    try {
      setActionLoading("form")
      if (editingUser) {
        await firebaseService.updateRegularUser(editingUser.id, userData)
      } else {
        await firebaseService.createRegularUser(userData)
      }
      setShowForm(false)
      setEditingUser(null)
      // Data will automatically update via real-time listener
    } catch (error) {
      console.error("Error saving user:", error)
      alert("Error saving user. Please try again.")
    } finally {
      setActionLoading(null)
    }
  }

  const getSubscriptionName = (subscriptionId) => {
    const subscription = subscriptions.find((sub) => sub.id === subscriptionId)
    return subscription ? subscription.name || subscription.type : "No Subscription"
  }

  if (loading) {
    return (
        <div className="page-container">
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Loading users from Firebase...</p>
          </div>
        </div>
    )
  }

  return (
      <div className="page-container">
        <div className="page-header">
          <div>
            <h2>User Management</h2>
            <p className="page-subtitle">Total Users: {users.length} • Firebase Firestore</p>
          </div>
          <button className="btn-add-new" onClick={() => setShowForm(true)} disabled={actionLoading === "form"}>
            <span className="btn-icon">👥</span>
            <span className="btn-text">{actionLoading === "form" ? "Loading..." : "Add New User"}</span>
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
              <option value={5}>5 users</option>
              <option value={10}>10 users</option>
              <option value={20}>20 users</option>
              <option value={50}>50 users</option>
            </select>
          </div>
        </div>

        <div className="table-container">
          <table className="data-table">
            <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>City</th>
              <th>Subscription</th>
              <th>Actions</th>
            </tr>
            </thead>
            <tbody>
            {paginatedUsers.map((user) => (
                <tr key={user.id}>
                  <td>{user.name || "N/A"}</td>
                  <td>{user.email}</td>
                  <td>{user.phone_number || "N/A"}</td>
                  <td>{user.city || "N/A"}</td>
                  <td>
                    <span className="subscription-badge">{getSubscriptionName(user.subscription_id)}</span>
                  </td>
                  <td>
                    <button
                        className="btn btn-sm btn-secondary"
                        onClick={() => handleEdit(user)}
                        disabled={actionLoading}
                    >
                      Edit
                    </button>
                    <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(user.id)}
                        disabled={actionLoading}
                    >
                      {actionLoading === user.id ? "Deleting..." : "Delete"}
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
            totalItems={users.length}
            onPageChange={setCurrentPage}
            onItemsPerPageChange={(newSize) => {
              setItemsPerPage(newSize)
              setCurrentPage(1)
            }}
        />

        {showForm && (
            <UserForm
                user={editingUser}
                subscriptions={subscriptions}
                onSubmit={handleFormSubmit}
                onCancel={() => {
                  setShowForm(false)
                  setEditingUser(null)
                }}
                isUserForm={true}
                loading={actionLoading === "form"}
            />
        )}
      </div>
  )
}

export default UserManagement
