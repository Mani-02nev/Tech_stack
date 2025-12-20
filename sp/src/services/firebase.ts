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

import { getFirestore, doc, setDoc, serverTimestamp } from 'firebase/firestore';

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

export const loginWithGoogle = async () => {
    try {
        const result = await signInWithPopup(auth, googleProvider);
        const user = result.user;

        // Save/Update user in Firestore
        await setDoc(doc(db, "users", user.uid), {
            uid: user.uid,
            displayName: user.displayName,
            email: user.email,
            photoURL: user.photoURL,
            lastLogin: serverTimestamp(),
            role: 'User' // Default role
        }, { merge: true });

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
