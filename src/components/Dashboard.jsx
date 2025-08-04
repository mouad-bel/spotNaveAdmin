"use client"

import { useState, useEffect } from "react"
import firebaseService from "../services/firebaseService"
import "../styles/Dashboard.css"

function Dashboard() {
  const [stats, setStats] = useState({
    users: { total: 0 },
    admins: { total: 0, admins: 0, collaborateurs: 0 },
    subscriptions: 0,
    spots: 0,
  })
  const [recentActivity, setRecentActivity] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribeUsers = firebaseService.onRegularUsersChange((users) => {
      setStats((prevStats) => ({
        ...prevStats,
        users: { total: users.length },
      }))
      // Combine recent activity from both users and admins
      setRecentActivity((prevActivity) => {
        const newUsersActivity = users.map((u) => ({ ...u, type: "user" }))
        const combined = [...newUsersActivity, ...prevActivity.filter((item) => item.type !== "user")]
        return combined.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5)
      })
      setLoading(false)
    })

    const unsubscribeAdmins = firebaseService.onAdminsChange((admins) => {
      const adminCount = admins.filter((admin) => admin.role === "admin").length
      const collaborateurCount = admins.filter((admin) => admin.role === "collaborateur").length
      setStats((prevStats) => ({
        ...prevStats,
        admins: { total: admins.length, admins: adminCount, collaborateurs: collaborateurCount },
      }))
      // Combine recent activity from both users and admins
      setRecentActivity((prevActivity) => {
        const newAdminsActivity = admins.map((a) => ({ ...a, type: "admin" }))
        const combined = [...newAdminsActivity, ...prevActivity.filter((item) => item.type !== "admin")]
        return combined.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5)
      })
      setLoading(false)
    })

    const unsubscribeSubscriptions = firebaseService.onSubscriptionsChange((subscriptions) => {
      setStats((prevStats) => ({
        ...prevStats,
        subscriptions: subscriptions.length,
      }))
    })

    const unsubscribeSpots = firebaseService.onSpotsChange((spots) => {
      setStats((prevStats) => ({
        ...prevStats,
        spots: spots.length,
      }))
    })

    return () => {
      unsubscribeUsers()
      unsubscribeAdmins()
      unsubscribeSubscriptions()
      unsubscribeSpots()
    }
  }, [])

  // Calculate percentages for the pie chart
  const totalUsers = stats.users.total + stats.admins.total
  const userPercentage = totalUsers > 0 ? (stats.users.total / totalUsers) * 100 : 0
  const adminPercentage = totalUsers > 0 ? (stats.admins.admins / totalUsers) * 100 : 0
  const collaborateurPercentage = totalUsers > 0 ? (stats.admins.collaborateurs / totalUsers) * 100 : 0

  if (loading) {
    return (
        <div className="professional-dashboard">
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Loading dashboard data from Firebase...</p>
          </div>
        </div>
    )
  }

  return (
      <div className="professional-dashboard">
        <div className="dashboard-header">
          <h1>Dashboard Overview</h1>
          <p className="dashboard-subtitle">Real-time data from Firebase Firestore</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-header">
              <h3>Users</h3>
              <div className="stat-icon">👥</div>
            </div>
            <div className="stat-number">{stats.users.total}</div>
            <div className="stat-label">Regular Users</div>
          </div>

          <div className="stat-card">
            <div className="stat-header">
              <h3>Admins</h3>
              <div className="stat-icon">👨‍💼</div>
            </div>
            <div className="stat-number">{stats.admins.admins}</div>
            <div className="stat-label">Administrators</div>
          </div>

          <div className="stat-card">
            <div className="stat-header">
              <h3>Collaborateurs</h3>
              <div className="stat-icon">🤝</div>
            </div>
            <div className="stat-number">{stats.admins.collaborateurs}</div>
            <div className="stat-label">Collaborateurs</div>
          </div>

          <div className="stat-card">
            <div className="stat-header">
              <h3>Subscriptions</h3>
              <div className="stat-icon">💳</div>
            </div>
            <div className="stat-number">{stats.subscriptions}</div>
            <div className="stat-label">Active Plans</div>
          </div>

          <div className="stat-card">
            <div className="stat-header">
              <h3>Spots</h3>
              <div className="stat-icon">📍</div>
            </div>
            <div className="stat-number">{stats.spots}</div>
            <div className="stat-label">Locations</div>
          </div>
        </div>

        <div className="dashboard-content">
          <div className="content-section">
            <div className="section-header">
              <h2>Recent Activity</h2>
              <span className="activity-indicator"></span>
            </div>
            <div className="activity-list">
              {recentActivity.map((item) => (
                  <div key={item.id} className="activity-item">
                    <div className="activity-avatar">{item.email.charAt(0).toUpperCase()}</div>
                    <div className="activity-details">
                      <div className="activity-title">New {item.role} registered</div>
                      <div className="activity-subtitle">{item.email}</div>
                    </div>
                    <div className="activity-time">{new Date(item.createdAt).toLocaleDateString()}</div>
                  </div>
              ))}
            </div>
          </div>

          <div className="content-section">
            <div className="section-header">
              <h2>User Distribution</h2>
            </div>
            <div className="chart-container">
              <div className="pie-chart-wrapper">
                <div className="pie-chart">
                  <div
                      className="pie-segment users-segment"
                      style={{
                        background: `conic-gradient(
                      #2563eb 0deg ${userPercentage * 3.6}deg,
                      #dc2626 ${userPercentage * 3.6}deg ${(userPercentage + adminPercentage) * 3.6}deg,
                      #059669 ${(userPercentage + adminPercentage) * 3.6}deg 360deg
                    )`,
                      }}
                  ></div>
                  <div className="pie-center">
                    <div className="pie-total">{totalUsers}</div>
                    <div className="pie-label">Total</div>
                  </div>
                </div>
              </div>
              <div className="chart-legend">
                <div className="legend-item">
                  <div className="legend-color users-color"></div>
                  <span>Regular Users ({stats.users.total})</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color admins-color"></div>
                  <span>Admins ({stats.admins.admins})</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color collaborators-color"></div>
                  <span>Collaborateurs ({stats.admins.collaborateurs})</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="dashboard-bottom">
          <div className="content-section">
            <div className="section-header">
              <h2>System Overview</h2>
            </div>
            <div className="overview-grid">
              <div className="overview-item">
                <div className="overview-label">Total Users</div>
                <div className="overview-value">{stats.users.total + stats.admins.total}</div>
              </div>
              <div className="overview-item">
                <div className="overview-label">Database</div>
                <div className="overview-value firebase-status">Firebase</div>
              </div>
              <div className="overview-item">
                <div className="overview-label">Active Subscriptions</div>
                <div className="overview-value">{stats.subscriptions}</div>
              </div>
              <div className="overview-item">
                <div className="overview-label">System Status</div>
                <div className="overview-value status-active">Online</div>
              </div>
            </div>
          </div>
        </div>
      </div>
  )
}

export default Dashboard
