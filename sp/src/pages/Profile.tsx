import { useEffect, useState } from 'react';
import { auth, type User, db, syncUserProfile } from '../services/firebase';
import { useNavigate } from 'react-router-dom';
import { Shield, Users, LogOut, CheckCircle, Crown, Activity, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';
import { collection, onSnapshot } from 'firebase/firestore';
import { isAdmin } from '../utils/admin';

interface FirestoreUser {
    uid: string;
    displayName: string;
    email: string;
    photoURL?: string;
    role: string;
    lastLogin?: any;
    createdAt?: any;
}

const Profile = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState<User | null>(null);
    const [userIsAdmin, setUserIsAdmin] = useState(false);
    const [allUsers, setAllUsers] = useState<FirestoreUser[]>([]);
    const [loading, setLoading] = useState(true);
    const [isSyncing, setIsSyncing] = useState(false);

    useEffect(() => {
        let unsubscribeSnapshot: (() => void) | undefined;

        const unsubscribeAuth = auth.onAuthStateChanged((u) => {
            if (u) {
                setUser(u);
                const adminStatus = isAdmin(u.email);
                setUserIsAdmin(adminStatus);

                // Real-time Listen for Users if Admin
                if (adminStatus) {
                    const q = collection(db, "users");
                    unsubscribeSnapshot = onSnapshot(q, (querySnapshot) => {
                        const usersList = querySnapshot.docs.map(doc => doc.data() as FirestoreUser);
                        // Sort by last login (most recent first)
                        usersList.sort((a, b) => {
                            const aTime = a.lastLogin?.toMillis?.() || 0;
                            const bTime = b.lastLogin?.toMillis?.() || 0;
                            return bTime - aTime;
                        });
                        setAllUsers(usersList);
                        setLoading(false);
                    }, (error) => {
                        console.error("Error fetching users:", error);
                        setLoading(false);
                    });
                } else {
                    setLoading(false);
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

    const handleForceSync = async () => {
        if (!user) return;
        setIsSyncing(true);
        try {
            await syncUserProfile(user);
            alert("Success! Your profile has been queued for sync. If the list doesn't update, check your Firestore 'Rules' in the Firebase Console.");
        } catch (error: any) {
            alert(`Sync Failed: ${error.message}. Please check if your Firestore Database is created and Rules allow writes.`);
        } finally {
            setIsSyncing(false);
        }
    };

    if (!user) return null;

    return (
        <div className="min-h-screen pb-20">
            <div className="max-w-6xl mx-auto px-6">

                {/* Header / Profile Card */}
                <header className="premium-card p-10 flex flex-col md:flex-row gap-8 items-center md:items-start relative overflow-hidden mb-12">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-gamma-500/10 rounded-full -mr-20 -mt-20 blur-3xl opacity-60" />

                    <div className="relative z-10">
                        <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-tr from-gamma-500 to-gamma-600 shadow-gamma-lg">
                            <img
                                src={user.photoURL || `https://ui-avatars.com/api/?name=${user.displayName}&background=22C55E&color=fff`}
                                alt="Profile"
                                className="w-full h-full rounded-full border-4 border-dark-card object-cover"
                            />
                        </div>
                    </div>

                    <div className="flex-1 text-center md:text-left space-y-2 relative z-10 pt-2">
                        <div className="flex items-center justify-center md:justify-start gap-3">
                            <h1 className="text-3xl font-black text-text-primary">{user.displayName}</h1>
                            {userIsAdmin && (
                                <span className="px-3 py-1 bg-gamma-500/10 text-gamma-500 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1 border border-gamma-500/30">
                                    <Crown className="w-3 h-3" /> Admin
                                </span>
                            )}
                        </div>
                        <p className="text-text-secondary font-medium">{user.email}</p>
                        <p className="text-xs font-bold text-text-muted uppercase tracking-widest pt-2">Member since {new Date().getFullYear()}</p>

                        <div className="flex gap-4 justify-center md:justify-start pt-6">
                            <button className="px-6 py-2 bg-dark-hover text-text-primary rounded-xl text-xs font-bold hover:bg-dark-secondary transition-colors border border-border-default">
                                Edit Profile
                            </button>
                            <button
                                onClick={() => auth.signOut()}
                                className="px-6 py-2 bg-red-500/10 text-red-400 rounded-xl text-xs font-bold hover:bg-red-500/20 transition-colors flex items-center gap-2 border border-red-500/20"
                            >
                                <LogOut className="w-3 h-3" /> Sign Out
                            </button>
                        </div>
                    </div>
                </header>

                {/* Admin Dashboard Section */}
                {userIsAdmin ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-6"
                    >
                        {/* Admin Header */}
                        <div className="bg-gradient-to-br from-gamma-600 to-gamma-700 p-8 rounded-[2rem] text-white overflow-hidden relative shadow-gamma-lg">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl opacity-50" />

                            <div className="relative z-10 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-md">
                                        <Shield className="w-8 h-8 text-white" />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-black tracking-tight mb-1">Admin Control Panel</h2>
                                        <p className="text-gamma-100 text-sm font-medium">Master Administrator Access</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-4xl font-black text-white leading-none">{allUsers.length}</p>
                                    <p className="text-xs text-gamma-200 font-bold uppercase tracking-widest mt-1">Total Users</p>
                                </div>
                            </div>
                        </div>

                        {/* Users Table */}
                        <div className="premium-card overflow-hidden">
                            <div className="p-6 border-b border-border-default bg-dark-hover flex flex-col md:flex-row justify-between items-center gap-4">
                                <div>
                                    <h3 className="font-bold text-text-primary flex items-center gap-2">
                                        <Users className="w-4 h-4 text-gamma-500" />
                                        Registered Users Database
                                    </h3>
                                    <p className="text-xs text-text-muted mt-1">Note: Only users who log in will appear here.</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <button
                                        onClick={handleForceSync}
                                        disabled={isSyncing}
                                        className="px-3 py-1 bg-dark-card hover:bg-gamma-500/10 text-gamma-500 rounded-lg text-[10px] font-black uppercase tracking-widest flex items-center gap-2 border border-border-default transition-all"
                                    >
                                        <RefreshCw className={`w-3 h-3 ${isSyncing ? 'animate-spin' : ''}`} />
                                        {isSyncing ? 'Syncing...' : 'Sync Owner'}
                                    </button>
                                    <div className="text-[10px] font-black uppercase tracking-widest text-gamma-500 bg-gamma-500/10 px-3 py-1 rounded-full border border-gamma-500/30">
                                        Live Data
                                    </div>
                                </div>
                            </div>

                            {loading ? (
                                <div className="p-12 text-center">
                                    <div className="w-8 h-8 border-4 border-gamma-500/30 border-t-gamma-500 rounded-full animate-spin mx-auto mb-4" />
                                    <p className="text-text-muted">Loading users...</p>
                                </div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left">
                                        <thead className="bg-dark-hover border-b border-border-default">
                                            <tr>
                                                <th className="p-6 text-[10px] font-black text-text-muted uppercase tracking-widest">User Details</th>
                                                <th className="p-6 text-[10px] font-black text-text-muted uppercase tracking-widest">Role</th>
                                                <th className="p-6 text-[10px] font-black text-text-muted uppercase tracking-widest">Status</th>
                                                <th className="p-6 text-[10px] font-black text-text-muted uppercase tracking-widest">Last Login</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-border-default">
                                            {allUsers.map((u) => {
                                                const isUserAdmin = isAdmin(u.email);
                                                return (
                                                    <tr key={u.uid} className="hover:bg-dark-hover transition-colors group">
                                                        <td className="p-6">
                                                            <div className="flex items-center gap-4">
                                                                <div className="w-10 h-10 rounded-full bg-dark-hover flex items-center justify-center text-text-secondary font-bold text-xs overflow-hidden ring-2 ring-dark-card shadow-sm group-hover:ring-gamma-500/30 transition-all">
                                                                    {u.photoURL ? <img src={u.photoURL} alt="" className="w-full h-full object-cover" /> : u.displayName?.charAt(0)}
                                                                </div>
                                                                <div>
                                                                    <p className="text-sm font-bold text-text-primary">{u.displayName}</p>
                                                                    <p className="text-xs text-text-muted">{u.email}</p>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td className="p-6">
                                                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${isUserAdmin
                                                                ? 'bg-gamma-500/10 text-gamma-500 border border-gamma-500/30'
                                                                : 'bg-dark-hover text-text-muted border border-border-default'
                                                                }`}>
                                                                {isUserAdmin ? 'Admin' : 'User'}
                                                            </span>
                                                        </td>
                                                        <td className="p-6">
                                                            <div className="flex items-center gap-2">
                                                                <div className="w-2 h-2 rounded-full bg-gamma-500 animate-pulse" />
                                                                <span className="text-xs font-medium text-text-secondary">Active</span>
                                                            </div>
                                                        </td>
                                                        <td className="p-6">
                                                            <span className="text-xs font-mono text-text-muted">
                                                                {u.lastLogin?.toDate ? u.lastLogin.toDate().toLocaleString() : 'Just Now'}
                                                            </span>
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                            {allUsers.length === 0 && (
                                                <tr>
                                                    <td colSpan={4} className="p-12 text-center">
                                                        <div className="flex flex-col items-center justify-center gap-4 text-text-muted">
                                                            <Users className="w-12 h-12 opacity-20" />
                                                            <p className="font-medium">No users found in database yet.</p>
                                                        </div>
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </motion.div>
                ) : (
                    /* Non-Admin View */
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="premium-card p-8">
                            <h3 className="text-lg font-bold text-text-primary mb-4 flex items-center gap-2">
                                <Shield className="w-5 h-5 text-gamma-500" /> Subscription Status
                            </h3>
                            <div className="p-4 bg-gamma-500/10 rounded-xl border border-gamma-500/20 mb-4">
                                <p className="text-sm font-bold text-gamma-400">Free Tier Active</p>
                                <p className="text-xs text-gamma-300 mt-1">Upgrade to Pro for unlimited exports.</p>
                            </div>
                            <button className="w-full py-3 bg-gamma-500 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-gamma-600">
                                Upgrade Plan
                            </button>
                        </div>

                        <div className="premium-card p-8">
                            <h3 className="text-lg font-bold text-text-primary mb-4 flex items-center gap-2">
                                <Activity className="w-5 h-5 text-gamma-500" /> Recent Activity
                            </h3>
                            <ul className="space-y-4">
                                <li className="flex items-center gap-3 text-sm text-text-secondary">
                                    <div className="w-1.5 h-1.5 rounded-full bg-gamma-500" />
                                    Logged in today
                                </li>
                                <li className="flex items-center gap-3 text-sm text-text-secondary">
                                    <div className="w-1.5 h-1.5 rounded-full bg-text-muted" />
                                    Edited resume
                                </li>
                                <li className="flex items-center gap-3 text-sm text-text-secondary">
                                    <div className="w-1.5 h-1.5 rounded-full bg-text-muted" />
                                    Exported PDF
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
