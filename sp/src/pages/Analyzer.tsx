import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useResumeStore } from '../store/resumeStore';
import { aiService } from '../services/aiService';
import { Sparkles, Target, AlertCircle, CheckCircle, Search, Briefcase, TrendingUp } from 'lucide-react';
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

    // Determine ATS score color
    const getATSColor = (score: number) => {
        if (score >= 75) return 'text-gamma-500';
        if (score >= 50) return 'text-amber-400';
        return 'text-red-400';
    };

    return (
        <div className="space-y-8 pb-40">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-text-primary tracking-tight">AI Resume Intelligence</h1>
                    <p className="text-text-secondary mt-2 font-medium">Powered by Advanced Agentic AI</p>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={() => navigate('/builder')}
                        className="px-6 py-3 bg-dark-hover text-text-primary border border-border-light rounded-2xl font-bold hover:bg-dark-secondary transition-all"
                    >
                        Back to Editor
                    </button>
                    <button
                        onClick={() => navigate('/export')}
                        className="px-6 py-3 bg-gamma-500 text-white rounded-2xl font-bold hover:bg-gamma-600 transition-all shadow-gamma"
                    >
                        Export Resume
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* ATS Analysis Section */}
                <section className="space-y-6">
                    <div className="premium-card p-10">
                        <div className="flex items-center justify-between mb-10">
                            <div>
                                <h2 className="text-2xl font-black text-text-primary tracking-tight flex items-center gap-3">
                                    <Target className="w-8 h-8 text-gamma-500" />
                                    ATS Engine
                                </h2>
                                <p className="text-sm font-medium text-text-muted mt-1 uppercase tracking-widest">Structural Analysis</p>
                            </div>
                            <button
                                onClick={handleRunATS}
                                disabled={isAnalyzing}
                                className="flex items-center gap-2 px-6 py-3 bg-gamma-500 text-white rounded-2xl font-bold hover:bg-gamma-600 transition-all shadow-gamma disabled:opacity-50"
                            >
                                {isAnalyzing ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Sparkles className="w-4 h-4" />}
                                {isAnalyzing ? 'Processing...' : 'Analyze Now'}
                            </button>
                        </div>

                        {atsResult ? (
                            <div className="space-y-10">
                                {/* ATS Score Display */}
                                <div className="relative p-10 bg-dark-hover rounded-[2rem] text-center overflow-hidden border border-border-default">
                                    <div className="relative z-10">
                                        <span className={`text-7xl font-black tracking-tighter ${getATSColor(atsResult.score)}`}>
                                            {atsResult.score}%
                                        </span>
                                        <p className="text-xs font-black text-text-muted uppercase tracking-[0.2em] mt-3">ATS Optimization Index</p>
                                    </div>
                                    <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-gamma-500/10 rounded-full blur-3xl" />

                                    {/* Score Indicator */}
                                    <div className="mt-6 flex items-center justify-center gap-2">
                                        <TrendingUp className={`w-5 h-5 ${getATSColor(atsResult.score)}`} />
                                        <span className="text-sm font-bold text-text-secondary">
                                            {atsResult.score >= 75 ? 'Excellent' : atsResult.score >= 50 ? 'Good' : 'Needs Work'}
                                        </span>
                                    </div>
                                </div>

                                <div className="space-y-8">
                                    <div className="p-6 rounded-2xl bg-gamma-500/10 border-l-8 border-gamma-500">
                                        <p className="text-text-primary font-bold leading-relaxed">"{atsResult.feedback}"</p>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-4">
                                            <h3 className="text-xs font-black uppercase text-text-muted tracking-widest flex items-center gap-2">
                                                <AlertCircle className="w-4 h-4 text-amber-500" /> Critical Gaps
                                            </h3>
                                            <ul className="space-y-3">
                                                {(atsResult.improvementAreas || []).map((area, i) => (
                                                    <li key={i} className="flex items-start gap-3 text-sm text-text-secondary font-bold leading-tight bg-dark-hover p-3 rounded-xl border border-border-light">
                                                        <div className="mt-1 w-2 h-2 bg-amber-400 rounded-full flex-shrink-0" />
                                                        {area}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="space-y-4">
                                            <h3 className="text-xs font-black uppercase text-text-muted tracking-widest flex items-center gap-2">
                                                <Search className="w-4 h-4 text-gamma-500" /> Key Keywords
                                            </h3>
                                            <div className="flex flex-wrap gap-2">
                                                {(atsResult.missingKeywords || []).map((kw, i) => (
                                                    <span key={i} className="px-3 py-1.5 bg-gamma-500/10 text-gamma-500 rounded-lg text-xs font-black border border-gamma-500/20 uppercase tracking-tighter">
                                                        + {kw}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="text-center py-20 bg-dark-hover rounded-[2rem] border-4 border-dashed border-border-default">
                                <Target className="w-20 h-20 mx-auto mb-6 text-text-muted opacity-30" />
                                <h3 className="text-lg font-black text-text-muted uppercase tracking-widest">Ready for Analysis</h3>
                                <p className="text-text-muted mt-2 font-medium">Click "Analyze Now" to audit your resume structure.</p>
                            </div>
                        )}
                    </div>
                </section>

                {/* Job Matcher Section */}
                <section className="space-y-6">
                    <div className="bg-gradient-to-br from-dark-card to-dark-hover p-10 rounded-[2.5rem] shadow-dark-lg relative overflow-hidden group border border-border-default">
                        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-gamma-500/10 rounded-full blur-[100px] transition-all group-hover:bg-gamma-500/20" />

                        <div className="relative z-10 flex items-center justify-between mb-8">
                            <div>
                                <h2 className="text-2xl font-black text-text-primary tracking-tight flex items-center gap-3">
                                    <Briefcase className="w-8 h-8 text-gamma-500" />
                                    Job Alignment
                                </h2>
                                <p className="text-sm font-medium text-text-muted mt-1 uppercase tracking-widest">Strategic Matcher</p>
                            </div>
                        </div>

                        <div className="relative z-10 space-y-6">
                            <textarea
                                value={jd}
                                onChange={(e) => setJd(e.target.value)}
                                className="w-full h-56 bg-dark-hover border border-border-default rounded-[1.5rem] p-6 text-text-primary text-sm focus:ring-4 focus:ring-gamma-500/20 focus:border-gamma-500 outline-none transition-all placeholder:text-text-muted resize-none font-medium leading-relaxed custom-scrollbar"
                                placeholder="Paste the target Job Description here to analyze your matching score..."
                            />
                            <button
                                onClick={handleRunMatch}
                                disabled={isMatching || !jd}
                                className="w-full py-4 bg-gamma-500 text-white rounded-2xl font-black uppercase text-xs tracking-[0.2em] hover:bg-gamma-600 transition-all disabled:opacity-50 flex items-center justify-center gap-3 shadow-gamma active:scale-[0.98]"
                            >
                                {isMatching ? 'Calculating Alignment...' : 'Verify Contextual Match'}
                                {!isMatching && <CheckCircle className="w-5 h-5" />}
                            </button>
                        </div>

                        {jdMatch && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="mt-12 space-y-8 pt-8 border-t border-border-light relative z-10"
                            >
                                <div className="flex items-end justify-between">
                                    <div>
                                        <p className="text-xs font-black text-text-muted uppercase tracking-widest mb-2">Match Probability</p>
                                        <span className={`text-5xl font-black tracking-tighter ${jdMatch.score > 70 ? 'text-gamma-500' : 'text-amber-400'}`}>
                                            {jdMatch.score}<span className="text-2xl opacity-50">%</span>
                                        </span>
                                    </div>
                                    <span className="text-xs font-bold text-text-muted bg-dark-hover px-4 py-2 rounded-full border border-border-light">Benchmark: 80%</span>
                                </div>

                                <div className="w-full h-4 bg-dark-hover rounded-full overflow-hidden p-1 border border-border-light">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${jdMatch.score}%` }}
                                        transition={{ duration: 1, ease: "easeOut" }}
                                        className={`h-full rounded-full ${jdMatch.score > 70 ? 'bg-gradient-to-r from-gamma-600 to-gamma-400 shadow-gamma' : 'bg-gradient-to-r from-amber-600 to-amber-400'}`}
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-8">
                                    <div className="space-y-4">
                                        <p className="text-[10px] font-black text-gamma-500 uppercase tracking-[0.2em]">Verified Skills</p>
                                        <div className="flex flex-wrap gap-2">
                                            {(jdMatch.matchingSkills || []).map((s, i) => (
                                                <span key={i} className="text-[11px] font-bold text-gamma-400 bg-gamma-500/10 px-3 py-1.5 rounded-lg border border-gamma-500/20">
                                                    {s}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <p className="text-[10px] font-black text-rose-400 uppercase tracking-[0.2em]">Priority Gaps</p>
                                        <div className="flex flex-wrap gap-2">
                                            {(jdMatch.missingSkills || []).map((s, i) => (
                                                <span key={i} className="text-[11px] font-bold text-rose-400 bg-rose-500/10 px-3 py-1.5 rounded-lg border border-rose-500/20">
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
                <div className="premium-card p-8 md:p-12 relative overflow-hidden transition-all hover:shadow-dark-lg">
                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
                        <div className="lg:col-span-2 space-y-6">
                            <div className="inline-flex items-center gap-3 px-4 py-2 bg-gamma-500/10 text-gamma-500 rounded-full text-xs font-black uppercase tracking-widest">
                                <Sparkles className="w-4 h-4" />
                                Premium AI Feature
                            </div>
                            <h2 className="text-3xl md:text-4xl font-black text-text-primary tracking-tight leading-tight">
                                Get Reviewed by a <br />
                                <span className="gradient-text">Senior Tech Recruiter</span>
                            </h2>
                            <p className="text-base md:text-lg font-medium text-text-secondary flex items-center gap-3">
                                "We scan 1000s of resumes daily. Let the AI tell you if yours stands out."
                            </p>

                            {!recruiterFeedback && (
                                <button
                                    onClick={handleSimulateReview}
                                    disabled={isSimulating}
                                    className="px-8 md:px-10 py-4 md:py-5 bg-gamma-500 text-white rounded-[1.5rem] md:rounded-[2rem] font-black uppercase text-xs md:text-sm tracking-[0.2em] hover:bg-gamma-600 transition-all shadow-gamma flex items-center justify-center lg:justify-start gap-4 active:scale-[0.97]"
                                >
                                    {isSimulating ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Search className="w-5 h-5" />}
                                    {isSimulating ? 'Simulating Review...' : 'Simulate Recruiter Review'}
                                </button>
                            )}
                        </div>

                        <div className="relative lg:block hidden">
                            <div className="w-64 h-64 mx-auto rounded-[3rem] bg-dark-hover border border-border-default flex items-center justify-center p-8 group-hover:rotate-3 transition-transform text-text-muted">
                                <Search className="w-32 h-32 opacity-20" />
                            </div>
                            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gamma-500 rounded-3xl p-6 shadow-gamma rotate-12 flex items-center justify-center">
                                <CheckCircle className="w-5 h-5 text-white" />
                            </div>
                        </div>
                    </div>

                    {recruiterFeedback && (
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-12 md:mt-20 relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 pt-12 border-t border-border-light"
                        >
                            <div className="p-8 md:p-10 bg-rose-500/10 rounded-[2rem] md:rounded-[2.5rem] border border-rose-500/20 flex flex-col justify-between">
                                <div>
                                    <h3 className="text-xs font-black uppercase tracking-[0.2em] text-rose-400 mb-6">Critical Shortcomings</h3>
                                    <div className="space-y-4">
                                        {(recruiterFeedback.redFlags || []).map((flag, i) => (
                                            <p key={i} className="text-sm font-bold text-rose-300 flex items-start gap-4">
                                                <span className="shrink-0 mt-1">🚩</span>
                                                {flag}
                                            </p>
                                        ))}
                                    </div>
                                </div>
                                <p className="text-[10px] font-black text-rose-400/50 uppercase mt-10">Human Priority: High</p>
                            </div>

                            <div className="p-8 md:p-10 bg-gradient-to-br from-dark-card to-dark-hover rounded-[2rem] md:rounded-[2.5rem] text-center flex flex-col items-center justify-center min-h-[300px] border border-border-default">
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
                                            stroke="#22C55E"
                                            strokeWidth="10%"
                                            strokeDasharray="282%"
                                            initial={{ strokeDashoffset: "282%" }}
                                            animate={{ strokeDashoffset: `${282 - (282 * recruiterFeedback.probability) / 100}%` }}
                                            transition={{ duration: 2, ease: "easeOut" }}
                                            strokeLinecap="round"
                                        />
                                    </svg>
                                    <span className="absolute text-4xl md:text-5xl font-black text-gamma-500">{recruiterFeedback.probability}%</span>
                                </div>
                                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-text-muted">Shortlist Probability</h3>
                            </div>

                            <div className="p-8 md:p-10 bg-gamma-500/10 rounded-[2rem] md:rounded-[2.5rem] border border-gamma-500/20">
                                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-gamma-500 mb-6">Pro Optimization Tips</h3>
                                <div className="space-y-4">
                                    {(recruiterFeedback.tips || []).map((tip, i) => (
                                        <p key={i} className="text-sm font-bold text-gamma-400 flex items-start gap-4 leading-relaxed">
                                            <div className="w-5 h-5 rounded-full bg-gamma-500 text-white flex items-center justify-center text-[10px] shrink-0 mt-0.5 font-black">{i + 1}</div>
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
