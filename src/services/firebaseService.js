import {
    collection,
    doc,
    getDocs,
    getDoc,
    addDoc,
    updateDoc,
    deleteDoc,
    query,
    orderBy,
    serverTimestamp,
    onSnapshot,
} from "firebase/firestore"
import { db } from "../config/firebase"

class FirebaseService {
    // Collections - Updated to use your new structure
    USERS_COLLECTION = "users" // For regular users
    ADMINS_COLLECTION = "admins" // For admin and collaborateur roles
    SUBSCRIPTIONS_COLLECTION = "subscriptions"
    DESTINATIONS_COLLECTION = "destinations" // Changed from "spots" to "destinations"

    // Initialize default data (run this once to populate your database)
    async initializeData() {
        try {
            // We'll just check if any user data exists to determine if initialization is needed
            const usersSnapshot = await getDocs(collection(db, this.USERS_COLLECTION))
            const adminsSnapshot = await getDocs(collection(db, this.ADMINS_COLLECTION))
            if (!usersSnapshot.empty || !adminsSnapshot.empty) {
                console.log("Data already exists in Firebase. Skipping app-level initialization.")
                return
            }
            console.log("No data found. Please run 'node scripts/initializeFirebaseData.js' to populate your database.")
        } catch (error) {
            console.error("❌ Error checking initial data:", error)
        }
    }

    // Helper method to convert Firestore timestamp to ISO string
    convertTimestamp(timestamp) {
        if (!timestamp) return new Date().toISOString()
        if (timestamp.toDate) return timestamp.toDate().toISOString()
        return timestamp
    }

    // --- User Management (Regular Users) - Updated structure ---
    async getRegularUsers() {
        try {
            const q = query(collection(db, this.USERS_COLLECTION), orderBy("email", "asc"))
            const querySnapshot = await getDocs(q)
            return querySnapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }))
        } catch (error) {
            console.error("Error getting regular users:", error)
            return []
        }
    }

    async getRegularUserById(id) {
        try {
            const docRef = doc(db, this.USERS_COLLECTION, id)
            const docSnap = await getDoc(docRef)
            if (docSnap.exists()) {
                return {
                    id: docSnap.id,
                    ...docSnap.data(),
                }
            }
            return null
        } catch (error) {
            console.error("Error getting regular user:", error)
            return null
        }
    }

    async createRegularUser(userData) {
        try {
            // Map the form data to your new user structure
            const newUserData = {
                name: userData.name || "",
                email: userData.email,
                phone_number: userData.phone_number || null,
                address: userData.address || null,
                city: userData.city || null,
                postal_code: userData.postal_code || null,
                photo_url: userData.photo_url || null,
                subscription: userData.subscription || null,
                subscription_id: userData.subscriptionId || null,
                id: Math.floor(Math.random() * 1000000000), // Generate random ID as number
            }

            const docRef = await addDoc(collection(db, this.USERS_COLLECTION), newUserData)
            return {
                id: docRef.id,
                ...newUserData,
            }
        } catch (error) {
            console.error("Error creating regular user:", error)
            throw error
        }
    }

    async updateRegularUser(id, userData) {
        try {
            // Map the form data to your new user structure
            const updateData = {
                name: userData.name || "",
                email: userData.email,
                phone_number: userData.phone_number || null,
                address: userData.address || null,
                city: userData.city || null,
                postal_code: userData.postal_code || null,
                photo_url: userData.photo_url || null,
                subscription: userData.subscription || null,
                subscription_id: userData.subscriptionId || null,
            }

            const docRef = doc(db, this.USERS_COLLECTION, id)
            await updateDoc(docRef, updateData)
            return { id, ...updateData }
        } catch (error) {
            console.error("Error updating regular user:", error)
            throw error
        }
    }

    async deleteRegularUser(id) {
        try {
            await deleteDoc(doc(db, this.USERS_COLLECTION, id))
            return true
        } catch (error) {
            console.error("Error deleting regular user:", error)
            throw error
        }
    }

    // --- Admin Management (Admins and Collaborators) - Keep existing structure ---
    async getAdmins() {
        try {
            const q = query(collection(db, this.ADMINS_COLLECTION), orderBy("createdAt", "desc"))
            const querySnapshot = await getDocs(q)
            return querySnapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
                createdAt: this.convertTimestamp(doc.data().createdAt),
            }))
        } catch (error) {
            console.error("Error getting admins:", error)
            return []
        }
    }

    async getAdminById(id) {
        try {
            const docRef = doc(db, this.ADMINS_COLLECTION, id)
            const docSnap = await getDoc(docRef)
            if (docSnap.exists()) {
                return {
                    id: docSnap.id,
                    ...docSnap.data(),
                    createdAt: this.convertTimestamp(docSnap.data().createdAt),
                }
            }
            return null
        } catch (error) {
            console.error("Error getting admin:", error)
            return null
        }
    }

    async createAdmin(adminData) {
        try {
            const docRef = await addDoc(collection(db, this.ADMINS_COLLECTION), {
                ...adminData,
                createdAt: serverTimestamp(),
            })
            return {
                id: docRef.id,
                ...adminData,
                createdAt: new Date().toISOString(),
            }
        } catch (error) {
            console.error("Error creating admin:", error)
            throw error
        }
    }

    async updateAdmin(id, adminData) {
        try {
            const docRef = doc(db, this.ADMINS_COLLECTION, id)
            await updateDoc(docRef, adminData)
            return { id, ...adminData }
        } catch (error) {
            console.error("Error updating admin:", error)
            throw error
        }
    }

    async deleteAdmin(id) {
        try {
            await deleteDoc(doc(db, this.ADMINS_COLLECTION, id))
            return true
        } catch (error) {
            console.error("Error deleting admin:", error)
            throw error
        }
    }

    // --- Subscriptions CRUD - Updated structure ---
    async getSubscriptions() {
        try {
            const querySnapshot = await getDocs(collection(db, this.SUBSCRIPTIONS_COLLECTION))
            return querySnapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
                created_at: this.convertTimestamp(doc.data().created_at),
                updated_at: this.convertTimestamp(doc.data().updated_at),
            }))
        } catch (error) {
            console.error("Error getting subscriptions:", error)
            return []
        }
    }

    async getSubscriptionById(id) {
        try {
            const docRef = doc(db, this.SUBSCRIPTIONS_COLLECTION, id)
            const docSnap = await getDoc(docRef)
            if (docSnap.exists()) {
                return {
                    id: docSnap.id,
                    ...docSnap.data(),
                    created_at: this.convertTimestamp(docSnap.data().created_at),
                    updated_at: this.convertTimestamp(docSnap.data().updated_at),
                }
            }
            return null
        } catch (error) {
            console.error("Error getting subscription:", error)
            return null
        }
    }

    async createSubscription(subscriptionData) {
        try {
            // Map to your new subscription structure
            const newSubscriptionData = {
                name: subscriptionData.name || subscriptionData.type,
                type: subscriptionData.type,
                price: subscriptionData.price,
                description: subscriptionData.description || "",
                features: subscriptionData.features || [],
                is_active: subscriptionData.is_active !== undefined ? subscriptionData.is_active : true,
                has_premium_support: subscriptionData.has_premium_support || false,
                has_offline_access: subscriptionData.has_offline_access || false,
                has_advanced_analytics: subscriptionData.has_advanced_analytics || false,
                max_destinations: subscriptionData.max_destinations || null,
                created_at: serverTimestamp(),
                updated_at: serverTimestamp(),
            }

            const docRef = await addDoc(collection(db, this.SUBSCRIPTIONS_COLLECTION), newSubscriptionData)
            return { id: docRef.id, ...newSubscriptionData }
        } catch (error) {
            console.error("Error creating subscription:", error)
            throw error
        }
    }

    async updateSubscription(id, subscriptionData) {
        try {
            const updateData = {
                name: subscriptionData.name || subscriptionData.type,
                type: subscriptionData.type,
                price: subscriptionData.price,
                description: subscriptionData.description || "",
                features: subscriptionData.features || [],
                is_active: subscriptionData.is_active !== undefined ? subscriptionData.is_active : true,
                has_premium_support: subscriptionData.has_premium_support || false,
                has_offline_access: subscriptionData.has_offline_access || false,
                has_advanced_analytics: subscriptionData.has_advanced_analytics || false,
                max_destinations: subscriptionData.max_destinations || null,
                updated_at: serverTimestamp(),
            }

            const docRef = doc(db, this.SUBSCRIPTIONS_COLLECTION, id)
            await updateDoc(docRef, updateData)
            return { id, ...updateData }
        } catch (error) {
            console.error("Error updating subscription:", error)
            throw error
        }
    }

    async deleteSubscription(id) {
        try {
            await deleteDoc(doc(db, this.SUBSCRIPTIONS_COLLECTION, id))
            return true
        } catch (error) {
            console.error("Error deleting subscription:", error)
            throw error
        }
    }

    // --- Destinations CRUD (internally called "spots" in the app) - Updated structure ---
    async getSpots() {
        try {
            const querySnapshot = await getDocs(collection(db, this.DESTINATIONS_COLLECTION))
            return querySnapshot.docs.map((doc) => {
                const data = doc.data()
                return {
                    id: doc.id,
                    // Map your new structure to the existing app structure
                    name: data.name,
                    cover: data.cover,
                    gallery: data.gallery || [],
                    location: {
                        latitude: data.location?.latitude || 0,
                        longitude: data.location?.longitude || 0,
                        address: data.location?.address || "",
                        city: data.location?.city || "",
                        country: data.location?.country || "",
                    },
                    category: data.category || [],
                    description: data.description || "",
                    rating: data.rating || 0,
                    reviewCount: data.review_count || 0,
                    bestTimeToVisit: data.best_time_to_visit?.notes || "",
                    activities: data.activities || [],
                    imageSources: data.image_sources || [],
                    // Additional fields from your new structure
                    popularScore: data.popular_score || 0,
                    isActive: data.isActive !== undefined ? data.isActive : true,
                    isFeatured: data.isFeatured !== undefined ? data.isFeatured : false,
                    createdAt: this.convertTimestamp(data.createdAt),
                    updatedAt: this.convertTimestamp(data.updatedAt),
                    createdBy: data.createdBy || "",
                }
            })
        } catch (error) {
            console.error("Error getting destinations:", error)
            return []
        }
    }

    async getSpotById(id) {
        try {
            const docRef = doc(db, this.DESTINATIONS_COLLECTION, id)
            const docSnap = await getDoc(docRef)
            if (docSnap.exists()) {
                const data = docSnap.data()
                return {
                    id: docSnap.id,
                    // Map your new structure to the existing app structure
                    name: data.name,
                    cover: data.cover,
                    gallery: data.gallery || [],
                    location: {
                        latitude: data.location?.latitude || 0,
                        longitude: data.location?.longitude || 0,
                        address: data.location?.address || "",
                        city: data.location?.city || "",
                        country: data.location?.country || "",
                    },
                    category: data.category || [],
                    description: data.description || "",
                    rating: data.rating || 0,
                    reviewCount: data.review_count || 0,
                    bestTimeToVisit: data.best_time_to_visit?.notes || "",
                    activities: data.activities || [],
                    imageSources: data.image_sources || [],
                    // Additional fields
                    popularScore: data.popular_score || 0,
                    isActive: data.isActive !== undefined ? data.isActive : true,
                    isFeatured: data.isFeatured !== undefined ? data.isFeatured : false,
                    createdAt: this.convertTimestamp(data.createdAt),
                    updatedAt: this.convertTimestamp(data.updatedAt),
                    createdBy: data.createdBy || "",
                }
            }
            return null
        } catch (error) {
            console.error("Error getting destination:", error)
            return null
        }
    }

    async createSpot(spotData) {
        try {
            // Map from app structure to your new Firebase structure
            const destinationData = {
                name: spotData.name,
                cover: spotData.cover,
                gallery: spotData.gallery || [],
                location: {
                    latitude: spotData.location?.latitude || 0,
                    longitude: spotData.location?.longitude || 0,
                    address: spotData.location?.address || "",
                    city: spotData.location?.city || "",
                    country: spotData.location?.country || "",
                },
                category: spotData.category || [],
                description: spotData.description || "",
                rating: spotData.rating || 0,
                review_count: spotData.reviewCount || 0,
                best_time_to_visit: {
                    notes: spotData.bestTimeToVisit || "",
                    season: "All Year", // Default value
                    months: [], // Default empty array
                },
                activities: spotData.activities || [],
                image_sources: spotData.imageSources || [],
                popular_score: spotData.popularScore || 0,
                isActive: spotData.isActive !== undefined ? spotData.isActive : true,
                isFeatured: spotData.isFeatured !== undefined ? spotData.isFeatured : false,
                id: Math.floor(Math.random() * 1000000), // Generate random ID as number
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp(),
                createdBy: "admin", // Default value
            }

            const docRef = await addDoc(collection(db, this.DESTINATIONS_COLLECTION), destinationData)
            return { id: docRef.id, ...spotData }
        } catch (error) {
            console.error("Error creating destination:", error)
            throw error
        }
    }

    async updateSpot(id, spotData) {
        try {
            // Map from app structure to your new Firebase structure
            const updateData = {
                name: spotData.name,
                cover: spotData.cover,
                gallery: spotData.gallery || [],
                location: {
                    latitude: spotData.location?.latitude || 0,
                    longitude: spotData.location?.longitude || 0,
                    address: spotData.location?.address || "",
                    city: spotData.location?.city || "",
                    country: spotData.location?.country || "",
                },
                category: spotData.category || [],
                description: spotData.description || "",
                rating: spotData.rating || 0,
                review_count: spotData.reviewCount || 0,
                best_time_to_visit: {
                    notes: spotData.bestTimeToVisit || "",
                    season: "All Year", // Default value
                    months: [], // Default empty array
                },
                activities: spotData.activities || [],
                image_sources: spotData.imageSources || [],
                popular_score: spotData.popularScore || 0,
                isActive: spotData.isActive !== undefined ? spotData.isActive : true,
                isFeatured: spotData.isFeatured !== undefined ? spotData.isFeatured : false,
                updatedAt: serverTimestamp(),
            }

            const docRef = doc(db, this.DESTINATIONS_COLLECTION, id)
            await updateDoc(docRef, updateData)
            return { id, ...spotData }
        } catch (error) {
            console.error("Error updating destination:", error)
            throw error
        }
    }

    async deleteSpot(id) {
        try {
            await deleteDoc(doc(db, this.DESTINATIONS_COLLECTION, id))
            return true
        } catch (error) {
            console.error("Error deleting destination:", error)
            throw error
        }
    }

    // --- Statistics methods (Updated to fetch from both collections) ---
    async getUserStats() {
        try {
            const users = await this.getRegularUsers()
            return {
                total: users.length,
            }
        } catch (error) {
            console.error("Error getting user stats:", error)
            return { total: 0 }
        }
    }

    async getAdminStats() {
        try {
            const admins = await this.getAdmins()
            const adminCount = admins.filter((admin) => admin.role === "admin").length
            const collaborateurCount = admins.filter((admin) => admin.role === "collaborateur").length

            return {
                total: admins.length,
                admins: adminCount,
                collaborateurs: collaborateurCount,
            }
        } catch (error) {
            console.error("Error getting admin stats:", error)
            return { total: 0, admins: 0, collaborateurs: 0 }
        }
    }

    // --- Real-time listeners (Updated for separate collections) ---
    onRegularUsersChange(callback) {
        const q = query(collection(db, this.USERS_COLLECTION), orderBy("email", "asc"))
        return onSnapshot(q, (snapshot) => {
            const users = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }))
            callback(users)
        })
    }

    onAdminsChange(callback) {
        const q = query(collection(db, this.ADMINS_COLLECTION), orderBy("createdAt", "desc"))
        return onSnapshot(q, (snapshot) => {
            const admins = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
                createdAt: this.convertTimestamp(doc.data().createdAt),
            }))
            callback(admins)
        })
    }

    onSubscriptionsChange(callback) {
        return onSnapshot(collection(db, this.SUBSCRIPTIONS_COLLECTION), (snapshot) => {
            const subscriptions = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
                created_at: this.convertTimestamp(doc.data().created_at),
                updated_at: this.convertTimestamp(doc.data().updated_at),
            }))
            callback(subscriptions)
        })
    }

    onSpotsChange(callback) {
        return onSnapshot(collection(db, this.DESTINATIONS_COLLECTION), (snapshot) => {
            const spots = snapshot.docs.map((doc) => {
                const data = doc.data()
                return {
                    id: doc.id,
                    // Map your new structure to the existing app structure
                    name: data.name,
                    cover: data.cover,
                    gallery: data.gallery || [],
                    location: {
                        latitude: data.location?.latitude || 0,
                        longitude: data.location?.longitude || 0,
                        address: data.location?.address || "",
                        city: data.location?.city || "",
                        country: data.location?.country || "",
                    },
                    category: data.category || [],
                    description: data.description || "",
                    rating: data.rating || 0,
                    reviewCount: data.review_count || 0,
                    bestTimeToVisit: data.best_time_to_visit?.notes || "",
                    activities: data.activities || [],
                    imageSources: data.image_sources || [],
                    // Additional fields
                    popularScore: data.popular_score || 0,
                    isActive: data.isActive !== undefined ? data.isActive : true,
                    isFeatured: data.isFeatured !== undefined ? data.isFeatured : false,
                    createdAt: this.convertTimestamp(data.createdAt),
                    updatedAt: this.convertTimestamp(data.updatedAt),
                    createdBy: data.createdBy || "",
                }
            })
            callback(spots)
        })
    }
}

export default new FirebaseService()
