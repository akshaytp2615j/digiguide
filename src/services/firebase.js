import { initializeApp } from 'firebase/app';
import { getAuth, signInWithCustomToken, signInAnonymously } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

export const appId = (typeof window !== 'undefined' && window.__app_id) ? window.__app_id : 'digi-guide-final';

export const setupFirebase = async () => {
    let firebaseConfig = {};
    if (typeof window !== 'undefined' && window.__firebase_config) {
        try {
            firebaseConfig = JSON.parse(window.__firebase_config);
        } catch (e) {
            console.error("Failed to parse __firebase_config", e);
        }
    } else {
        // Fallback to Env Vars for local dev
        firebaseConfig = {
            apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
            authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
            projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
            storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
            messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
            appId: import.meta.env.VITE_FIREBASE_APP_ID
        };
    }

    // Remove undefined keys
    Object.keys(firebaseConfig).forEach(key => firebaseConfig[key] === undefined && delete firebaseConfig[key]);

    if (Object.keys(firebaseConfig).length === 0) {
        console.warn("⚠️ Firebase Config Missing - App will run in Offline Mode");
        return { db: null, auth: null };
    }

    try {
        const app = initializeApp(firebaseConfig);
        const db = getFirestore(app);
        const auth = getAuth(app);

        const initialAuthToken = (typeof window !== 'undefined' && window.__initial_auth_token) ? window.__initial_auth_token : null;

        if (initialAuthToken) {
            await signInWithCustomToken(auth, initialAuthToken);
        } else {
            await signInAnonymously(auth);
        }
        return { db, auth };
    } catch (error) {
        console.error("Firebase Init Error (App will run in Offline Mode):", error);
        return { db: null, auth: null };
    }
};
