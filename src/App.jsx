"use client"

import { useState, useEffect } from "react"
import Sidebar from "./components/Sidebar"
import Dashboard from "./components/Dashboard"
import UserManagement from "./components/UserManagement"
import AdminManagement from "./components/AdminManagement"
import SubscriptionManagement from "./components/SubscriptionManagement"
import SpotManagement from "./components/SpotManagement"
import firebaseService from "./services/firebaseService"
import "./styles/App.css"

function App() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [isInitializing, setIsInitializing] = useState(true)

  useEffect(() => {
    // Initialize Firebase data on app start
    const initializeApp = async () => {
      try {
        await firebaseService.initializeData()
      } catch (error) {
        console.error("Error initializing app:", error)
      } finally {
        setIsInitializing(false)
      }
    }

    initializeApp()
  }, [])

  const renderContent = () => {
    if (isInitializing) {
      return (
          <div className="initialization-container">
            <div className="loading-spinner"></div>
            <h2>Initializing Application...</h2>
            <p>Setting up Firebase connection and data...</p>
          </div>
      )
    }

    switch (activeTab) {
      case "dashboard":
        return <Dashboard />
      case "users":
        return <UserManagement />
      case "admins":
        return <AdminManagement />
      case "subscriptions":
        return <SubscriptionManagement />
      case "spots":
        return <SpotManagement />
      default:
        return <Dashboard />
    }
  }

  return (
      <div className="app-layout">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="main-content">{renderContent()}</main>
      </div>
  )
}

export default App
