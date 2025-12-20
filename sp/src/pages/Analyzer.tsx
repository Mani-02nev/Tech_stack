import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useResumeStore } from '../store/resumeStore';
import { aiService } from '../services/aiService';
import { Sparkles, Target, AlertCircle, CheckCircle, Search, Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';

const Analyzer = () => {
    const navigate = useNavigate();
    const { resumeData, atsResult, setATSResult, jdMatch, setJDMatch } = useResumeStore();
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [jd, setJd] = useState('');
    const [isMatching, setIsMatching] = useState(false);
    const [recruiterFeedback, setRecruiterFeedback] = useState<{ redFlags: string[], probability: number, tips: string[] } | null>(null);
    const [isSimulating, setIsSimulating] = useState(false);

    const handleRunATS = async () => {
        setIsAnalyzing(true);
        try {
            const result = await aiService.analyzeATS(resumeData);
            setATSResult(result);
        } finally {
            setIsAnalyzing(false);
        }
    };

    const handleRunMatch = async () => {
        if (!jd) return;
        setIsMatching(true);
        try {
            const result = await aiService.matchJobDescription(resumeData, jd);
            setJDMatch(result);
        } finally {
            setIsMatching(false);
        }
    };

    const handleSimulateReview = async () => {
        setIsSimulating(true);
        try {
            const feedback = await aiService.getRecruiterFeedback(resumeData);
            setRecruiterFeedback(feedback);
        } finally {
            setIsSimulating(false);
        }
    };

    return (
        <div className="space-y-8 pb-40">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight">AI Resume Intelligence</h1>
                    <p className="text-slate-500 mt-2 font-medium italic">Powered by Advanced Agentic AI</p>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={() => navigate('/builder')}
                        className="px-6 py-3 bg-white text-slate-900 border border-slate-200 rounded-2xl font-bold hover:bg-slate-50 transition-all shadow-sm"
                    >
                        Back to Editor
                    </button>
                    <button
                        onClick={() => navigate('/export')}
                        className="px-6 py-3 bg-primary-600 text-white rounded-2xl font-bold hover:bg-primary-700 transition-all shadow-xl shadow-primary-200"
                    >
                        Export Resume
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* ATS Analysis Section */}
                <section className="space-y-6">
                    <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-2xl shadow-slate-200/50">
                        <div className="flex items-center justify-between mb-10">
                            <div>
                                <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-3">
                                    <Target className="w-8 h-8 text-primary-600" />
                                    ATS Engine
                                </h2>
                                <p className="text-sm font-medium text-slate-400 mt-1 uppercase tracking-widest">Structural Analysis</p>
                            </div>
                            <button
                                onClick={handleRunATS}
                                disabled={isAnalyzing}
                                className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-xl disabled:opacity-50"
                            >
                                {isAnalyzing ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Sparkles className="w-4 h-4" />}
                                {isAnalyzing ? 'Processing...' : 'Analyze Now'}
                            </button>
                        </div>

                        {atsResult ? (
                            <div className="space-y-10">
                                <div className="relative p-10 bg-slate-50 rounded-[2rem] text-center overflow-hidden border border-slate-100">
                                    <div className="relative z-10">
                                        <span className="text-7xl font-black bg-clip-text text-transparent bg-gradient-to-br from-primary-600 to-indigo-600 tracking-tighter">{atsResult.score}%</span>
                                        <p className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mt-3">ATS Optimization Index</p>
                                    </div>
                                    <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-primary-500/10 rounded-full blur-3xl" />
                                </div>

                                <div className="space-y-8">
                                    <div className="p-6 rounded-2xl bg-indigo-50 border-l-8 border-indigo-500">
                                        <p className="text-indigo-900 font-bold leading-relaxed italic">"{atsResult.feedback}"</p>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-4">
                                            <h3 className="text-xs font-black uppercase text-slate-400 tracking-widest flex items-center gap-2">
                                                <AlertCircle className="w-4 h-4 text-amber-500" /> Critical Gaps
                                            </h3>
                                            <ul className="space-y-3">
                                                {(atsResult.improvementAreas || []).map((area, i) => (
                                                    <li key={i} className="flex items-start gap-3 text-sm text-slate-700 font-bold leading-tight bg-white p-3 rounded-xl border border-slate-50 shadow-sm">
                                                        <div className="mt-1 w-2 h-2 bg-amber-400 rounded-full flex-shrink-0" />
                                                        {area}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="space-y-4">
                                            <h3 className="text-xs font-black uppercase text-slate-400 tracking-widest flex items-center gap-2">
                                                <Search className="w-4 h-4 text-primary-500" /> Key Keywords
                                            </h3>
                                            <div className="flex flex-wrap gap-2">
                                                {(atsResult.missingKeywords || []).map((kw, i) => (
                                                    <span key={i} className="px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg text-xs font-black border border-slate-200 uppercase tracking-tighter">
                                                        + {kw}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="text-center py-20 bg-slate-50 rounded-[2rem] border-4 border-dashed border-slate-100">
                                <Target className="w-20 h-20 mx-auto mb-6 text-slate-200" />
                                <h3 className="text-lg font-black text-slate-400 uppercase tracking-widest">Ready for Analysis</h3>
                                <p className="text-slate-400 mt-2 font-medium">Click "Analyze Now" to audit your resume structure.</p>
                            </div>
                        )}
                    </div>
                </section>

                {/* Job Matcher Section */}
                <section className="space-y-6">
                    <div className="bg-slate-900 p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-emerald-500/10 rounded-full blur-[100px] transition-all group-hover:bg-emerald-500/20" />

                        <div className="relative z-10 flex items-center justify-between mb-8">
                            <div>
                                <h2 className="text-2xl font-black text-white tracking-tight flex items-center gap-3">
                                    <Briefcase className="w-8 h-8 text-emerald-400" />
                                    Job Alignment
                                </h2>
                                <p className="text-sm font-medium text-slate-400 mt-1 uppercase tracking-widest">Strategic Matcher</p>
                            </div>
                        </div>

                        <div className="relative z-10 space-y-6">
                            <textarea
                                value={jd}
                                onChange={(e) => setJd(e.target.value)}
                                className="w-full h-56 bg-white/5 border border-white/10 rounded-[1.5rem] p-6 text-slate-200 text-sm focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all placeholder:text-slate-600 resize-none font-medium leading-relaxed"
                                placeholder="Paste the target Job Description here to analyze your matching score..."
                            />
                            <button
                                onClick={handleRunMatch}
                                disabled={isMatching || !jd}
                                className="w-full py-4 bg-emerald-500 text-slate-950 rounded-2xl font-black uppercase text-xs tracking-[0.2em] hover:bg-emerald-400 transition-all disabled:opacity-50 flex items-center justify-center gap-3 shadow-xl shadow-emerald-500/20 active:scale-[0.98]"
                            >
                                {isMatching ? 'Calculating Alignment...' : 'Verify Contextual Match'}
                                {!isMatching && <CheckCircle className="w-5 h-5" />}
                            </button>
                        </div>

                        {jdMatch && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="mt-12 space-y-8 pt-8 border-t border-white/10 relative z-10"
                            >
                                <div className="flex items-end justify-between">
                                    <div>
                                        <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Match Probability</p>
                                        <span className={`text-5xl font-black tracking-tighter ${jdMatch.score > 70 ? 'text-emerald-400' : 'text-amber-400'}`}>
                                            {jdMatch.score}<span className="text-2xl opacity-50">%</span>
                                        </span>
                                    </div>
                                    <span className="text-xs font-bold text-slate-400 bg-white/5 px-4 py-2 rounded-full border border-white/10">Benchmark: 80%</span>
                                </div>

                                <div className="w-full h-4 bg-white/5 rounded-full overflow-hidden p-1 border border-white/5">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${jdMatch.score}%` }}
                                        transition={{ duration: 1, ease: "easeOut" }}
                                        className={`h-full rounded-full ${jdMatch.score > 70 ? 'bg-gradient-to-r from-emerald-600 to-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.3)]' : 'bg-gradient-to-r from-amber-600 to-amber-400'}`}
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-8">
                                    <div className="space-y-4">
                                        <p className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.2em]">Verified Skills</p>
                                        <div className="flex flex-wrap gap-2">
                                            {(jdMatch.matchingSkills || []).map((s, i) => (
                                                <span key={i} className="text-[11px] font-bold text-emerald-300 bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/20">
                                                    {s}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <p className="text-[10px] font-black text-rose-500 uppercase tracking-[0.2em]">Priority Gaps</p>
                                        <div className="flex flex-wrap gap-2">
                                            {(jdMatch.missingSkills || []).map((s, i) => (
                                                <span key={i} className="text-[11px] font-bold text-rose-300 bg-rose-500/10 px-3 py-1.5 rounded-lg border border-rose-500/20">
                                                    {s}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </div>
                </section>
            </div>

            {/* Premium Recruiter Simulation */}
            <section className="mt-12 group px-4 md:px-0">
                <div className="bg-white p-8 md:p-12 rounded-[2.5rem] md:rounded-[3rem] border border-slate-100 shadow-2xl relative overflow-hidden transition-all hover:shadow-indigo-100">
                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
                        <div className="lg:col-span-2 space-y-6">
                            <div className="inline-flex items-center gap-3 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-full text-xs font-black uppercase tracking-widest">
                                <Sparkles className="w-4 h-4" />
                                Premium AI Feature
                            </div>
                            <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                                Get Reviewed by a <br />
                                <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">Senior Tech Recruiter</span>
                            </h2>
                            <p className="text-base md:text-lg font-medium text-slate-500 flex items-center gap-3 italic">
                                "We scan 1000s of resumes daily. Let the AI tell you if yours stands out."
                            </p>

                            {!recruiterFeedback && (
                                <button
                                    onClick={handleSimulateReview}
                                    disabled={isSimulating}
                                    className="px-8 md:px-10 py-4 md:py-5 bg-slate-900 text-white rounded-[1.5rem] md:rounded-[2rem] font-black uppercase text-xs md:text-sm tracking-[0.2em] hover:bg-slate-800 transition-all shadow-2xl shadow-slate-200 flex items-center justify-center lg:justify-start gap-4 active:scale-[0.97]"
                                >
                                    {isSimulating ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Search className="w-5 h-5" />}
                                    {isSimulating ? 'Simulating Review...' : 'Simulate Recruiter Review'}
                                </button>
                            )}
                        </div>

                        <div className="relative lg:block hidden">
                            <div className="w-64 h-64 mx-auto rounded-[3rem] bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200 flex items-center justify-center p-8 group-hover:rotate-3 transition-transform text-slate-300">
                                <Search className="w-32 h-32 opacity-20" />
                            </div>
                            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-indigo-600 rounded-3xl p-6 shadow-2xl rotate-12 flex items-center justify-center">
                                <CheckCircle className="w-5 h-5 text-white" />
                            </div>
                        </div>
                    </div>

                    {recruiterFeedback && (
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-12 md:mt-20 relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 pt-12 border-t border-slate-100"
                        >
                            <div className="p-8 md:p-10 bg-rose-50 rounded-[2rem] md:rounded-[2.5rem] border border-rose-100 flex flex-col justify-between">
                                <div>
                                    <h3 className="text-xs font-black uppercase tracking-[0.2em] text-rose-500 mb-6">Critical Shortcomings</h3>
                                    <div className="space-y-4">
                                        {(recruiterFeedback.redFlags || []).map((flag, i) => (
                                            <p key={i} className="text-sm font-bold text-rose-900 flex items-start gap-4">
                                                <span className="shrink-0 mt-1">🚩</span>
                                                {flag}
                                            </p>
                                        ))}
                                    </div>
                                </div>
                                <p className="text-[10px] font-black text-rose-300 uppercase mt-10">Human Priority: High</p>
                            </div>

                            <div className="p-8 md:p-10 bg-slate-900 rounded-[2rem] md:rounded-[2.5rem] text-center flex flex-col items-center justify-center min-h-[300px]">
                                <div className="relative w-32 h-32 md:w-40 md:h-40 flex items-center justify-center mb-6">
                                    <svg className="w-full h-full transform -rotate-90">
                                        <circle
                                            cx="50%"
                                            cy="50%"
                                            r="45%"
                                            fill="none"
                                            stroke="rgba(255,255,255,0.05)"
                                            strokeWidth="10%"
                                        />
                                        <motion.circle
                                            cx="50%"
                                            cy="50%"
                                            r="45%"
                                            fill="none"
                                            stroke="white"
                                            strokeWidth="10%"
                                            strokeDasharray="282%"
                                            initial={{ strokeDashoffset: "282%" }}
                                            animate={{ strokeDashoffset: `${282 - (282 * recruiterFeedback.probability) / 100}%` }}
                                            transition={{ duration: 2, ease: "easeOut" }}
                                            strokeLinecap="round"
                                        />
                                    </svg>
                                    <span className="absolute text-4xl md:text-5xl font-black text-white">{recruiterFeedback.probability}%</span>
                                </div>
                                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Shortlist Probability</h3>
                            </div>

                            <div className="p-8 md:p-10 bg-emerald-50 rounded-[2rem] md:rounded-[2.5rem] border border-emerald-100">
                                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-emerald-600 mb-6">Pro Optimization Tips</h3>
                                <div className="space-y-4">
                                    {(recruiterFeedback.tips || []).map((tip, i) => (
                                        <p key={i} className="text-sm font-bold text-emerald-900 flex items-start gap-4 leading-relaxed">
                                            <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px] shrink-0 mt-0.5 font-black">{i + 1}</div>
                                            {tip}
                                        </p>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Analyzer;
