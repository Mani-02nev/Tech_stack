import { useState } from 'react';
import { useResumeStore } from '../../store/resumeStore';
import { User, Mail, Phone, MapPin, Globe, Sparkles, Plus, Trash2 } from 'lucide-react';
import { aiService } from '../../services/aiService';

const PersonalInfoForm = () => {
    const { resumeData, updatePersonalInfo } = useResumeStore();
    const { personalInfo } = resumeData;
    const [isGeneratingBio, setIsGeneratingBio] = useState(false);

    const handleAiGenerateBio = async () => {
        setIsGeneratingBio(true);
        try {
            let bio;
            if (personalInfo.summary) {
                bio = await aiService.rewriteProfessional(personalInfo.summary, resumeData.experience[0]?.position || (resumeData.role === 'student' ? 'Student' : 'Professional'), resumeData.role);
            } else {
                bio = await aiService.generateSummary(resumeData);
            }
            updatePersonalInfo({ summary: bio });
        } catch (error) {
            console.error("Failed to generate bio:", error);
        } finally {
            setIsGeneratingBio(false);
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex items-center justify-between glass-card p-6 rounded-3xl border-gamma-500/20">
                <div>
                    <h3 className="text-xl font-black text-text-primary flex items-center gap-3 tracking-tight uppercase">
                        <User className="w-6 h-6 text-gamma-500" />
                        Identity Profile
                    </h3>
                    <p className="text-sm text-text-muted font-medium mt-1">Foundational details for your professional persona.</p>
                </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-10 mb-12 glass-card p-8 rounded-3xl border-gamma-500/20">
                <div className="relative group">
                    <div className="w-40 h-40 rounded-3xl bg-dark-hover border-2 border-dashed border-gamma-500/30 flex items-center justify-center overflow-hidden transition-all group-hover:border-gamma-500 group-hover:shadow-gamma-glow">
                        {personalInfo.profileImage ? (
                            <img src={personalInfo.profileImage} alt="Profile" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                        ) : (
                            <div className="flex flex-col items-center gap-2">
                                <User className="w-16 h-16 text-text-muted group-hover:text-gamma-500 transition-colors" />
                                <span className="text-[10px] font-black text-text-muted uppercase tracking-widest">No Image</span>
                            </div>
                        )}
                    </div>
                    <label className="absolute inset-0 cursor-pointer flex items-center justify-center bg-dark-primary/0 group-hover:bg-dark-primary/80 transition-all opacity-0 group-hover:opacity-100 backdrop-blur-sm rounded-3xl">
                        <input
                            type="file"
                            className="hidden"
                            accept="image/*"
                            onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                    const reader = new FileReader();
                                    reader.onloadend = () => {
                                        updatePersonalInfo({ profileImage: reader.result as string });
                                    };
                                    reader.readAsDataURL(file);
                                }
                            }}
                        />
                        <div className="flex flex-col items-center gap-2 bg-gamma-500 px-5 py-3 rounded-2xl shadow-gamma transform translate-y-4 group-hover:translate-y-0 transition-all">
                            <Plus className="w-4 h-4 text-white" />
                            <span className="text-[10px] font-black text-white uppercase tracking-widest whitespace-nowrap">Upload Photo</span>
                        </div>
                    </label>
                </div>
                <div className="flex-1 space-y-4">
                    <div>
                        <h4 className="font-black text-text-primary text-xl tracking-tight uppercase">Professional Portrait</h4>
                        <p className="text-sm text-text-secondary font-medium italic mt-1 leading-relaxed">
                            A high-quality image increases callback rates by <span className="text-gamma-500 font-bold">21%</span>. Use a clean background.
                        </p>
                    </div>
                    {personalInfo.profileImage && (
                        <button
                            onClick={() => updatePersonalInfo({ profileImage: '' })}
                            className="flex items-center gap-2 px-5 py-2.5 bg-red-500/10 text-red-400 rounded-xl text-[11px] font-black uppercase tracking-widest hover:bg-red-500/20 transition-all border border-red-500/30"
                        >
                            <Trash2 className="w-4 h-4" />
                            Remove Image
                        </button>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 glass-card p-8 rounded-3xl border-gamma-500/20">
                <div className="space-y-2.5">
                    <label className="text-[11px] font-black text-gamma-400 uppercase tracking-[0.2em] ml-2">Full Legal Name</label>
                    <div className="relative group">
                        <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted group-focus-within:text-gamma-500 transition-colors" />
                        <input
                            type="text"
                            value={personalInfo.fullName}
                            onChange={(e) => updatePersonalInfo({ fullName: e.target.value })}
                            className="w-full pl-14 pr-6 py-4 bg-dark-hover border border-border-default rounded-2xl focus:bg-dark-card focus:ring-2 focus:ring-gamma-500/50 focus:border-gamma-500 outline-none transition-all font-bold text-text-primary placeholder:text-text-muted"
                            placeholder="e.g. Alexander Hamilton"
                        />
                    </div>
                </div>

                <div className="space-y-2.5">
                    <label className="text-[11px] font-black text-gamma-400 uppercase tracking-[0.2em] ml-2">Professional Email</label>
                    <div className="relative group">
                        <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted group-focus-within:text-gamma-500 transition-colors" />
                        <input
                            type="email"
                            value={personalInfo.email}
                            onChange={(e) => updatePersonalInfo({ email: e.target.value })}
                            className="w-full pl-14 pr-6 py-4 bg-dark-hover border border-border-default rounded-2xl focus:bg-dark-card focus:ring-2 focus:ring-gamma-500/50 focus:border-gamma-500 outline-none transition-all font-bold text-text-primary placeholder:text-text-muted"
                            placeholder="e.g. alexander@executive.com"
                        />
                    </div>
                </div>

                <div className="space-y-2.5">
                    <label className="text-[11px] font-black text-gamma-400 uppercase tracking-[0.2em] ml-2">Phone Number</label>
                    <div className="relative group">
                        <Phone className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted group-focus-within:text-gamma-500 transition-colors" />
                        <input
                            type="tel"
                            value={personalInfo.phone}
                            onChange={(e) => updatePersonalInfo({ phone: e.target.value })}
                            className="w-full pl-14 pr-6 py-4 bg-dark-hover border border-border-default rounded-2xl focus:bg-dark-card focus:ring-2 focus:ring-gamma-500/50 focus:border-gamma-500 outline-none transition-all font-bold text-text-primary placeholder:text-text-muted"
                            placeholder="e.g. +1 (555) 000-0000"
                        />
                    </div>
                </div>

                <div className="space-y-2.5">
                    <label className="text-[11px] font-black text-gamma-400 uppercase tracking-[0.2em] ml-2">Location / Base</label>
                    <div className="relative group">
                        <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted group-focus-within:text-gamma-500 transition-colors" />
                        <input
                            type="text"
                            value={personalInfo.location}
                            onChange={(e) => updatePersonalInfo({ location: e.target.value })}
                            className="w-full pl-14 pr-6 py-4 bg-dark-hover border border-border-default rounded-2xl focus:bg-dark-card focus:ring-2 focus:ring-gamma-500/50 focus:border-gamma-500 outline-none transition-all font-bold text-text-primary placeholder:text-text-muted"
                            placeholder="e.g. Manhattan, NY"
                        />
                    </div>
                </div>

                <div className="md:col-span-2 space-y-2.5">
                    <label className="text-[11px] font-black text-gamma-400 uppercase tracking-[0.2em] ml-2">Website / LinkedIn / Portfolio</label>
                    <div className="relative group">
                        <Globe className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted group-focus-within:text-gamma-500 transition-colors" />
                        <input
                            type="url"
                            value={personalInfo.website}
                            onChange={(e) => updatePersonalInfo({ website: e.target.value })}
                            className="w-full pl-14 pr-6 py-4 bg-dark-hover border border-border-default rounded-2xl focus:bg-dark-card focus:ring-2 focus:ring-gamma-500/50 focus:border-gamma-500 outline-none transition-all font-bold text-text-primary placeholder:text-text-muted"
                            placeholder="e.g. https://portfolio.com"
                        />
                    </div>
                </div>

                <div className="md:col-span-2 space-y-4 pt-4">
                    <div className="flex justify-between items-end">
                        <div className="space-y-1">
                            <label className="text-[11px] font-black text-gamma-400 uppercase tracking-[0.2em] ml-2">Professional Narrative</label>
                            <p className="text-[10px] text-text-muted italic ml-2">Hook recruiters in 3 seconds...</p>
                        </div>
                        <button
                            onClick={handleAiGenerateBio}
                            disabled={isGeneratingBio}
                            className="flex items-center gap-2.5 px-6 py-3 bg-gamma-500/10 text-gamma-400 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-gamma-500/20 transition-all disabled:opacity-50 border border-gamma-500/30 shadow-gamma"
                        >
                            {isGeneratingBio ? (
                                <div className="w-3 h-3 border-2 border-gamma-500 border-t-transparent rounded-full animate-spin" />
                            ) : (
                                <Sparkles className="w-3.5 h-3.5" />
                            )}
                            {personalInfo.summary ? 'AI Refinement' : 'Magic Generate'}
                        </button>
                    </div>
                    <textarea
                        value={personalInfo.summary}
                        onChange={(e) => updatePersonalInfo({ summary: e.target.value })}
                        rows={5}
                        className="w-full px-8 py-6 bg-dark-hover border border-border-default rounded-2xl focus:bg-dark-card focus:ring-2 focus:ring-gamma-500/50 focus:border-gamma-500 outline-none transition-all resize-none text-text-primary font-medium leading-relaxed placeholder:text-text-muted"
                        placeholder="Type your professional story or let AI craft one for you..."
                    />
                </div>
            </div>
        </div>
    );
};

export default PersonalInfoForm;
