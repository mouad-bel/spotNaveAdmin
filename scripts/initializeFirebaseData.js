import { initializeApp } from "firebase/app"
import { getFirestore, collection, addDoc, getDocs, serverTimestamp, deleteDoc, doc } from "firebase/firestore"

// Your Firebase config
const firebaseConfig = {
    apiKey: "AIzaSyA0YMcgq-RYRUL_gb0ia1fBMw5XjUczq6A",
    authDomain: "spotnave.firebaseapp.com",
    projectId: "spotnave",
    storageBucket: "spotnave.firebasestorage.app",
    messagingSenderId: "869071247901",
    appId: "1:869071247901:web:e4fda189cf9944104944f4",
    measurementId: "G-CWRYGZ5RPG",
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

async function clearCollection(collectionName) {
    const q = collection(db, collectionName)
    const querySnapshot = await getDocs(q)
    const deletePromises = querySnapshot.docs.map((d) => deleteDoc(doc(db, collectionName, d.id)))
    await Promise.all(deletePromises)
    console.log(`🗑️ Cleared existing data in '${collectionName}' collection.`)
}

async function initializeData() {
    try {
        console.log("🚀 Starting Firebase data initialization...")

        // Clear existing data in users and admins collections
        await clearCollection("users")
        await clearCollection("admins")
        await clearCollection("subscriptions")
        await clearCollection("spots")

        console.log("📝 Adding default subscriptions...")

        // Add default subscriptions first
        const defaultSubscriptions = [
            {
                type: "Premium",
                price: 29.99,
                link: "https://example.com/premium",
            },
            {
                type: "Basic",
                price: 9.99,
                link: "https://example.com/basic",
            },
            {
                type: "Pro",
                price: 49.99,
                link: "https://example.com/pro",
            },
            {
                type: "Enterprise",
                price: 99.99,
                link: "https://example.com/enterprise",
            },
            {
                type: "Student",
                price: 4.99,
                link: "https://example.com/student",
            },
        ]

        const subscriptionRefs = []
        for (const subscription of defaultSubscriptions) {
            const docRef = await addDoc(collection(db, "subscriptions"), subscription)
            subscriptionRefs.push(docRef.id)
            console.log(`✅ Added subscription: ${subscription.type}`)
        }

        console.log("👥 Adding default users and admins to separate collections...")

        // Separate users and admins
        const regularUsers = [
            {
                email: "user1@example.com",
                password: "user123",
                role: "user",
                subscriptionId: subscriptionRefs[0], // Premium
                createdAt: serverTimestamp(),
            },
            {
                email: "alice.smith@example.com",
                password: "user456",
                role: "user",
                subscriptionId: subscriptionRefs[1], // Basic
                createdAt: serverTimestamp(),
            },
            {
                email: "bob.johnson@example.com",
                password: "user789",
                role: "user",
                subscriptionId: subscriptionRefs[2], // Pro
                createdAt: serverTimestamp(),
            },
            {
                email: "emma.wilson@example.com",
                password: "user101",
                role: "user",
                subscriptionId: subscriptionRefs[3], // Enterprise
                createdAt: serverTimestamp(),
            },
            {
                email: "student@university.edu",
                password: "student123",
                role: "user",
                subscriptionId: subscriptionRefs[4], // Student
                createdAt: serverTimestamp(),
            },
            {
                email: "david.brown@example.com",
                password: "user202",
                role: "user",
                subscriptionId: subscriptionRefs[0], // Premium
                createdAt: serverTimestamp(),
            },
            {
                email: "lisa.davis@example.com",
                password: "user303",
                role: "user",
                subscriptionId: subscriptionRefs[1], // Basic
                createdAt: serverTimestamp(),
            },
        ]

        const adminUsers = [
            {
                email: "admin@spotnave.com",
                password: "admin123",
                role: "admin",
                createdAt: serverTimestamp(),
            },
            {
                email: "john.admin@spotnave.com",
                password: "admin456",
                role: "admin",
                createdAt: serverTimestamp(),
            },
            {
                email: "collaborator1@spotnave.com",
                password: "collab123",
                role: "collaborateur",
                createdAt: serverTimestamp(),
            },
            {
                email: "sarah.collab@spotnave.com",
                password: "collab456",
                role: "collaborateur",
                createdAt: serverTimestamp(),
            },
            {
                email: "mike.collab@spotnave.com",
                password: "collab789",
                role: "collaborateur",
                createdAt: serverTimestamp(),
            },
        ]

        // Add regular users to 'users' collection
        for (const user of regularUsers) {
            await addDoc(collection(db, "users"), user)
            console.log(`✅ Added regular user: ${user.email}`)
        }

        // Add admin/collaborator users to 'admins' collection
        for (const admin of adminUsers) {
            await addDoc(collection(db, "admins"), admin)
            console.log(`✅ Added admin/collaborator: ${admin.email} (${admin.role})`)
        }

        console.log("📍 Adding default spots...")

        // Add default spots
        const defaultSpots = [
            {
                name: "Eiffel Tower",
                cover: "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=400",
                gallery: [
                    "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=400",
                    "https://images.unsplash.com/photo-1502602898536-47ad22581b52?w=400",
                    "https://images.unsplash.com/photo-1549144511-f099e773c147?w=400",
                ],
                location: {
                    latitude: 48.8584,
                    longitude: 2.2945,
                    address: "Champ de Mars, 5 Avenue Anatole France",
                    city: "Paris",
                    country: "France",
                },
                category: ["Monument", "Tourist Attraction", "Architecture"],
                description:
                    "The Eiffel Tower is a wrought-iron lattice tower on the Champ de Mars in Paris, France. It is named after the engineer Gustave Eiffel, whose company designed and built the tower.",
                rating: 4.8,
                reviewCount: 12345,
                bestTimeToVisit: "April to June, September to November",
                activities: ["Sightseeing", "Photography", "Dining"],
                imageSources: ["Unsplash", "Pixabay"],
            },
            {
                name: "Louvre Museum",
                cover: "https://images.unsplash.com/photo-1566139884456-d736c4b4b2b8?w=400",
                gallery: [
                    "https://images.unsplash.com/photo-1566139884456-d736c4b4b2b8?w=400",
                    "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400",
                    "https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?w=400",
                ],
                location: {
                    latitude: 48.8606,
                    longitude: 2.3376,
                    address: "Rue de Rivoli",
                    city: "Paris",
                    country: "France",
                },
                category: ["Museum", "Art", "Culture", "History"],
                description:
                    "The world's largest art museum and a historic monument in Paris, France. Home to thousands of works of art, including the Mona Lisa and Venus de Milo.",
                rating: 4.7,
                reviewCount: 8765,
                bestTimeToVisit: "October to March",
                activities: ["Art Viewing", "Cultural Tours", "Photography"],
                imageSources: ["Unsplash"],
            },
            {
                name: "Times Square",
                cover: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400",
                gallery: [
                    "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400",
                    "https://images.unsplash.com/photo-1518391846015-55a9cc003b25?w=400",
                    "https://images.unsplash.com/photo-1534430480872-3498386e7856?w=400",
                ],
                location: {
                    latitude: 40.758,
                    longitude: -73.9855,
                    address: "Times Square",
                    city: "New York",
                    country: "USA",
                },
                category: ["Entertainment", "Shopping", "Tourist Attraction"],
                description:
                    "Times Square is a major commercial intersection, tourist destination, entertainment center, and neighborhood in Midtown Manhattan, New York City.",
                rating: 4.3,
                reviewCount: 15420,
                bestTimeToVisit: "Year-round",
                activities: ["Shopping", "Entertainment", "Dining", "Theater"],
                imageSources: ["Unsplash"],
            },
            {
                name: "Tokyo Tower",
                cover: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400",
                gallery: [
                    "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400",
                    "https://images.unsplash.com/photo-1513407030348-c983a97b98d8?w=400",
                    "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=400",
                ],
                location: {
                    latitude: 35.6586,
                    longitude: 139.7454,
                    address: "4 Chome-2-8 Shibakoen, Minato City",
                    city: "Tokyo",
                    country: "Japan",
                },
                category: ["Monument", "Tourist Attraction", "Observation Deck"],
                description:
                    "Tokyo Tower is a communications and observation tower in the Shimbashi district of Minato, Tokyo, Japan. Built in 1958, it is the second-tallest structure in Japan.",
                rating: 4.5,
                reviewCount: 9876,
                bestTimeToVisit: "March to May, September to November",
                activities: ["Sightseeing", "Photography", "Observation"],
                imageSources: ["Unsplash"],
            },
            {
                name: "Sydney Opera House",
                cover: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
                gallery: [
                    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
                    "https://images.unsplash.com/photo-1549180030-48bf079fb38a?w=400",
                    "https://images.unsplash.com/photo-1523059623039-a9ed027e7fad?w=400",
                ],
                location: {
                    latitude: -33.8568,
                    longitude: 151.2153,
                    address: "Bennelong Point",
                    city: "Sydney",
                    country: "Australia",
                },
                category: ["Architecture", "Culture", "Entertainment", "Landmark"],
                description:
                    "The Sydney Opera House is a multi-venue performing arts centre at Sydney Harbour in Sydney, New South Wales, Australia. It is one of the 20th century's most famous and distinctive buildings.",
                rating: 4.9,
                reviewCount: 11234,
                bestTimeToVisit: "September to November, March to May",
                activities: ["Performances", "Tours", "Photography", "Dining"],
                imageSources: ["Unsplash"],
            },
            {
                name: "Machu Picchu",
                cover: "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=400",
                gallery: [
                    "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=400",
                    "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=400",
                    "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?w=400",
                ],
                location: {
                    latitude: -13.1631,
                    longitude: -72.545,
                    address: "08680",
                    city: "Aguas Calientes",
                    country: "Peru",
                },
                category: ["Historical Site", "UNESCO World Heritage", "Adventure", "Hiking"],
                description:
                    "Machu Picchu is a 15th-century Inca citadel located in the Eastern Cordillera of southern Peru. It is located in the Machupicchu District within Urubamba Province above the Sacred Valley.",
                rating: 4.9,
                reviewCount: 7890,
                bestTimeToVisit: "May to September",
                activities: ["Hiking", "Photography", "Historical Tours", "Adventure"],
                imageSources: ["Unsplash"],
            },
        ]

        // Add spots to Firebase
        for (const spot of defaultSpots) {
            await addDoc(collection(db, "spots"), spot)
            console.log(`✅ Added spot: ${spot.name}`)
        }

        console.log("🎉 Successfully initialized Firebase with default data!")
        console.log(`📊 Summary:`)
        console.log(`   • ${defaultSubscriptions.length} subscriptions`)
        console.log(`   • ${regularUsers.length} regular users`)
        console.log(`   • ${adminUsers.length} admins/collaborators`)
        console.log(`   • ${defaultSpots.length} spots`)
    } catch (error) {
        console.error("❌ Error initializing data:", error)
    }
}

// Run the initialization
initializeData()
