import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged, type User } from 'firebase/auth';

const firebaseConfig = {
    apiKey: "AIzaSyDS_14Dr4swYDfSUPK7pQ0M1JYjQseYBJg",
    authDomain: "resume-atho.firebaseapp.com",
    projectId: "resume-atho",
    storageBucket: "resume-atho.firebasestorage.app",
    messagingSenderId: "367159320578",
    appId: "1:367159320578:web:f79da0727d7eb8ba8f871b",
    measurementId: "G-R83R1CH1LP"
};

import { getFirestore, doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

export const syncUserProfile = async (user: User) => {
    try {
        const userRef = doc(db, "users", user.uid);
        const userSnap = await getDoc(userRef);

        const isAdmin = user.email === 'karuppasamy.murugesan02@gmail.com';

        const userData = {
            uid: user.uid,
            displayName: user.displayName,
            email: user.email,
            photoURL: user.photoURL,
            lastLogin: serverTimestamp(),
            role: isAdmin ? 'Admin' : 'User'
        };

        if (userSnap.exists()) {
            await setDoc(userRef, userData, { merge: true });
        } else {
            await setDoc(userRef, {
                ...userData,
                createdAt: serverTimestamp()
            });
        }
    } catch (error) {
        console.error("Error syncing user profile:", error);
    }
};

export const loginWithGoogle = async () => {
    try {
        const result = await signInWithPopup(auth, googleProvider);
        const user = result.user;
        await syncUserProfile(user);
        return user;
    } catch (error) {
        console.error("Error signing in with Google", error);
        throw error;
    }
};

export const logout = async () => {
    try {
        await signOut(auth);
    } catch (error) {
        console.error("Error signing out", error);
        throw error;
    }
};

// Helper hook can be added here or in a separate file
export { onAuthStateChanged };
export type { User };
