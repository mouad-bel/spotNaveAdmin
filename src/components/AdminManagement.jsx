"use client"

import { useState, useEffect } from "react"
import firebaseService from "../services/firebaseService"
import EnhancedPagination from "./EnhancedPagination"
import AdminForm from "./AdminForm"
import "../styles/AdminManagement.css"

function AdminManagement() {
  const [admins, setAdmins] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(5)
  const [showForm, setShowForm] = useState(false)
  const [editingAdmin, setEditingAdmin] = useState(null)
  const [filterRole, setFilterRole] = useState("all")
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(null)

  useEffect(() => {
    const unsubscribe = firebaseService.onAdminsChange((newAdmins) => {
      setAdmins(newAdmins)
      setLoading(false)
    })

    return () => unsubscribe() // Cleanup listener on unmount
  }, [])

  const filteredAdmins = admins.filter((admin) => filterRole === "all" || admin.role === filterRole)
  const adminCount = filteredAdmins.filter((admin) => admin.role === "admin").length
  const collaborateurCount = filteredAdmins.filter((admin) => admin.role === "collaborateur").length

  const totalPages = Math.ceil(filteredAdmins.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedAdmins = filteredAdmins.slice(startIndex, startIndex + itemsPerPage)

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this admin?")) {
      try {
        setActionLoading(id)
        await firebaseService.deleteAdmin(id)
        // Data will automatically update via real-time listener
      } catch (error) {
        console.error("Error deleting admin:", error)
        alert("Error deleting admin. Please try again.")
      } finally {
        setActionLoading(null)
      }
    }
  }

  const handleEdit = (admin) => {
    setEditingAdmin(admin)
    setShowForm(true)
  }

  const handleFormSubmit = async (adminData) => {
    try {
      setActionLoading("form")
      if (editingAdmin) {
        await firebaseService.updateAdmin(editingAdmin.id, adminData)
      } else {
        await firebaseService.createAdmin(adminData)
      }
      setShowForm(false)
      setEditingAdmin(null)
      // Data will automatically update via real-time listener
    } catch (error) {
      console.error("Error saving admin:", error)
      alert("Error saving admin. Please try again.")
    } finally {
      setActionLoading(null)
    }
  }

  if (loading) {
    return (
        <div className="page-container">
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Loading admins from Firebase...</p>
          </div>
        </div>
    )
  }

  return (
      <div className="page-container">
        <div className="page-header">
          <div>
            <h2>Admin Management</h2>
            <div className="admin-stats">
              <span className="stat-item">Total: {filteredAdmins.length}</span>
              <span className="stat-item">Admins: {adminCount}</span>
              <span className="stat-item">Collaborateurs: {collaborateurCount}</span>
            </div>
          </div>
          <button className="btn-add-new" onClick={() => setShowForm(true)} disabled={actionLoading === "form"}>
            <span className="btn-icon">👨‍💼</span>
            <span className="btn-text">{actionLoading === "form" ? "Loading..." : "Add New Admin"}</span>
          </button>
        </div>

        <div className="filters">
          <div className="filter-group">
            <label>Filter by Role:</label>
            <select
                value={filterRole}
                onChange={(e) => {
                  setFilterRole(e.target.value)
                  setCurrentPage(1)
                }}
                className="filter-select"
            >
              <option value="all">All Roles</option>
              <option value="admin">Admins</option>
              <option value="collaborateur">Collaborateurs</option>
            </select>
          </div>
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
              <option value={5}>5 admins</option>
              <option value={10}>10 admins</option>
              <option value={20}>20 admins</option>
              <option value={50}>50 admins</option>
            </select>
          </div>
        </div>

        <div className="table-container">
          <table className="data-table">
            <thead>
            <tr>
              <th>Email</th>
              <th>Password</th>
              <th>Role</th>
              <th>Created At</th>
              <th>Actions</th>
            </tr>
            </thead>
            <tbody>
            {paginatedAdmins.map((admin) => (
                <tr key={admin.id}>
                  <td>{admin.email}</td>
                  <td>
                    <span className="password-display">{"•".repeat(admin.password?.length || 8)}</span>
                  </td>
                  <td>
                    <span className={`role-badge ${admin.role}`}>{admin.role}</span>
                  </td>
                  <td>{new Date(admin.createdAt).toLocaleDateString()}</td>
                  <td>
                    <button
                        className="btn btn-sm btn-secondary"
                        onClick={() => handleEdit(admin)}
                        disabled={actionLoading}
                    >
                      Edit
                    </button>
                    <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(admin.id)}
                        disabled={actionLoading}
                    >
                      {actionLoading === admin.id ? "Deleting..." : "Delete"}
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
            totalItems={filteredAdmins.length}
            onPageChange={setCurrentPage}
            onItemsPerPageChange={(newSize) => {
              setItemsPerPage(newSize)
              setCurrentPage(1)
            }}
        />

        {showForm && (
            <AdminForm
                admin={editingAdmin}
                onSubmit={handleFormSubmit}
                onCancel={() => {
                  setShowForm(false)
                  setEditingAdmin(null)
                }}
                loading={actionLoading === "form"}
            />
        )}
      </div>
  )
}

export default AdminManagement
