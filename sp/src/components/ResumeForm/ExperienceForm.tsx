import { useResumeStore } from '../../store/resumeStore';
import { Briefcase, Plus, Trash2, Sparkles, GripVertical, Building2, Calendar, UserCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { aiService } from '../../services/aiService';
import { useState } from 'react';

const ExperienceForm = ({ sectionConfig, onToggleItem }: { sectionConfig?: any, onToggleItem?: (id: string) => void }) => {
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

    // Helper to check visibility
    const isVisible = (id: string) => {
        if (!sectionConfig || !sectionConfig.itemIds) return true; // Default show all
        return sectionConfig.itemIds.includes(id);
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {!sectionConfig && (
                <div className="flex items-center justify-between glass-card p-6 rounded-3xl border-gamma-500/20">
                    <div>
                        <h3 className="text-xl font-black text-text-primary flex items-center gap-3 tracking-tight uppercase">
                            <Briefcase className="w-6 h-6 text-gamma-500" />
                            Career Path
                        </h3>
                        <p className="text-sm text-text-muted font-medium mt-1">Detail your professional journey and impact.</p>
                    </div>
                    <button
                        onClick={handleAdd}
                        className="flex items-center gap-2.5 px-6 py-3 bg-gamma-500 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-gamma-600 transition-all shadow-gamma active:scale-95 group"
                    >
                        <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" />
                        New Experience
                    </button>
                </div>
            )}

            <div className="space-y-10">
                <AnimatePresence>
                    {(resumeData.experience || []).map((exp, idx) => {
                        const visible = isVisible(exp.id);
                        return (
                            <motion.div
                                key={exp.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: visible ? 1 : 0.4, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ delay: idx * 0.1 }}
                                className={`relative p-8 glass-card rounded-3xl shadow-dark-lg group transition-all ${visible ? 'border-gamma-500/20' : 'border-dashed border-gamma-500/10 bg-dark-hover/50'}`}
                            >
                                {sectionConfig && onToggleItem && (
                                    <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            checked={visible}
                                            onChange={() => onToggleItem(exp.id)}
                                            className="w-5 h-5 rounded border-gamma-500/30 bg-dark-hover text-gamma-500 focus:ring-gamma-500 cursor-pointer"
                                        />
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted">
                                            {visible ? 'Show on Page' : 'Hidden'}
                                        </span>
                                    </div>
                                )}

                                <button
                                    onClick={() => removeExperience(exp.id)}
                                    className="absolute -top-3 -right-3 p-3 bg-dark-card text-red-400 rounded-2xl shadow-dark-lg border border-red-500/30 hover:bg-red-500/10 opacity-0 group-hover:opacity-100 transition-all z-10 active:scale-90"
                                >
                                    <Trash2 className="w-5 h-5" />
                                </button>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10 pt-6">
                                    <div className="space-y-2.5">
                                        <label className="text-[11px] font-black text-gamma-400 uppercase tracking-[0.2em] ml-2">Employer / Company</label>
                                        <div className="relative group/input">
                                            <Building2 className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted group-focus-within/input:text-gamma-500 transition-colors" />
                                            <input
                                                type="text"
                                                value={exp.company}
                                                onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                                                className="w-full pl-14 pr-6 py-4 bg-dark-hover border border-border-default rounded-2xl focus:bg-dark-card focus:ring-2 focus:ring-gamma-500/50 focus:border-gamma-500 outline-none transition-all font-bold text-text-primary placeholder:text-text-muted"
                                                placeholder="e.g. Tesla"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2.5">
                                        <label className="text-[11px] font-black text-gamma-400 uppercase tracking-[0.2em] ml-2">Role / Designation</label>
                                        <div className="relative group/input">
                                            <UserCheck className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted group-focus-within/input:text-gamma-500 transition-colors" />
                                            <input
                                                type="text"
                                                value={exp.position}
                                                onChange={(e) => updateExperience(exp.id, { position: e.target.value })}
                                                className="w-full pl-14 pr-6 py-4 bg-dark-hover border border-border-default rounded-2xl focus:bg-dark-card focus:ring-2 focus:ring-gamma-500/50 focus:border-gamma-500 outline-none transition-all font-bold text-text-primary placeholder:text-text-muted"
                                                placeholder="e.g. Lead Developer"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2.5">
                                        <label className="text-[11px] font-black text-gamma-400 uppercase tracking-[0.2em] ml-2">Timeline Start</label>
                                        <div className="relative group/input">
                                            <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted group-focus-within/input:text-gamma-500 transition-colors" />
                                            <input
                                                type="text"
                                                value={exp.startDate}
                                                onChange={(e) => updateExperience(exp.id, { startDate: e.target.value })}
                                                className="w-full pl-14 pr-6 py-4 bg-dark-hover border border-border-default rounded-2xl focus:bg-dark-card focus:ring-2 focus:ring-gamma-500/50 focus:border-gamma-500 outline-none transition-all font-bold text-text-primary placeholder:text-text-muted"
                                                placeholder="June 2021"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2.5">
                                        <label className="text-[11px] font-black text-gamma-400 uppercase tracking-[0.2em] ml-2">Timeline End</label>
                                        <div className="relative group/input">
                                            <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted group-focus-within/input:text-gamma-500 transition-colors" />
                                            <input
                                                type="text"
                                                disabled={exp.current}
                                                value={exp.current ? 'Present' : exp.endDate}
                                                onChange={(e) => updateExperience(exp.id, { endDate: e.target.value })}
                                                className="w-full pl-14 pr-6 py-4 bg-dark-hover border border-border-default rounded-2xl focus:bg-dark-card focus:ring-2 focus:ring-gamma-500/50 focus:border-gamma-500 outline-none transition-all font-bold text-text-primary placeholder:text-text-muted disabled:opacity-50"
                                                placeholder="Present"
                                            />
                                        </div>
                                        <label className="flex items-center gap-3 mt-3 cursor-pointer group/check w-fit ml-2">
                                            <div className="relative flex items-center">
                                                <input
                                                    type="checkbox"
                                                    checked={exp.current}
                                                    onChange={(e) => updateExperience(exp.id, { current: e.target.checked })}
                                                    className="w-5 h-5 text-gamma-500 rounded-lg border-2 border-gamma-500/30 bg-dark-hover focus:ring-offset-0 focus:ring-gamma-500/20 transition-all cursor-pointer appearance-none checked:bg-gamma-500 checked:border-gamma-500"
                                                />
                                                {exp.current && <Plus className="w-3.5 h-3.5 text-white absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />}
                                            </div>
                                            <span className="text-[11px] font-black text-text-secondary uppercase tracking-widest group-hover/check:text-gamma-500 transition-colors">Current Role</span>
                                        </label>
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <div className="flex items-center justify-between px-2">
                                        <div>
                                            <label className="text-[11px] font-black text-gamma-400 uppercase tracking-[0.2em]">Impact Achievements</label>
                                            <p className="text-[10px] text-text-muted italic">Quantify your success...</p>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <button
                                                onClick={() => handleAiGenerate(exp.id, exp.company, exp.position)}
                                                disabled={isGenerating === exp.id || !exp.company || !exp.position}
                                                className="flex items-center gap-2 px-5 py-2.5 bg-gamma-500/10 text-gamma-400 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-gamma-500/20 transition-all disabled:opacity-50 border border-gamma-500/30 shadow-gamma"
                                            >
                                                <Sparkles className={`w-3.5 h-3.5 ${isGenerating === exp.id ? 'animate-spin' : ''}`} />
                                                {isGenerating === exp.id ? 'Crafting...' : 'Magic Generate'}
                                            </button>
                                            <button
                                                onClick={() => addBullet(exp.id)}
                                                className="flex items-center gap-2 px-5 py-2.5 bg-dark-card border border-gamma-500/30 text-gamma-400 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-gamma-500/10 transition-all"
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
                                                <div className="pt-4 text-gamma-500/30 group-hover/bullet:text-gamma-500 transition-colors cursor-grab active:cursor-grabbing">
                                                    <GripVertical className="w-5 h-5" />
                                                </div>
                                                <div className="flex-1 relative">
                                                    <textarea
                                                        value={bullet}
                                                        onChange={(e) => updateBullet(exp.id, bIdx, e.target.value)}
                                                        className="w-full px-6 py-4 bg-dark-hover border border-border-default rounded-2xl focus:bg-dark-card focus:ring-2 focus:ring-gamma-500/50 focus:border-gamma-500 outline-none min-h-[100px] text-text-primary font-medium leading-relaxed transition-all pr-14 placeholder:text-text-muted"
                                                        placeholder="e.g. Pioneered a cloud-migration strategy that slashed operational costs by 40%..."
                                                    />
                                                    <button
                                                        onClick={() => handleOptimize(exp.id, bIdx, bullet)}
                                                        disabled={isOptimizing === `${exp.id}-${bIdx}` || !bullet}
                                                        className="absolute right-4 top-4 p-2 text-gamma-400 hover:bg-gamma-500/10 rounded-xl transition-all disabled:opacity-50 border border-gamma-500/30 bg-dark-card"
                                                        title="AI Optimization"
                                                    >
                                                        <Sparkles className={`w-4 h-4 ${isOptimizing === `${exp.id}-${bIdx}` ? 'animate-pulse' : ''}`} />
                                                    </button>
                                                </div>
                                                <button
                                                    onClick={() => removeBullet(exp.id, bIdx)}
                                                    className="pt-4 text-text-muted hover:text-red-400 opacity-0 group-hover/bullet:opacity-100 transition-all active:scale-90"
                                                >
                                                    <Trash2 className="w-5 h-5" />
                                                </button>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>

                {(resumeData.experience || []).length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-20 glass-card rounded-3xl border-2 border-dashed border-gamma-500/20"
                    >
                        <Briefcase className="w-16 h-16 text-gamma-500/30 mx-auto mb-4" />
                        <p className="text-text-muted font-black uppercase tracking-widest text-xs">No entries yet</p>
                        <button
                            onClick={handleAdd}
                            className="mt-6 px-8 py-3 bg-gamma-500 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-gamma-600 transition-all shadow-gamma"
                        >
                            Add Your First Job
                        </button>
                    </motion.div>
                )}
            </div>

            {sectionConfig && (
                <div className="flex justify-center pt-6">
                    <button
                        onClick={handleAdd}
                        className="flex items-center gap-2 text-xs font-bold text-gamma-500 hover:text-gamma-400 uppercase tracking-widest transition-colors"
                    >
                        <Plus className="w-4 h-4" /> Add New Experience Info
                    </button>
                </div>
            )}
        </div>
    );
};

export default ExperienceForm;
