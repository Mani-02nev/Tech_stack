import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import PersonalInfoForm from '../components/ResumeForm/PersonalInfoForm';
import ExperienceForm from '../components/ResumeForm/ExperienceForm';
import EducationForm from '../components/ResumeForm/EducationForm';
import ProjectForm from '../components/ResumeForm/ProjectForm';
import SkillsForm from '../components/ResumeForm/SkillsForm';
import ListForm from '../components/ResumeForm/ListForm';
import ResumePreview from '../components/ResumePreview/ResumePreview';
import { useResumeStore } from '../store/resumeStore';
import { motion, AnimatePresence } from 'framer-motion';
import type { CustomSection as CustomSectionType } from '../types';
import {
    User, Briefcase, Zap, GraduationCap, FolderCode, Sparkles,
    ChevronLeft, ChevronRight, Eye, Award, Languages,
    Heart, Globe, HelpingHand, Plus, Trash2, FileText, LogIn, LogOut
} from 'lucide-react';
import { auth, loginWithGoogle, logout, onAuthStateChanged, type User as FirebaseUser } from '../services/firebase';

const CustomSection = ({ section, onUpdate, onRemove }: { section: CustomSectionType, onUpdate: (content: string) => void, onRemove: () => void }) => {
    return (
        <div className="relative p-6 bg-slate-50 rounded-2xl border border-slate-200 group mb-6">
            <button
                onClick={onRemove}
                className="absolute -top-3 -right-3 p-2 bg-white text-red-500 rounded-full shadow-md border border-red-100 opacity-0 group-hover:opacity-100 transition-all"
            >
                <Trash2 className="w-4 h-4" />
            </button>
            <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-4">{section.title}</h4>
            <textarea
                value={section.content}
                onChange={(e) => onUpdate(e.target.value)}
                className="w-full h-32 bg-white border border-slate-200 rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary-500 outline-none resize-none"
                placeholder={`Write about ${section.title}...`}
            />
        </div>
    );
};

const ResumeBuilder = () => {
    const navigate = useNavigate();
    const {
        resumeData,
        setCertifications,
        setLanguages,
        setAwards,
        setInterests,
        setVolunteer,
        setRole, addCustomSection, updateCustomSection, removeCustomSection
    } = useResumeStore();

    const [activeStep, setActiveStep] = useState(0);
    const formContainerRef = useRef<HTMLDivElement>(null);
    const stepperRef = useRef<HTMLDivElement>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [showPreview, setShowPreview] = useState(false);

    // Auth State
    const [user, setUser] = useState<FirebaseUser | null>(null);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        });
        return () => unsubscribe();
    }, []);

    const handleLogin = async () => {
        try {
            await loginWithGoogle();
        } catch (error) {
            console.error("Login failed", error);
        }
    };

    const handleLogout = async () => {
        try {
            await logout();
        } catch (error) {
            console.error("Logout failed", error);
        }
    };


    useEffect(() => {
        if (formContainerRef.current) {
            formContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
        }
        const activeElement = document.getElementById(`step-${activeStep}`);
        if (activeElement && stepperRef.current) {
            const container = stepperRef.current;
            const scrollLeft = activeElement.offsetLeft - (container.offsetWidth / 2) + (activeElement.offsetWidth / 2);
            container.scrollTo({ left: scrollLeft, behavior: 'smooth' });
        }
    }, [activeStep]);

    const steps = [
        { id: 'personal', label: 'Personal', icon: User, component: PersonalInfoForm },
        { id: 'experience', label: 'Experience', icon: Briefcase, component: ExperienceForm },
        { id: 'education', label: 'Education', icon: GraduationCap, component: EducationForm },
        { id: 'projects', label: 'Projects', icon: FolderCode, component: ProjectForm },
        { id: 'skills', label: 'Skills', icon: Zap, component: SkillsForm },
        {
            id: 'certifications',
            label: 'Certs',
            icon: Award,
            component: () => (
                <ListForm
                    title="Certifications"
                    items={resumeData.certifications || []}
                    onAdd={(item) => setCertifications([...(resumeData.certifications || []), item])}
                    onRemove={(item) => setCertifications((resumeData.certifications || []).filter(c => c !== item))}
                    placeholder="e.g. AWS Certified Developer"
                    icon={Award}
                />
            )
        },
        {
            id: 'languages',
            label: 'Languages',
            icon: Languages,
            component: () => (
                <ListForm
                    title="Languages"
                    items={resumeData.languages || []}
                    onAdd={(item) => setLanguages([...(resumeData.languages || []), item])}
                    onRemove={(item) => setLanguages((resumeData.languages || []).filter(c => c !== item))}
                    placeholder="e.g. English (Fluent)"
                    icon={Languages}
                />
            )
        },
        {
            id: 'awards',
            label: 'Awards',
            icon: Globe,
            component: () => (
                <ListForm
                    title="Awards & Honors"
                    items={resumeData.awards || []}
                    onAdd={(item) => setAwards([...(resumeData.awards || []), item])}
                    onRemove={(item) => setAwards((resumeData.awards || []).filter(c => c !== item))}
                    placeholder="e.g. Employee of the Year"
                    icon={Globe}
                />
            )
        },
        {
            id: 'interests',
            label: 'Interests',
            icon: Heart,
            component: () => (
                <ListForm
                    title="Interests"
                    items={resumeData.interests || []}
                    onAdd={(item) => setInterests([...(resumeData.interests || []), item])}
                    onRemove={(item) => setInterests((resumeData.interests || []).filter(c => c !== item))}
                    placeholder="e.g. Amateur Astronomy"
                    icon={Heart}
                />
            )
        },
        {
            id: 'volunteer',
            label: 'Volunteer',
            icon: HelpingHand,
            component: () => (
                <ListForm
                    title="Volunteer Work"
                    items={(resumeData.volunteer || []).map(v => `${v.position} at ${v.company}`)}
                    onAdd={(item) => {
                        const [pos, comp] = item.includes(' at ') ? item.split(' at ') : [item, 'Various'];
                        setVolunteer([...(resumeData.volunteer || []), {
                            id: crypto.randomUUID(),
                            position: pos,
                            company: comp,
                            startDate: '',
                            endDate: '',
                            current: false,
                            description: []
                        }]);
                    }}
                    onRemove={(item) => {
                        const [pos, comp] = item.split(' at ');
                        setVolunteer((resumeData.volunteer || []).filter(v => !(v.position === pos && v.company === comp)));
                    }}
                    placeholder="e.g. Mentor at FreeCodeCamp"
                    icon={HelpingHand}
                />
            )
        },
        {
            id: 'extra',
            label: 'Extra',
            icon: Plus,
            component: () => {
                const [newTitle, setNewTitle] = useState('');
                return (
                    <div className="space-y-6">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                                <Plus className="w-5 h-5 text-primary-600" />
                                Custom Sections (Optional Page)
                            </h3>
                        </div>

                        <div className="flex gap-2 mb-8">
                            <input
                                type="text"
                                value={newTitle}
                                onChange={(e) => setNewTitle(e.target.value)}
                                placeholder="Section Title (e.g. Publications)"
                                className="flex-1 px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-primary-500"
                            />
                            <button
                                onClick={() => {
                                    if (newTitle) {
                                        addCustomSection(newTitle);
                                        setNewTitle('');
                                    }
                                }}
                                className="px-6 py-2 bg-primary-600 text-white font-bold rounded-lg hover:bg-primary-700"
                            >
                                Add Section
                            </button>
                        </div>

                        <div className="space-y-6">
                            {(resumeData.customSections || []).map(section => (
                                <CustomSection
                                    key={section.id}
                                    section={section}
                                    onUpdate={(content) => updateCustomSection(section.id, content)}
                                    onRemove={() => removeCustomSection(section.id)}
                                />
                            ))}
                        </div>
                    </div>
                );
            }
        },
    ];

    const ActiveComponent = steps[activeStep].component;

    return (
        <div className="flex flex-col lg:flex-row gap-8 h-[calc(100vh-120px)] lg:overflow-hidden w-full max-w-[1800px] mx-auto pb-4 px-4 lg:px-0 relative">
            {/* Floating Auth Button */}
            <div className="absolute top-0 right-0 z-50 p-6 pointer-events-none flex justify-end w-full">
                <div className="pointer-events-auto">
                    {user ? (
                        <div className="flex items-center gap-4 bg-white/90 backdrop-blur-md p-2 pr-6 rounded-full shadow-2xl border border-slate-200 animate-in fade-in slide-in-from-top-4">
                            <img src={user.photoURL || ''} alt="User" className="w-9 h-9 rounded-full border border-slate-100" />
                            <div className="flex flex-col">
                                <span className="text-[9px] font-black uppercase text-primary-600 tracking-widest leading-tight">Welcome Back</span>
                                <span className="text-[11px] font-bold text-slate-800 leading-tight">{user.displayName}</span>
                            </div>
                            <button onClick={handleLogout} className="ml-3 p-2 bg-slate-50 hover:bg-red-50 hover:text-red-500 rounded-full text-slate-400 transition-colors">
                                <LogOut className="w-4 h-4" />
                            </button>
                        </div>
                    ) : (
                        <button
                            onClick={handleLogin}
                            className="flex items-center gap-3 px-6 py-3 bg-white/90 backdrop-blur-md text-slate-900 rounded-full font-black uppercase text-[10px] tracking-widest shadow-xl border border-slate-200 hover:scale-105 active:scale-95 transition-all animate-in fade-in slide-in-from-top-4 group hover:border-primary-200"
                        >
                            <LogIn className="w-4 h-4 text-primary-500 group-hover:text-primary-600" />
                            Sign In with Google
                        </button>
                    )}
                </div>
            </div>

            {/* Sidebar/Form Section */}
            <div className={`flex-[1.2] flex flex-col bg-white rounded-[3rem] border border-slate-200/60 overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,0.04)] relative ${showPreview ? 'hidden lg:flex' : 'flex'}`}>
                {/* Stepper */}
                <div
                    ref={stepperRef}
                    className="flex border-b border-slate-100/80 overflow-x-auto no-scrollbar bg-white/80 backdrop-blur-xl sticky top-0 z-[40] px-8 py-5 scroll-smooth items-center min-h-[100px] ring-1 ring-slate-50"
                >
                    <div className="flex items-center gap-2.5">
                        {steps.map((step, idx) => {
                            const isActive = activeStep === idx;
                            return (
                                <button
                                    key={step.id}
                                    id={`step-${idx}`}
                                    onClick={() => setActiveStep(idx)}
                                    className={`group flex flex-col items-center justify-center min-w-[95px] px-2 py-4 rounded-[2rem] transition-all relative ${isActive
                                        ? 'text-primary-600 bg-primary-50/40 ring-1 ring-primary-100 shadow-sm font-black'
                                        : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                                        }`}
                                >
                                    <step.icon className={`w-5 h-5 mb-2 transition-all duration-300 ${isActive ? 'scale-110 text-primary-600 drop-shadow-[0_0_12px_rgba(2,132,199,0.4)]' : 'group-hover:scale-110 opacity-70'}`} />
                                    <span className="text-[10px] font-black uppercase tracking-widest">{step.label}</span>
                                    {isActive && (
                                        <motion.div
                                            layoutId="activeTabIndicator"
                                            className="absolute -bottom-[1px] w-8 h-1 bg-primary-600 rounded-full"
                                        />
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Form Content */}
                <div ref={formContainerRef} className="flex-1 overflow-y-auto p-10 custom-scrollbar relative">
                    {/* Role Selection */}
                    <div className="flex items-center justify-center gap-4 mb-8 bg-slate-50 p-2 rounded-2xl w-fit mx-auto border border-slate-100">
                        <button
                            onClick={() => setRole('professional')}
                            className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${resumeData.role === 'professional' ? 'bg-white text-primary-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                        >
                            Professional
                        </button>
                        <button
                            onClick={() => setRole('student')}
                            className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${resumeData.role === 'student' ? 'bg-white text-primary-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                        >
                            Student
                        </button>
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeStep}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="w-full"
                        >
                            <ActiveComponent />
                        </motion.div>
                    </AnimatePresence>
                </div>

                <div className="p-8 border-t border-slate-100 bg-white/90 backdrop-blur-md flex items-center justify-between shadow-sm relative z-50">
                    <button
                        onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                        disabled={activeStep === 0}
                        className="flex items-center gap-3 px-8 py-4 text-slate-500 font-black uppercase text-[11px] tracking-widest disabled:opacity-20 hover:text-slate-900 transition-all active:scale-95 group"
                    >
                        <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                        PREVIOUS
                    </button>

                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setShowPreview(true)}
                            className="lg:hidden flex items-center gap-3 px-8 py-4 bg-slate-100 text-slate-900 rounded-[1.5rem] font-black uppercase text-[11px] tracking-widest active:scale-95 transition-all shadow-sm"
                        >
                            <Eye className="w-5 h-5 text-primary-500" />
                            PREVIEW
                        </button>

                        {activeStep < steps.length - 1 ? (
                            <button
                                onClick={() => setActiveStep(activeStep + 1)}
                                className="flex items-center gap-3 px-10 py-4 bg-slate-950 text-white rounded-[1.5rem] font-black uppercase text-[11px] tracking-[0.25em] hover:bg-primary-600 transition-all shadow-2xl shadow-slate-200 active:scale-95 group"
                            >
                                NEXT STEP
                                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                        ) : (
                            <button
                                onClick={() => navigate('/analyzer')}
                                className="flex items-center gap-3 px-10 py-4 bg-primary-600 text-white rounded-[1.5rem] font-black uppercase text-[11px] tracking-[0.25em] hover:bg-primary-700 transition-all shadow-2xl shadow-primary-200 active:scale-95 group"
                            >
                                <Sparkles className="w-5 h-5 animate-pulse" />
                                AI FINALIZE
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Live Preview Section */}
            <div className={`flex-1 flex flex-col p-4 lg:p-10 bg-slate-50/50 rounded-[3rem] border-2 border-dashed border-slate-200 relative group/preview transition-all duration-500 ${showPreview ? 'flex fixed inset-0 z-[200] bg-white lg:static lg:p-10' : 'hidden lg:flex'}`}>
                {showPreview && (
                    <button
                        onClick={() => setShowPreview(false)}
                        className="lg:hidden absolute top-8 left-8 flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-2xl z-[210] shadow-2xl font-black text-xs tracking-widest active:scale-95"
                    >
                        <ChevronLeft className="w-5 h-5" />
                        BACK TO EDITOR
                    </button>
                )}

                <div className="flex-1 flex flex-col gap-8 overflow-hidden relative">
                    {/* Active Page Switcher - More Premium */}
                    <div className="flex justify-center items-center gap-1.5 p-1.5 bg-white border border-slate-100 rounded-[1.5rem] shadow-[0_10px_30px_rgba(0,0,0,0.04)] w-fit mx-auto ring-4 ring-slate-50">
                        {[1, 2].map(page => (
                            <button
                                key={page}
                                onClick={() => setCurrentPage(page)}
                                className={`px-6 py-3 rounded-[1rem] transition-all flex items-center gap-2.5 group font-black uppercase text-[10px] tracking-[0.2em] active:scale-95 ${currentPage === page
                                    ? 'bg-primary-600 text-white shadow-xl shadow-primary-200'
                                    : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'}`}
                            >
                                <FileText className={`w-3.5 h-3.5 ${currentPage === page ? 'text-white' : 'text-slate-300'}`} />
                                Page {page}
                            </button>
                        ))}
                    </div>

                    <div className="flex-1 relative flex justify-center overflow-auto custom-scrollbar pt-4 pb-20">
                        <div
                            className="relative origin-top transform-gpu transition-all duration-700"
                            style={{
                                scale: '0.5',
                                transform: 'translateZ(0)',
                                filter: 'drop-shadow(0 30px 60px rgba(0,0,0,0.1))'
                            }}
                        >
                            <div className="bg-white p-0 rounded-sm overflow-hidden h-[297mm] w-[210mm] relative ring-1 ring-slate-100">
                                <motion.div
                                    animate={{ y: `-${(currentPage - 1) * 297}mm` }}
                                    transition={{ type: "spring", stiffness: 120, damping: 25 }}
                                    className="relative h-full"
                                >
                                    <ResumePreview />
                                </motion.div>
                            </div>

                            {/* Page Indicator Overlay */}
                            <div className="absolute -right-24 top-0 h-full flex flex-col justify-start gap-[297mm] pt-10">
                                <div className="px-4 py-2 bg-slate-950 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-2xl opacity-20 group-hover/preview:opacity-100 transition-opacity">P1</div>
                                <div className="px-4 py-2 bg-slate-950 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-2xl opacity-20 group-hover/preview:opacity-100 transition-opacity">P2</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Export / Analyzer Call to Action */}
                {!showPreview && (
                    <div className="absolute bottom-10 left-10 right-10 flex justify-center animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500">
                        <button
                            onClick={() => navigate('/analyzer')}
                            className="px-10 py-5 bg-white border border-slate-100 text-slate-900 rounded-[2rem] font-black text-xs uppercase tracking-[0.3em] shadow-[0_20px_50px_rgba(0,0,0,0.08)] hover:shadow-2xl hover:-translate-y-1 transition-all flex items-center gap-4 group ring-8 ring-white/50"
                        >
                            <Sparkles className="w-5 h-5 text-primary-500 group-hover:rotate-12 transition-transform" />
                            Launch AI Analyzer
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ResumeBuilder;
