import { useNavigate } from 'react-router-dom';
import { Plus, CheckCircle, TrendingUp, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useResumeStore } from '../store/resumeStore';

const Dashboard = () => {
    const navigate = useNavigate();
    const { resumeData, atsResult } = useResumeStore();
    const { personalInfo } = resumeData;

    const stats = [
        { label: 'ATS Score', value: atsResult?.score || 0, icon: TrendingUp, color: 'text-gamma-500', bg: 'bg-gamma-500/10' },
        { label: 'Completeness', value: 85, icon: CheckCircle, color: 'text-blue-400', bg: 'bg-blue-500/10' },
        { label: 'Top Skills', value: resumeData.skills.length, icon: Sparkles, color: 'text-purple-400', bg: 'bg-purple-500/10' },
    ];

    return (
        <div className="space-y-10">
            {/* Premium Header with Profile */}
            <header className="relative p-10 premium-card overflow-hidden group">
                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-gamma-500/10 rounded-full blur-3xl opacity-50 transition-all group-hover:opacity-70" />
                <div className="relative flex flex-col md:flex-row items-center gap-8">
                    <div className="relative">
                        <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-gamma-500 to-gamma-600 p-1 shadow-gamma">
                            <div className="w-full h-full rounded-[0.85rem] border-4 border-dark-card overflow-hidden bg-dark-hover">
                                {personalInfo.profileImage ? (
                                    <img src={personalInfo.profileImage} alt="User" className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-dark-hover">
                                        <Plus className="w-8 h-8 text-text-muted" />
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="absolute -bottom-2 -right-2 bg-gamma-500 w-6 h-6 rounded-full border-4 border-dark-card shadow-gamma" />
                    </div>

                    <div className="flex-1 text-center md:text-left">
                        <h1 className="text-3xl font-black text-text-primary tracking-tight">
                            {personalInfo.fullName ? `Great to see you, ${personalInfo.fullName.split(' ')[0]}!` : 'Welcome to AI Resume Pro'}
                        </h1>
                        <p className="text-text-secondary mt-2 font-medium">
                            Your professional identity, enhanced with agentic AI.
                            <span className="hidden md:inline"> Let's build something extraordinary today.</span>
                        </p>
                    </div>

                    <div className="flex gap-3">
                        <button
                            onClick={() => navigate('/builder')}
                            className="px-6 py-3 bg-dark-hover text-text-primary rounded-xl font-bold hover:bg-dark-secondary transition-all border border-border-light"
                        >
                            Edit Profile
                        </button>
                        <button
                            onClick={() => navigate('/templates')}
                            className="px-6 py-3 bg-gamma-500 text-white rounded-xl font-bold hover:bg-gamma-600 transition-all shadow-gamma"
                        >
                            New Resume
                        </button>
                    </div>
                </div>
            </header>

            {/* Stats & Quick Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                <div className="lg:col-span-3 space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="premium-card p-8 hover:shadow-dark-lg hover:scale-[1.02] transition-all cursor-default"
                            >
                                <div className="flex items-center gap-5">
                                    <div className={`p-4 rounded-2xl ${stat.bg}`}>
                                        <stat.icon className={`w-6 h-6 ${stat.color}`} />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-widest text-text-muted">{stat.label}</p>
                                        <h3 className="text-3xl font-black text-text-primary mt-1">
                                            {stat.value}{stat.label.includes('Score') || stat.label.includes('Completeness') ? '%' : ''}
                                        </h3>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Progress Card */}
                    <div className="premium-card p-8 overflow-hidden relative">
                        <div className="flex justify-between items-end mb-8">
                            <div>
                                <h2 className="text-xl font-black text-text-primary">Project Status</h2>
                                <p className="text-text-secondary text-sm font-medium">Keep track of your job application journey</p>
                            </div>
                            <span className="text-3xl font-black text-gamma-500">85<span className="text-lg opacity-50">%</span></span>
                        </div>
                        <div className="h-4 bg-dark-hover rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: '85%' }}
                                transition={{ duration: 1.5, ease: "easeOut" }}
                                className="h-full bg-gradient-to-r from-gamma-500 to-gamma-600 rounded-full shadow-gamma"
                            />
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                            {['Personal Info', 'Work History', 'Education', 'AI Summary'].map((item) => (
                                <div key={item} className="flex items-center gap-2">
                                    <div className="w-5 h-5 rounded-full bg-gamma-500/10 text-gamma-500 flex items-center justify-center">
                                        <CheckCircle className="w-3 h-3" />
                                    </div>
                                    <span className="text-xs font-bold text-text-secondary">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="p-8 bg-gradient-to-br from-gamma-600 to-gamma-700 rounded-[2rem] text-white shadow-gamma-lg relative overflow-hidden group">
                        <Sparkles className="w-12 h-12 mb-6 text-gamma-300 transition-transform group-hover:rotate-12" />
                        <h3 className="text-xl font-black mb-3">AI Resume Genius</h3>
                        <p className="text-gamma-100/80 text-sm font-medium leading-relaxed mb-6">
                            Tailor your resume for specific job descriptions automatically.
                        </p>
                        <button
                            onClick={() => navigate('/analyzer')}
                            className="w-full py-3.5 bg-white text-gamma-700 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-gamma-50 transition-all active:scale-95 shadow-lg"
                        >
                            Try AI Matcher
                        </button>
                    </div>

                    <div className="bg-amber-500/10 p-6 rounded-[1.5rem] border border-amber-500/20">
                        <h4 className="text-amber-400 font-black mb-3 text-sm flex items-center gap-2 uppercase tracking-widest">
                            <CheckCircle className="w-4 h-4" />
                            Expert Advice
                        </h4>
                        <p className="text-amber-200/80 text-sm leading-relaxed font-medium">
                            "Focus on achievements rather than duties. Quantify your impact with statistics and percentages."
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
