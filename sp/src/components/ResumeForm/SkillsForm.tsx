import { useState } from 'react';
import { useResumeStore } from '../../store/resumeStore';
import { Zap, X, Plus, Sparkles, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { aiService } from '../../services/aiService';

const SkillsForm = ({ sectionConfig, onToggleItem }: { sectionConfig?: any, onToggleItem?: (id: string) => void }) => {
    const { resumeData, addSkill, removeSkill } = useResumeStore();
    const [newSkill, setNewSkill] = useState('');
    const [isSuggesting, setIsSuggesting] = useState(false);
    const [suggestions, setSuggestions] = useState([
        'React', 'TypeScript', 'Node.js', 'Next.js', 'Tailwind CSS',
        'Python', 'Docker', 'AWS', 'System Design', 'Agile'
    ]);

    const handleAddSkill = (e: React.FormEvent) => {
        e.preventDefault();
        if (newSkill.trim()) {
            addSkill(newSkill.trim());
            setNewSkill('');
        }
    };

    const handleAiSuggest = async () => {
        setIsSuggesting(true);
        try {
            const title = resumeData.role || "Software Engineer";
            const aiSkills = await aiService.suggestSkills(title);
            setSuggestions(aiSkills);
        } catch (error) {
            console.error("Failed to suggest skills:", error);
        } finally {
            setIsSuggesting(false);
        }
    };

    // Helper to check visibility
    const isVisible = (skill: string) => {
        if (!sectionConfig || !sectionConfig.itemIds) return true;
        return sectionConfig.itemIds.includes(skill);
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {!sectionConfig && (
                <div className="flex items-center justify-between bg-white/50 backdrop-blur-sm p-6 rounded-[2rem] border border-slate-100 shadow-sm">
                    <div>
                        <h3 className="text-2xl font-black text-slate-950 flex items-center gap-3 tracking-tight uppercase">
                            <Zap className="w-6 h-6 text-amber-500" />
                            Skills Core
                        </h3>
                        <p className="text-sm text-slate-400 font-medium mt-1">Define your technical arsenal and soft skills.</p>
                    </div>
                </div>
            )}

            <div className="space-y-6">
                <form onSubmit={handleAddSkill} className="relative group">
                    <input
                        type="text"
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        className="w-full pl-6 pr-32 py-5 bg-white border border-slate-100 rounded-[1.5rem] focus:ring-4 focus:ring-primary-50 focus:border-primary-400 outline-none transition-all font-bold text-slate-800 shadow-[0_10px_30px_rgba(0,0,0,0.02)]"
                        placeholder="e.g. Distributed Systems"
                    />
                    <button
                        type="submit"
                        disabled={!newSkill.trim()}
                        className="absolute right-3 top-2 bottom-2 px-6 bg-slate-950 text-white rounded-[1.15rem] text-[10px] font-black uppercase tracking-widest hover:bg-primary-600 transition-all disabled:opacity-20 flex items-center gap-2 group-focus-within:shadow-xl active:scale-95"
                    >
                        <Plus className="w-3.5 h-3.5" />
                        Add Skill
                    </button>
                </form>

                <div className="flex flex-wrap gap-3 min-h-[120px] p-8 bg-slate-50/50 rounded-[2.5rem] border border-slate-100/50 shadow-inner">
                    <AnimatePresence>
                        {(resumeData.skills || []).map((skill) => {
                            const visible = isVisible(skill);
                            return (
                                <motion.div
                                    key={skill}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: visible ? 1 : 0.5, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.5 }}
                                    className={`group flex items-center gap-2 pl-5 pr-2 py-2.5 bg-white border rounded-2xl shadow-sm transition-all cursor-default ${visible ? 'border-primary-500 ring-1 ring-primary-100' : 'border-slate-200'}`}
                                >
                                    {sectionConfig && onToggleItem && (
                                        <input
                                            type="checkbox"
                                            checked={visible}
                                            onChange={() => onToggleItem(skill)}
                                            className="w-3.5 h-3.5 mr-1 accent-gamma-500 cursor-pointer"
                                        />
                                    )}
                                    <span className={`text-[11px] font-black uppercase tracking-widest ${visible ? 'text-slate-800' : 'text-slate-400'}`}>{skill}</span>
                                    <button
                                        onClick={() => removeSkill(skill)}
                                        className="p-1.5 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all active:scale-90"
                                    >
                                        <X className="w-3.5 h-3.5" />
                                    </button>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                    {(resumeData.skills || []).length === 0 && (
                        <div className="w-full flex flex-col items-center justify-center py-6 opacity-30 select-none">
                            <Sparkles className="w-10 h-10 text-slate-300 mb-3" />
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Skillset awaiting input</p>
                        </div>
                    )}
                </div>

                {!sectionConfig && (
                    <div className="p-6 bg-indigo-50/30 rounded-[2rem] border border-indigo-100/50">
                        {/* ... Suggestion Logic (Keep but hide if sectionConfig present to reduce clutter?) */}
                        {/* Actually, keep it, helpful to add new skills */}
                        <div className="flex items-center justify-between mb-4 px-2">
                            <p className="text-[11px] font-black text-indigo-400 uppercase tracking-widest flex items-center gap-2">
                                <Sparkles className="w-3.5 h-3.5" />
                                AI Smart Suggestions
                            </p>
                            <button
                                disabled={isSuggesting}
                                onClick={handleAiSuggest}
                                className="text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:text-indigo-800 transition-colors flex items-center gap-1.5 disabled:opacity-50"
                            >
                                {isSuggesting ? <Loader2 className="w-3 h-3 animate-spin" /> : 'Refresh Suggestions'}
                            </button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {suggestions
                                .filter(s => !(resumeData.skills || []).includes(s))
                                .map((skill) => (
                                    <button
                                        key={skill}
                                        onClick={() => addSkill(skill)}
                                        className="px-4 py-2 bg-white border border-indigo-100 text-indigo-700 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all shadow-sm active:scale-95"
                                    >
                                        + {skill}
                                    </button>
                                ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};


export default SkillsForm;
