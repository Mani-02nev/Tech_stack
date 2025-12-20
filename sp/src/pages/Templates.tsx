import { useNavigate } from 'react-router-dom';
import { useResumeStore } from '../store/resumeStore';
import { Palette, CheckCircle, ChevronRight, Sparkles } from 'lucide-react';
import { type TemplateType } from '../types';
import { motion } from 'framer-motion';

const Templates = () => {
    const navigate = useNavigate();
    const { template, setTemplate } = useResumeStore();

    const templates: { id: TemplateType; name: string; description: string; colors: string[]; imageUrl?: string }[] = [
        {
            id: 'professional',
            name: 'MNC Standard / Corporate',
            description: 'The gold standard layout preferred by Fortune 500 recruiters and top MNCs.',
            colors: ['bg-slate-900', 'bg-white', 'bg-slate-300'],
        },
        {
            id: 'minimal',
            name: 'Silicon Valley / FAANG',
            description: 'Clean, whitespace-heavy design favored by top tech firms (Google, Meta, Amazon).',
            colors: ['bg-slate-400', 'bg-slate-100', 'bg-white'],
        },
        {
            id: 'executive',
            name: 'Executive Leadership',
            description: 'High-impact design for C-Suite, Director, and Senior Management roles.',
            colors: ['bg-amber-600', 'bg-amber-50', 'bg-white'],
        },
        {
            id: 'tech',
            name: 'Modern Tech Stack',
            description: 'Optimized for Developers to showcase technical skills and GitHub activity.',
            colors: ['bg-primary-600', 'bg-slate-100', 'bg-white'],
            imageUrl: 'tech_template_sample_1766235961943.png'
        },
        {
            id: 'modern',
            name: 'Modern Professional',
            description: 'A versatile, contemporary approach perfect for Startups and Digital Agencies.',
            colors: ['bg-violet-600', 'bg-white', 'bg-violet-50'],
        },
        {
            id: 'academic',
            name: 'Ivy League / Academic',
            description: 'Structured, detailed CV format for Researchers, Professors, and PhDs.',
            colors: ['bg-primary-900', 'bg-slate-50', 'bg-white'],
        },
        {
            id: 'creative',
            name: 'Creative / Brand',
            description: 'Vibrant layout for Marketing, Design, and Creative portfolios.',
            colors: ['bg-rose-600', 'bg-amber-100', 'bg-rose-50'],
            imageUrl: 'creative_template_sample_1766235979330.png'
        },
        {
            id: 'elegant',
            name: 'Elegant / Luxury',
            description: 'Sophisticated aesthetic for high-end Fashion, Real Estate, and Lifestyle roles.',
            colors: ['bg-slate-800', 'bg-stone-50', 'bg-stone-100'],
        },
        {
            id: 'fresher',
            name: 'Graduate / Fresher',
            description: 'Specifically designed to highlight education and internships for new graduates.',
            colors: ['bg-emerald-600', 'bg-emerald-50', 'bg-white'],
        },
    ];

    return (
        <div className="space-y-12 pb-32 -mt-4">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-8 bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary-50 rounded-full -mr-32 -mt-32 blur-3xl opacity-50 group-hover:scale-110 transition-transform duration-700" />
                <div className="relative z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-50 text-primary-600 rounded-full text-[10px] font-black uppercase tracking-widest mb-4">
                        <Sparkles className="w-3 h-3" />
                        AI-Ready Designs
                    </div>
                    <h1 className="text-5xl font-black text-slate-950 tracking-tight leading-none">Select Design</h1>
                    <p className="text-slate-500 mt-4 font-medium text-lg italic">Every template is ATS-optimized and recruiter-approved.</p>
                </div>
                {template && (
                    <button
                        onClick={() => navigate('/builder')}
                        className="relative z-10 flex items-center gap-3 px-10 py-5 bg-slate-950 text-white rounded-[2rem] font-black uppercase text-xs tracking-[0.2em] hover:bg-slate-800 transition-all shadow-2xl active:scale-95 group/btn"
                    >
                        Access Editor
                        <ChevronRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                )}
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
                {templates.map((t) => (
                    <div
                        key={t.id}
                        onClick={() => {
                            setTemplate(t.id);
                        }}
                        className={`group relative flex flex-col bg-white rounded-[3.5rem] border-2 transition-all cursor-pointer overflow-hidden active:scale-[0.98] duration-500 ${template === t.id
                            ? 'border-primary-600 ring-[15px] ring-primary-50 shadow-[0_50px_100px_rgba(0,0,0,0.15)] scale-[1.02] z-10'
                            : 'border-slate-50 hover:border-primary-100 hover:shadow-[0_40px_80px_rgba(0,0,0,0.08)]'
                            }`}
                    >
                        {/* Template Swatch / Image Placeholder */}
                        <div className="h-64 bg-slate-50 relative overflow-hidden flex items-center justify-center">
                            {t.imageUrl ? (
                                <img src={t.imageUrl} alt={t.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                            ) : (
                                <>
                                    <div className="absolute inset-0 opacity-10 flex flex-col gap-4 p-8 pointer-events-none">
                                        <div className="h-6 w-full bg-slate-900 rounded-full" />
                                        <div className="h-2 w-3/4 bg-slate-400 rounded-full" />
                                        <div className="h-2 w-1/2 bg-slate-400 rounded-full" />
                                    </div>
                                    <div className="relative z-10 flex flex-col items-center gap-4 text-center">
                                        <div className={`w-20 h-20 rounded-3xl ${t.colors[0]} flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-500`}>
                                            <Palette className="w-10 h-10 text-white opacity-40" />
                                        </div>
                                    </div>
                                </>
                            )}

                            {template === t.id && (
                                <div className="absolute inset-0 bg-primary-600/10 backdrop-blur-[1px] flex items-center justify-center">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="bg-white p-4 rounded-full shadow-2xl text-primary-600 border-4 border-primary-50"
                                    >
                                        <CheckCircle className="w-8 h-8 fill-primary-50" />
                                    </motion.div>
                                </div>
                            )}
                        </div>

                        <div className="p-12 space-y-6">
                            <h3 className="font-black text-slate-950 text-3xl tracking-tighter leading-none group-hover:text-primary-600 transition-colors uppercase">{t.name}</h3>
                            <p className="text-[15px] text-slate-500 font-bold leading-relaxed italic opacity-80">{t.description}</p>

                            <div className="pt-8 flex items-center justify-between border-t border-slate-100 mt-auto">
                                <div className="flex -space-x-4">
                                    {t.colors.map((c, i) => (
                                        <div key={i} className={`w-10 h-10 rounded-2xl border-[5px] border-white ${c} shadow-md group-hover:-translate-y-2 transition-transform`} style={{ transitionDelay: `${i * 75}ms` }} />
                                    ))}
                                </div>
                                <span className={`text-[11px] font-black uppercase tracking-[0.3em] ${template === t.id ? 'text-primary-600' : 'text-slate-200'} transition-colors`}>
                                    {template === t.id ? 'Active' : 'Preview'}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-indigo-950 p-12 rounded-[3.5rem] text-white flex flex-col md:flex-row gap-12 items-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.15),transparent)]" />
                <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center shrink-0 border border-white/10">
                    <Palette className="w-10 h-10 text-indigo-400" />
                </div>
                <div className="flex-1 space-y-4">
                    <h4 className="font-black text-2xl tracking-tight">Recruiter-First Psychology</h4>
                    <p className="text-indigo-200/80 text-sm leading-relaxed font-bold italic">
                        "Your resume has roughly 6 seconds to capture a recruiter's attention. Our designs use strategic white space, high-contrast headers, and logical flow to ensure your most important achievements are seen first."
                    </p>
                </div>
                <div className="flex flex-col gap-2 shrink-0">
                    <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-indigo-400">
                        <CheckCircle className="w-3 h-3" /> ATS COMPATIBLE
                    </div>
                    <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-indigo-400">
                        <CheckCircle className="w-3 h-3" /> ISO 210MM A4
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Templates;
