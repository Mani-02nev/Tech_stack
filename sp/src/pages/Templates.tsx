import { useNavigate } from 'react-router-dom';
import { useResumeStore } from '../store/resumeStore';
import { Palette, CheckCircle, ChevronRight, Sparkles, Award, Zap } from 'lucide-react';
import { type TemplateType } from '../types';
import { motion } from 'framer-motion';

const Templates = () => {
    const navigate = useNavigate();
    const { template, setTemplate } = useResumeStore();

    const templates: {
        id: TemplateType;
        name: string;
        description: string;
        colors: string[];
        imageUrl?: string;
        badge?: string;
        category: string;
    }[] = [
            {
                id: 'professional',
                name: 'MNC Standard',
                description: 'The gold standard layout preferred by Fortune 500 recruiters and top MNCs.',
                colors: ['bg-slate-700', 'bg-slate-500', 'bg-slate-300'],
                badge: 'ATS Optimized',
                category: 'Corporate / MNC',
            },
            {
                id: 'minimal',
                name: 'Silicon Valley',
                description: 'Clean, whitespace-heavy design favored by top tech firms (Google, Meta, Amazon).',
                colors: ['bg-slate-600', 'bg-slate-400', 'bg-slate-200'],
                badge: 'FAANG Favorite',
                category: 'Silicon Valley / FAANG',
            },
            {
                id: 'executive',
                name: 'Executive',
                description: 'High-impact design for C-Suite, Director, and Senior Management roles.',
                colors: ['bg-amber-600', 'bg-amber-400', 'bg-amber-200'],
                badge: 'Leadership',
                category: 'Executive Leadership',
            },
            {
                id: 'tech',
                name: 'Tech Stack',
                description: 'Optimized for Developers to showcase technical skills and GitHub activity.',
                colors: ['bg-blue-600', 'bg-blue-400', 'bg-blue-200'],
                imageUrl: 'tech_template_sample_1766235961943.png',
                category: 'Graduate / Fresher',
            },
            {
                id: 'modern',
                name: 'Modern Pro',
                description: 'A versatile, contemporary approach perfect for Startups and Digital Agencies.',
                colors: ['bg-violet-600', 'bg-violet-400', 'bg-violet-200'],
                category: 'Creative / Brand',
            },
            {
                id: 'academic',
                name: 'Ivy League',
                description: 'Structured, detailed CV format for Researchers, Professors, and PhDs.',
                colors: ['bg-indigo-700', 'bg-indigo-500', 'bg-indigo-300'],
                category: 'Academic / Ivy League',
            },
            {
                id: 'creative',
                name: 'Creative',
                description: 'Vibrant layout for Marketing, Design, and Creative portfolios.',
                colors: ['bg-rose-600', 'bg-rose-400', 'bg-rose-200'],
                imageUrl: 'creative_template_sample_1766235979330.png',
                category: 'Creative / Brand',
            },
            {
                id: 'elegant',
                name: 'Elegant',
                description: 'Sophisticated aesthetic for high-end Fashion, Real Estate, and Lifestyle roles.',
                colors: ['bg-stone-700', 'bg-stone-500', 'bg-stone-300'],
                category: 'Executive Leadership',
            },
            {
                id: 'fresher',
                name: 'Graduate',
                description: 'Specifically designed to highlight education and internships for new graduates.',
                colors: ['bg-emerald-600', 'bg-emerald-400', 'bg-emerald-200'],
                badge: 'Fresher',
                category: 'Graduate / Fresher',
            },
        ];

    return (
        <div className="space-y-12 pb-32 -mt-4">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-8 premium-card p-10 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gamma-500/10 rounded-full -mr-32 -mt-32 blur-3xl opacity-50 group-hover:scale-110 transition-transform duration-700" />
                <div className="relative z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-gamma-500/10 text-gamma-500 rounded-full text-[10px] font-black uppercase tracking-widest mb-4">
                        <Sparkles className="w-3 h-3" />
                        AI-Ready Designs
                    </div>
                    <h1 className="text-5xl font-black text-text-primary tracking-tight leading-none">Template Gallery</h1>
                    <p className="text-text-secondary mt-4 font-medium text-lg">Every template is ATS-optimized and recruiter-approved.</p>
                </div>
                {template && (
                    <button
                        onClick={() => navigate('/builder')}
                        className="relative z-10 flex items-center gap-3 px-10 py-5 bg-gamma-500 text-white rounded-[2rem] font-black uppercase text-xs tracking-[0.2em] hover:bg-gamma-600 transition-all shadow-gamma active:scale-95 group/btn"
                    >
                        Access Editor
                        <ChevronRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                )}
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
                {templates.map((t, index) => (
                    <motion.div
                        key={t.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        onClick={() => {
                            setTemplate(t.id);
                        }}
                        className={`group relative flex flex-col premium-card rounded-[2.5rem] border-2 transition-all cursor-pointer overflow-hidden active:scale-[0.98] duration-500 ${template === t.id
                                ? 'border-gamma-500 ring-8 ring-gamma-500/20 shadow-gamma-lg scale-[1.02] z-10'
                                : 'border-border-default hover:border-gamma-500/50 hover:shadow-dark-lg'
                            }`}
                    >
                        {/* Template Preview */}
                        <div className="h-64 bg-dark-hover relative overflow-hidden flex items-center justify-center">
                            {t.imageUrl ? (
                                <img src={t.imageUrl} alt={t.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                            ) : (
                                <>
                                    <div className="absolute inset-0 opacity-10 flex flex-col gap-4 p-8 pointer-events-none">
                                        <div className="h-6 w-full bg-text-primary rounded-full" />
                                        <div className="h-2 w-3/4 bg-text-secondary rounded-full" />
                                        <div className="h-2 w-1/2 bg-text-secondary rounded-full" />
                                    </div>
                                    <div className="relative z-10 flex flex-col items-center gap-4 text-center">
                                        <div className={`w-20 h-20 rounded-3xl ${t.colors[0]} flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-500`}>
                                            <Palette className="w-10 h-10 text-white opacity-60" />
                                        </div>
                                    </div>
                                </>
                            )}

                            {/* Badge */}
                            {t.badge && (
                                <div className="absolute top-4 right-4 px-3 py-1.5 bg-gamma-500 text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-gamma flex items-center gap-1">
                                    <Award className="w-3 h-3" />
                                    {t.badge}
                                </div>
                            )}

                            {/* Active Indicator */}
                            {template === t.id && (
                                <div className="absolute inset-0 bg-gamma-500/10 backdrop-blur-[1px] flex items-center justify-center">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="bg-gamma-500 p-4 rounded-full shadow-gamma-lg text-white"
                                    >
                                        <CheckCircle className="w-8 h-8" />
                                    </motion.div>
                                </div>
                            )}
                        </div>

                        <div className="p-8 space-y-4">
                            <div className="flex items-center justify-between">
                                <h3 className="font-black text-text-primary text-2xl tracking-tight leading-none group-hover:text-gamma-500 transition-colors uppercase">
                                    {t.name}
                                </h3>
                                {template === t.id && (
                                    <Zap className="w-5 h-5 text-gamma-500 fill-gamma-500" />
                                )}
                            </div>

                            <p className="text-xs text-gamma-500 font-bold uppercase tracking-widest">{t.category}</p>
                            <p className="text-sm text-text-secondary font-medium leading-relaxed">{t.description}</p>

                            <div className="pt-6 flex items-center justify-between border-t border-border-light mt-auto">
                                <div className="flex -space-x-3">
                                    {t.colors.map((c, i) => (
                                        <div
                                            key={i}
                                            className={`w-8 h-8 rounded-xl border-4 border-dark-card ${c} shadow-md group-hover:-translate-y-2 transition-transform`}
                                            style={{ transitionDelay: `${i * 75}ms` }}
                                        />
                                    ))}
                                </div>
                                <span className={`text-[10px] font-black uppercase tracking-[0.3em] ${template === t.id ? 'text-gamma-500' : 'text-text-muted'} transition-colors`}>
                                    {template === t.id ? 'Active' : 'Select'}
                                </span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Info Card */}
            <div className="bg-gradient-to-br from-gamma-600 to-gamma-700 p-12 rounded-[2.5rem] text-white flex flex-col md:flex-row gap-12 items-center relative overflow-hidden shadow-gamma-lg">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent)]" />
                <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center shrink-0 border border-white/20 backdrop-blur-sm">
                    <Palette className="w-10 h-10 text-gamma-200" />
                </div>
                <div className="flex-1 space-y-4 relative z-10">
                    <h4 className="font-black text-2xl tracking-tight">Recruiter-First Psychology</h4>
                    <p className="text-gamma-100/90 text-sm leading-relaxed font-medium">
                        "Your resume has roughly 6 seconds to capture a recruiter's attention. Our designs use strategic white space, high-contrast headers, and logical flow to ensure your most important achievements are seen first."
                    </p>
                </div>
                <div className="flex flex-col gap-3 shrink-0 relative z-10">
                    <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-gamma-200">
                        <CheckCircle className="w-4 h-4" /> ATS COMPATIBLE
                    </div>
                    <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-gamma-200">
                        <CheckCircle className="w-4 h-4" /> ISO 210MM A4
                    </div>
                    <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-gamma-200">
                        <CheckCircle className="w-4 h-4" /> PDF READY
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Templates;
