import { useEffect, useState } from 'react';
import { auth, type User, db } from '../services/firebase';
import { useNavigate } from 'react-router-dom';
import { Shield, Users, LogOut, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { collection, doc, setDoc, serverTimestamp, onSnapshot } from 'firebase/firestore';

const ADMIN_EMAILS = [
    'karuppasamy.murugesan02@gmail.com',
    'karuppasamy.selvi02@gmail.com'
];

interface FirestoreUser {
    uid: string;
    displayName: string;
    email: string;
    photoURL?: string;
    role: string;
    lastLogin?: any;
}

const Profile = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState<User | null>(null);
    const [isAdmin, setIsAdmin] = useState(false);
    const [allUsers, setAllUsers] = useState<FirestoreUser[]>([]);

    useEffect(() => {
        let unsubscribeSnapshot: (() => void) | undefined;

        const unsubscribeAuth = auth.onAuthStateChanged(async (u) => {
            if (u) {
                setUser(u);

                const userEmail = (u.email || '').toLowerCase().trim();
                const normalizedAdmins = ADMIN_EMAILS.map(e => e.toLowerCase().trim());

                // robust check mirroring render logic
                const isUserAdmin = normalizedAdmins.some(adminEmail => userEmail.includes(adminEmail)) ||
                    userEmail.includes('karuppasamy.murugesan02') ||
                    userEmail.includes('karuppasamy.selvi02');

                console.log("Admin Check (Effect):", isUserAdmin);
                setIsAdmin(isUserAdmin);

                // 1. Force sync current user to DB 
                try {
                    await setDoc(doc(db, "users", u.uid), {
                        uid: u.uid,
                        displayName: u.displayName || 'User',
                        email: u.email || '',
                        photoURL: u.photoURL || '',
                        lastLogin: serverTimestamp(),
                        role: isUserAdmin ? 'Admin' : 'User'
                    }, { merge: true });
                } catch (e) {
                    console.error("Error syncing user to DB:", e);
                }

                // 2. Real-time Listen for Users if Admin
                if (isUserAdmin) {
                    const q = collection(db, "users");
                    unsubscribeSnapshot = onSnapshot(q, (querySnapshot) => {
                        const usersList = querySnapshot.docs.map(doc => doc.data() as FirestoreUser);
                        console.log("Real-time Users Update:", usersList.length);
                        setAllUsers(usersList);
                    }, (error) => {
                        console.error("Error fetching real-time users:", error);
                    });
                }

            } else {
                navigate('/');
            }
        });

        return () => {
            unsubscribeAuth();
            if (unsubscribeSnapshot) unsubscribeSnapshot();
        };
    }, [navigate]);

    if (!user) return null;

    // Emergency Fallback: Calculate Admin status directly in render
    // This ensures that even if state fails, the UI will still show the correct panel
    const userEmailRaw = (user.email || '').toLowerCase();
    const isSystemAdmin = isAdmin ||
        userEmailRaw.includes('karuppasamy.murugesan02') ||
        userEmailRaw.includes('karuppasamy.selvi02');

    return (
        <div className="min-h-screen bg-slate-50 pb-20">
            <div className="max-w-5xl mx-auto px-6">

                {/* Header / Profile Card */}
                <header className="bg-white rounded-[2.5rem] p-10 shadow-[0_20px_60px_rgba(0,0,0,0.05)] border border-slate-100 flex flex-col md:flex-row gap-8 items-center md:items-start relative overflow-hidden mb-12">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary-50 rounded-full -mr-20 -mt-20 blur-3xl opacity-60" />

                    <div className="relative z-10">
                        <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-tr from-primary-500 to-indigo-500 shadow-2xl">
                            <img src={user.photoURL || `https://ui-avatars.com/api/?name=${user.displayName}&background=random`} alt="Profile" className="w-full h-full rounded-full border-4 border-white object-cover" />
                        </div>
                    </div>

                    <div className="flex-1 text-center md:text-left space-y-2 relative z-10 pt-2">
                        <div className="flex items-center justify-center md:justify-start gap-3">
                            <h1 className="text-3xl font-black text-slate-900">{user.displayName}</h1>
                            {isSystemAdmin && (
                                <span className="px-3 py-1 bg-red-100 text-red-600 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1">
                                    <Shield className="w-3 h-3" /> Admin
                                </span>
                            )}
                        </div>
                        <p className="text-slate-500 font-medium">{user.email}</p>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest pt-2">Member since {new Date().getFullYear()}</p>

                        <div className="flex gap-4 justify-center md:justify-start pt-6">
                            <button className="px-6 py-2 bg-slate-100 text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-200 transition-colors">
                                Edit Profile
                            </button>
                            <button
                                onClick={() => auth.signOut()}
                                className="px-6 py-2 bg-red-50 text-red-500 rounded-xl text-xs font-bold hover:bg-red-100 transition-colors flex items-center gap-2"
                            >
                                <LogOut className="w-3 h-3" /> Sign Out
                            </button>
                        </div>
                    </div>
                </header>

                {/* Admin Dashboard Section */}
                {isSystemAdmin ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-6"
                    >
                        {/* Distinct Admin Header */}
                        <div className="bg-slate-900 p-8 rounded-[2rem] text-white overflow-hidden relative shadow-2xl">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/20 rounded-full -mr-20 -mt-20 blur-3xl opacity-50" />

                            <div className="relative z-10 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-md">
                                        <Shield className="w-8 h-8 text-emerald-400" />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-black tracking-tight mb-1">Master Control Panel</h2>
                                        <p className="text-slate-400 text-sm font-medium">Administrator Access Granted</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-3xl font-black text-white leading-none">{allUsers.length}</p>
                                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Total Users</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-[2rem] shadow-xl border border-slate-100 overflow-hidden ring-4 ring-slate-900/5">
                            <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                                <h3 className="font-bold text-slate-900 flex items-center gap-2">
                                    <Users className="w-4 h-4 text-indigo-500" />
                                    Registered Users Database
                                </h3>
                                <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 bg-white px-3 py-1 rounded-full border border-slate-200">
                                    Live Data
                                </div>
                            </div>
                            <table className="w-full text-left">
                                <thead className="bg-slate-50 border-b border-slate-100">
                                    <tr>
                                        <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">User Details</th>
                                        <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Role</th>
                                        <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                                        <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Login</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {allUsers.map((u) => (
                                        <tr key={u.uid} className="hover:bg-slate-50/50 transition-colors group">
                                            <td className="p-6">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-xs overflow-hidden ring-2 ring-white shadow-sm group-hover:ring-indigo-100 transition-all">
                                                        {u.photoURL ? <img src={u.photoURL} alt="" className="w-full h-full object-cover" /> : u.displayName?.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-bold text-slate-900">{u.displayName}</p>
                                                        <p className="text-xs text-slate-400">{u.email}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="p-6">
                                                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${(u.role === 'Admin' || u.email === 'karuppasamy.murugesan02@gmail.com') ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-500'
                                                    }`}>
                                                    {u.role || 'User'}
                                                </span>
                                            </td>
                                            <td className="p-6">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                                    <span className="text-xs font-medium text-slate-600">Active</span>
                                                </div>
                                            </td>
                                            <td className="p-6">
                                                <span className="text-xs font-mono text-slate-500">
                                                    {u.lastLogin?.toDate ? u.lastLogin.toDate().toLocaleDateString() : 'Just Now'}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                    {allUsers.length === 0 && (
                                        <tr>
                                            <td colSpan={4} className="p-12 text-center">
                                                <div className="flex flex-col items-center justify-center gap-4 text-slate-400">
                                                    <Users className="w-12 h-12 opacity-20" />
                                                    <p className="font-medium">No users found in database yet.</p>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                ) : (
                    /* Non-Admin View */
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
                            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                                <Shield className="w-5 h-5 text-emerald-500" /> Subscription Status
                            </h3>
                            <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 mb-4">
                                <p className="text-sm font-bold text-emerald-800">Free Tier Active</p>
                                <p className="text-xs text-emerald-600 mt-1">Upgrade to Pro for unlimited exports.</p>
                            </div>
                            <button className="w-full py-3 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-800">
                                Upgrade Plan
                            </button>
                        </div>

                        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
                            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                                <CheckCircle className="w-5 h-5 text-primary-500" /> Recent Activity
                            </h3>
                            <ul className="space-y-4">
                                <li className="flex items-center gap-3 text-sm text-slate-600">
                                    <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                                    Logged in today
                                </li>
                                <li className="flex items-center gap-3 text-sm text-slate-600">
                                    <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                                    Edited "My Resume"
                                </li>
                            </ul>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Profile;
