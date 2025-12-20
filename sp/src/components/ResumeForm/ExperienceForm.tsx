import { useResumeStore } from '../../store/resumeStore';
import { Briefcase, Plus, Trash2, Sparkles, GripVertical, Building2, Calendar, UserCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { aiService } from '../../services/aiService';
import { useState } from 'react';

const ExperienceForm = () => {
    const { resumeData, addExperience, updateExperience, removeExperience } = useResumeStore();
    const [isOptimizing, setIsOptimizing] = useState<string | null>(null);
    const [isGenerating, setIsGenerating] = useState<string | null>(null);

    const handleAdd = () => {
        addExperience({
            company: '',
            position: '',
            startDate: '',
            endDate: '',
            current: false,
            description: [''],
        });
    };

    const handleOptimize = async (expId: string, index: number, text: string) => {
        if (!text) return;
        setIsOptimizing(`${expId}-${index}`);
        try {
            const optimized = await aiService.optimizeBulletPoint(text);
            const exp = resumeData.experience.find(e => e.id === expId);
            if (exp) {
                const newDesc = [...exp.description];
                newDesc[index] = optimized;
                updateExperience(expId, { description: newDesc });
            }
        } finally {
            setIsOptimizing(null);
        }
    };

    const handleAiGenerate = async (expId: string, company: string, position: string) => {
        if (!company || !position) {
            alert("Please enter company and position first!");
            return;
        }
        setIsGenerating(expId);
        try {
            const result = await aiService.generateProjectDescription(`${position} at ${company}`, []);
            updateExperience(expId, { description: result });
        } catch (error) {
            console.error("AI Generation failed:", error);
        } finally {
            setIsGenerating(null);
        }
    };

    const updateBullet = (expId: string, index: number, value: string) => {
        const exp = resumeData.experience.find(e => e.id === expId);
        if (exp) {
            const newDesc = [...exp.description];
            newDesc[index] = value;
            updateExperience(expId, { description: newDesc });
        }
    };

    const addBullet = (expId: string) => {
        const exp = resumeData.experience.find(e => e.id === expId);
        if (exp) {
            updateExperience(expId, { description: [...exp.description, ''] });
        }
    };

    const removeBullet = (expId: string, index: number) => {
        const exp = resumeData.experience.find(e => e.id === expId);
        if (exp && exp.description.length > 1) {
            const newDesc = exp.description.filter((_, i) => i !== index);
            updateExperience(expId, { description: newDesc });
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex items-center justify-between bg-white/50 backdrop-blur-sm p-6 rounded-[2rem] border border-slate-100 shadow-sm">
                <div>
                    <h3 className="text-2xl font-black text-slate-950 flex items-center gap-3 tracking-tight uppercase">
                        <Briefcase className="w-6 h-6 text-primary-600" />
                        Career Path
                    </h3>
                    <p className="text-sm text-slate-400 font-medium mt-1">Detail your professional journey and impact.</p>
                </div>
                <button
                    onClick={handleAdd}
                    className="flex items-center gap-2.5 px-6 py-3 bg-slate-950 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-primary-600 transition-all shadow-xl active:scale-95 group"
                >
                    <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" />
                    New Experience
                </button>
            </div>

            <div className="space-y-10">
                <AnimatePresence>
                    {(resumeData.experience || []).map((exp, idx) => (
                        <motion.div
                            key={exp.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ delay: idx * 0.1 }}
                            className="relative p-8 bg-white rounded-[2.5rem] border border-slate-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] group ring-1 ring-slate-50"
                        >
                            <button
                                onClick={() => removeExperience(exp.id)}
                                className="absolute -top-3 -right-3 p-3 bg-white text-rose-500 rounded-2xl shadow-2xl border border-rose-50 hover:bg-rose-50 opacity-0 group-hover:opacity-100 transition-all z-10 active:scale-90"
                            >
                                <Trash2 className="w-5 h-5" />
                            </button>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                                <div className="space-y-2.5">
                                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Employer / Company</label>
                                    <div className="relative group/input">
                                        <Building2 className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within/input:text-primary-500 transition-colors" />
                                        <input
                                            type="text"
                                            value={exp.company}
                                            onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                                            className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-[1.25rem] focus:bg-white focus:ring-4 focus:ring-primary-50 focus:border-primary-400 outline-none transition-all font-bold text-slate-800"
                                            placeholder="e.g. Tesla"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2.5">
                                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Role / Designation</label>
                                    <div className="relative group/input">
                                        <UserCheck className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within/input:text-primary-500 transition-colors" />
                                        <input
                                            type="text"
                                            value={exp.position}
                                            onChange={(e) => updateExperience(exp.id, { position: e.target.value })}
                                            className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-[1.25rem] focus:bg-white focus:ring-4 focus:ring-primary-50 focus:border-primary-400 outline-none transition-all font-bold text-slate-800"
                                            placeholder="e.g. Lead Developer"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2.5">
                                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Timeline Start</label>
                                    <div className="relative group/input">
                                        <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within/input:text-primary-500 transition-colors" />
                                        <input
                                            type="text"
                                            value={exp.startDate}
                                            onChange={(e) => updateExperience(exp.id, { startDate: e.target.value })}
                                            className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-[1.25rem] focus:bg-white focus:ring-4 focus:ring-primary-50 focus:border-primary-400 outline-none transition-all font-bold text-slate-800"
                                            placeholder="June 2021"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2.5">
                                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Timeline End</label>
                                    <div className="relative group/input">
                                        <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within/input:text-primary-500 transition-colors" />
                                        <input
                                            type="text"
                                            disabled={exp.current}
                                            value={exp.current ? 'Present' : exp.endDate}
                                            onChange={(e) => updateExperience(exp.id, { endDate: e.target.value })}
                                            className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-[1.25rem] focus:bg-white focus:ring-4 focus:ring-primary-50 focus:border-primary-400 outline-none transition-all font-bold text-slate-800 disabled:opacity-50"
                                            placeholder="Present"
                                        />
                                    </div>
                                    <label className="flex items-center gap-3 mt-3 cursor-pointer group/check w-fit ml-2">
                                        <div className="relative flex items-center">
                                            <input
                                                type="checkbox"
                                                checked={exp.current}
                                                onChange={(e) => updateExperience(exp.id, { current: e.target.checked })}
                                                className="w-5 h-5 text-primary-600 rounded-lg border-2 border-slate-200 focus:ring-offset-0 focus:ring-primary-500/20 transition-all cursor-pointer appearance-none checked:bg-primary-600 checked:border-primary-600"
                                            />
                                            {exp.current && <Plus className="w-3.5 h-3.5 text-white absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />}
                                        </div>
                                        <span className="text-[11px] font-black text-slate-500 uppercase tracking-widest group-hover/check:text-primary-600 transition-colors">Current Role</span>
                                    </label>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="flex items-center justify-between px-2">
                                    <div>
                                        <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Impact Achievements</label>
                                        <p className="text-[10px] text-slate-400 italic">Quantify your success...</p>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <button
                                            onClick={() => handleAiGenerate(exp.id, exp.company, exp.position)}
                                            disabled={isGenerating === exp.id || !exp.company || !exp.position}
                                            className="flex items-center gap-2 px-5 py-2.5 bg-indigo-50 text-indigo-700 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-100 transition-all disabled:opacity-50 ring-1 ring-indigo-100 shadow-sm"
                                        >
                                            <Sparkles className={`w-3.5 h-3.5 ${isGenerating === exp.id ? 'animate-spin' : ''}`} />
                                            {isGenerating === exp.id ? 'Crafting...' : 'Magic Generate'}
                                        </button>
                                        <button
                                            onClick={() => addBullet(exp.id)}
                                            className="flex items-center gap-2 px-5 py-2.5 bg-primary-50 text-primary-700 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-primary-100 transition-all shadow-sm ring-1 ring-primary-100"
                                        >
                                            <Plus className="w-3.5 h-3.5" />
                                            Add Metric
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    {exp.description.map((bullet, bIdx) => (
                                        <motion.div
                                            key={bIdx}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className="flex gap-4 group/bullet"
                                        >
                                            <div className="pt-4 text-slate-300 group-hover/bullet:text-primary-400 transition-colors cursor-grab active:cursor-grabbing">
                                                <GripVertical className="w-5 h-5" />
                                            </div>
                                            <div className="flex-1 relative">
                                                <textarea
                                                    value={bullet}
                                                    onChange={(e) => updateBullet(exp.id, bIdx, e.target.value)}
                                                    className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-primary-50 focus:border-primary-400 outline-none min-h-[100px] text-slate-700 font-medium leading-relaxed shadow-sm transition-all pr-14"
                                                    placeholder="e.g. Pioneered a cloud-migration strategy that slashed operational costs by 40%..."
                                                />
                                                <button
                                                    onClick={() => handleOptimize(exp.id, bIdx, bullet)}
                                                    disabled={isOptimizing === `${exp.id}-${bIdx}` || !bullet}
                                                    className="absolute right-4 top-4 p-2 text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all disabled:opacity-50 ring-1 ring-indigo-50 bg-white shadow-sm"
                                                    title="AI Optimization"
                                                >
                                                    <Sparkles className={`w-4 h-4 ${isOptimizing === `${exp.id}-${bIdx}` ? 'animate-pulse' : ''}`} />
                                                </button>
                                            </div>
                                            <button
                                                onClick={() => removeBullet(exp.id, bIdx)}
                                                className="pt-4 text-slate-200 hover:text-rose-500 opacity-0 group-hover/bullet:opacity-100 transition-all active:scale-90"
                                            >
                                                <Trash2 className="w-5 h-5" />
                                            </button>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {(resumeData.experience || []).length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-20 bg-slate-50/50 rounded-[3rem] border-2 border-dashed border-slate-200"
                    >
                        <Briefcase className="w-16 h-16 text-slate-200 mx-auto mb-4" />
                        <p className="text-slate-400 font-black uppercase tracking-widest text-xs">No entries yet</p>
                        <button
                            onClick={handleAdd}
                            className="mt-6 px-8 py-3 bg-white border border-slate-200 text-primary-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-primary-50 transition-all shadow-sm"
                        >
                            Add Your First Job
                        </button>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default ExperienceForm;
