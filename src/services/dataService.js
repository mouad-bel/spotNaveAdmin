import usersData from "../data/users.json"
import subscriptionsData from "../data/subscriptions.json"
import spotsData from "../data/spots.json"

// Simulate API calls with local storage for persistence
class DataService {
  constructor() {
    this.initializeData()
  }

  initializeData() {
    if (!localStorage.getItem("users")) {
      localStorage.setItem("users", JSON.stringify(usersData.data))
    }
    if (!localStorage.getItem("subscriptions")) {
      localStorage.setItem("subscriptions", JSON.stringify(subscriptionsData.data))
    }
    if (!localStorage.getItem("spots")) {
      localStorage.setItem("spots", JSON.stringify(spotsData.data))
    }
  }

  // Users CRUD
  getUsers() {
    return JSON.parse(localStorage.getItem("users") || "[]")
  }

  getUserById(id) {
    const users = this.getUsers()
    return users.find((user) => user.id === id)
  }

  createUser(user) {
    const users = this.getUsers()
    const newUser = {
      ...user,
      id: Math.max(...users.map((u) => u.id), 0) + 1,
      createdAt: new Date().toISOString(),
    }
    users.push(newUser)
    localStorage.setItem("users", JSON.stringify(users))
    return newUser
  }

  updateUser(id, updatedUser) {
    const users = this.getUsers()
    const index = users.findIndex((user) => user.id === id)
    if (index !== -1) {
      users[index] = { ...users[index], ...updatedUser }
      localStorage.setItem("users", JSON.stringify(users))
      return users[index]
    }
    return null
  }

  deleteUser(id) {
    const users = this.getUsers()
    const filteredUsers = users.filter((user) => user.id !== id)
    localStorage.setItem("users", JSON.stringify(filteredUsers))
    return true
  }

  // Subscriptions CRUD
  getSubscriptions() {
    return JSON.parse(localStorage.getItem("subscriptions") || "[]")
  }

  getSubscriptionById(id) {
    const subscriptions = this.getSubscriptions()
    return subscriptions.find((sub) => sub.id === id)
  }

  createSubscription(subscription) {
    const subscriptions = this.getSubscriptions()
    const newSubscription = {
      ...subscription,
      id: Math.max(...subscriptions.map((s) => s.id), 0) + 1,
    }
    subscriptions.push(newSubscription)
    localStorage.setItem("subscriptions", JSON.stringify(subscriptions))
    return newSubscription
  }

  updateSubscription(id, updatedSubscription) {
    const subscriptions = this.getSubscriptions()
    const index = subscriptions.findIndex((sub) => sub.id === id)
    if (index !== -1) {
      subscriptions[index] = { ...subscriptions[index], ...updatedSubscription }
      localStorage.setItem("subscriptions", JSON.stringify(subscriptions))
      return subscriptions[index]
    }
    return null
  }

  deleteSubscription(id) {
    const subscriptions = this.getSubscriptions()
    const filteredSubscriptions = subscriptions.filter((sub) => sub.id !== id)
    localStorage.setItem("subscriptions", JSON.stringify(filteredSubscriptions))
    return true
  }

  // Spots CRUD
  getSpots() {
    return JSON.parse(localStorage.getItem("spots") || "[]")
  }

  getSpotById(id) {
    const spots = this.getSpots()
    return spots.find((spot) => spot.id === id)
  }

  createSpot(spot) {
    const spots = this.getSpots()
    const newSpot = {
      ...spot,
      id: Math.max(...spots.map((s) => s.id), 0) + 1,
    }
    spots.push(newSpot)
    localStorage.setItem("spots", JSON.stringify(spots))
    return newSpot
  }

  updateSpot(id, updatedSpot) {
    const spots = this.getSpots()
    const index = spots.findIndex((spot) => spot.id === id)
    if (index !== -1) {
      spots[index] = { ...spots[index], ...updatedSpot }
      localStorage.setItem("spots", JSON.stringify(spots))
      return spots[index]
    }
    return null
  }

  deleteSpot(id) {
    const spots = this.getSpots()
    const filteredSpots = spots.filter((spot) => spot.id !== id)
    localStorage.setItem("spots", JSON.stringify(filteredSpots))
    return true
  }

  // Separate Users (role: user) from Admins (role: admin/collaborateur)
  getRegularUsers() {
    const users = this.getUsers()
    return users.filter((user) => user.role === "user")
  }

  getAdmins() {
    const users = this.getUsers()
    return users.filter((user) => user.role === "admin" || user.role === "collaborateur")
  }

  // Statistics for regular users
  getUserStats() {
    const users = this.getRegularUsers()
    return {
      total: users.length,
    }
  }

  // Statistics for admins
  getAdminStats() {
    const admins = this.getAdmins()
    return {
      total: admins.length,
      admins: admins.filter((admin) => admin.role === "admin").length,
      collaborateurs: admins.filter((admin) => admin.role === "collaborateur").length,
    }
  }
}

export default new DataService()
