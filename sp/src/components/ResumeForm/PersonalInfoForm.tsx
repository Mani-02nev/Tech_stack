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
            <div className="flex items-center justify-between bg-white/50 backdrop-blur-sm p-6 rounded-[2rem] border border-slate-100 shadow-sm">
                <div>
                    <h3 className="text-2xl font-black text-slate-950 flex items-center gap-3 tracking-tight uppercase">
                        <User className="w-6 h-6 text-primary-600" />
                        Identity Profile
                    </h3>
                    <p className="text-sm text-slate-400 font-medium mt-1">Foundational details for your professional persona.</p>
                </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-10 mb-12 bg-slate-50/50 p-8 rounded-[2rem] border border-slate-100 ring-4 ring-slate-50">
                <div className="relative group">
                    <div className="w-40 h-40 rounded-[2.5rem] bg-white border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden transition-all group-hover:border-primary-400 group-hover:shadow-2xl shadow-xl shadow-slate-200">
                        {personalInfo.profileImage ? (
                            <img src={personalInfo.profileImage} alt="Profile" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                        ) : (
                            <div className="flex flex-col items-center gap-2">
                                <User className="w-16 h-16 text-slate-300 group-hover:text-primary-500 transition-colors" />
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">No Image</span>
                            </div>
                        )}
                    </div>
                    <label className="absolute inset-0 cursor-pointer flex items-center justify-center bg-slate-900/0 group-hover:bg-slate-900/40 transition-all opacity-0 group-hover:opacity-100 backdrop-blur-[2px]">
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
                        <div className="flex flex-col items-center gap-2 bg-white px-5 py-3 rounded-2xl shadow-2xl transform translate-y-4 group-hover:translate-y-0 transition-all">
                            <Plus className="w-4 h-4 text-primary-600" />
                            <span className="text-[10px] font-black text-slate-950 uppercase tracking-widest whitespace-nowrap">Upload Photo</span>
                        </div>
                    </label>
                </div>
                <div className="flex-1 space-y-4">
                    <div>
                        <h4 className="font-black text-slate-950 text-xl tracking-tight uppercase">Professional Portrait</h4>
                        <p className="text-sm text-slate-500 font-medium italic mt-1 leading-relaxed">
                            A high-quality image increases callback rates by <span className="text-primary-600 font-bold">21%</span>. Use a clean background.
                        </p>
                    </div>
                    {personalInfo.profileImage && (
                        <button
                            onClick={() => updatePersonalInfo({ profileImage: '' })}
                            className="flex items-center gap-2 px-5 py-2.5 bg-rose-50 text-rose-600 rounded-xl text-[11px] font-black uppercase tracking-widest hover:bg-rose-100 transition-all"
                        >
                            <Trash2 className="w-4 h-4" />
                            Remove Image
                        </button>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-1 rounded-[2.5rem]">
                <div className="space-y-2.5">
                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Full Legal Name</label>
                    <div className="relative group">
                        <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-primary-500 transition-colors" />
                        <input
                            type="text"
                            value={personalInfo.fullName}
                            onChange={(e) => updatePersonalInfo({ fullName: e.target.value })}
                            className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-[1.25rem] focus:bg-white focus:ring-4 focus:ring-primary-50 focus:border-primary-400 outline-none transition-all font-bold text-slate-800"
                            placeholder="e.g. Alexander Hamilton"
                        />
                    </div>
                </div>

                <div className="space-y-2.5">
                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Professional Email</label>
                    <div className="relative group">
                        <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-primary-500 transition-colors" />
                        <input
                            type="email"
                            value={personalInfo.email}
                            onChange={(e) => updatePersonalInfo({ email: e.target.value })}
                            className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-[1.25rem] focus:bg-white focus:ring-4 focus:ring-primary-50 focus:border-primary-400 outline-none transition-all font-bold text-slate-800"
                            placeholder="e.g. alexander@executive.com"
                        />
                    </div>
                </div>

                <div className="space-y-2.5">
                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Phone Number</label>
                    <div className="relative group">
                        <Phone className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-primary-500 transition-colors" />
                        <input
                            type="tel"
                            value={personalInfo.phone}
                            onChange={(e) => updatePersonalInfo({ phone: e.target.value })}
                            className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-[1.25rem] focus:bg-white focus:ring-4 focus:ring-primary-50 focus:border-primary-400 outline-none transition-all font-bold text-slate-800"
                            placeholder="e.g. +1 (555) 000-0000"
                        />
                    </div>
                </div>

                <div className="space-y-2.5">
                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Location / Base</label>
                    <div className="relative group">
                        <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-primary-500 transition-colors" />
                        <input
                            type="text"
                            value={personalInfo.location}
                            onChange={(e) => updatePersonalInfo({ location: e.target.value })}
                            className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-[1.25rem] focus:bg-white focus:ring-4 focus:ring-primary-50 focus:border-primary-400 outline-none transition-all font-bold text-slate-800"
                            placeholder="e.g. Manhattan, NY"
                        />
                    </div>
                </div>

                <div className="md:col-span-2 space-y-2.5">
                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Website / LinkedIn / Portfolio</label>
                    <div className="relative group">
                        <Globe className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-primary-500 transition-colors" />
                        <input
                            type="url"
                            value={personalInfo.website}
                            onChange={(e) => updatePersonalInfo({ website: e.target.value })}
                            className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-[1.25rem] focus:bg-white focus:ring-4 focus:ring-primary-50 focus:border-primary-400 outline-none transition-all font-bold text-slate-800"
                            placeholder="e.g. https://portfolio.com"
                        />
                    </div>
                </div>

                <div className="md:col-span-2 space-y-4 pt-4">
                    <div className="flex justify-between items-end">
                        <div className="space-y-1">
                            <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Professional Narrative</label>
                            <p className="text-[10px] text-slate-400 italic ml-2">Hook recruiters in 3 seconds...</p>
                        </div>
                        <button
                            onClick={handleAiGenerateBio}
                            disabled={isGeneratingBio}
                            className="flex items-center gap-2.5 px-6 py-3 bg-indigo-50 text-indigo-700 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-100 transition-all disabled:opacity-50 ring-1 ring-indigo-100 shadow-sm"
                        >
                            {isGeneratingBio ? (
                                <div className="w-3 h-3 border-2 border-indigo-700 border-t-transparent rounded-full animate-spin" />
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
                        className="w-full px-8 py-6 bg-slate-50 border border-slate-100 rounded-[1.5rem] focus:bg-white focus:ring-4 focus:ring-primary-50 focus:border-primary-400 outline-none transition-all resize-none text-slate-700 font-medium leading-relaxed shadow-inner"
                        placeholder="Type your professional story or let AI craft one for you..."
                    />
                </div>
            </div>
        </div>
    );
};

export default PersonalInfoForm;
