"use client"

import { useState, useEffect } from "react"
import firebaseService from "../services/firebaseService"
import "../styles/Sidebar.css"

function Sidebar({ activeTab, setActiveTab }) {
  const [stats, setStats] = useState({
    users: 0,
    admins: 0,
    collaborateurs: 0,
    subscriptions: 0,
    spots: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribeUsers = firebaseService.onRegularUsersChange((users) => {
      setStats((prevStats) => ({ ...prevStats, users: users.length }))
      setLoading(false)
    })

    const unsubscribeAdmins = firebaseService.onAdminsChange((admins) => {
      const adminCount = admins.filter((admin) => admin.role === "admin").length
      const collaborateurCount = admins.filter((admin) => admin.role === "collaborateur").length
      setStats((prevStats) => ({
        ...prevStats,
        admins: adminCount,
        collaborateurs: collaborateurCount,
      }))
      setLoading(false)
    })

    const unsubscribeSubscriptions = firebaseService.onSubscriptionsChange((subscriptions) => {
      setStats((prevStats) => ({ ...prevStats, subscriptions: subscriptions.length }))
    })

    const unsubscribeSpots = firebaseService.onSpotsChange((spots) => {
      setStats((prevStats) => ({ ...prevStats, spots: spots.length }))
    })

    return () => {
      unsubscribeUsers()
      unsubscribeAdmins()
      unsubscribeSubscriptions()
      unsubscribeSpots()
    }
  }, [])

  const menuItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: "📊",
    },
    {
      id: "users",
      label: "Users",
      icon: "👥",
      count: loading ? "..." : stats.users,
    },
    {
      id: "admins",
      label: "Admins",
      icon: "👨‍💼",
      count: loading ? "..." : stats.admins + stats.collaborateurs,
    },
    {
      id: "subscriptions",
      label: "Subscriptions",
      icon: "💳",
      count: loading ? "..." : stats.subscriptions,
    },
    {
      id: "spots",
      label: "Spots",
      icon: "📍",
      count: loading ? "..." : stats.spots,
    },
  ]

  return (
      <div className="sidebar">
        <div className="sidebar-header">
          <h1>Admin Panel</h1>
          <div className="firebase-indicator">
            <span className="firebase-dot"></span>
            <span className="firebase-text">Firebase Connected</span>
          </div>
        </div>
        <nav className="sidebar-nav">
          {menuItems.map((item) => (
              <button
                  key={item.id}
                  className={`sidebar-item ${activeTab === item.id ? "active" : ""}`}
                  onClick={() => setActiveTab(item.id)}
              >
                <span className="sidebar-icon">{item.icon}</span>
                <span className="sidebar-label">{item.label}</span>
                {item.count !== undefined && <span className="sidebar-count">{item.count}</span>}
              </button>
          ))}
        </nav>
      </div>
  )
}

export default Sidebar
