import { useRef, useState } from 'react';
import { useResumeStore } from '../store/resumeStore';
import ResumePreview from '../components/ResumePreview/ResumePreview';
import { Printer, FileDown } from 'lucide-react';
import { useReactToPrint } from 'react-to-print';

const Export = () => {
    const { resumeData } = useResumeStore();
    const resumeRef = useRef<HTMLDivElement>(null);
    const [isGenerating, setIsGenerating] = useState(false);

    const handlePrint = useReactToPrint({
        contentRef: resumeRef,
        documentTitle: `${(resumeData.personalInfo?.fullName || 'Resume').replace(/\s+/g, '_')}_Resume`,
    });

    const triggerDownload = () => {
        setIsGenerating(true);
        setTimeout(() => {
            handlePrint();
            setIsGenerating(false);
        }, 1000); // Changed from 1500 to 1000 for 1-second delay
    };

    return (
        <div className="flex flex-col lg:flex-row gap-12">
            <div className="flex-1 space-y-8">
                {/* Replaced the original header with the new content */}
                <div className="flex-1">
                    <h1 className="text-3xl font-bold text-slate-900 font-montserrat">Final Export</h1>
                    <p className="text-slate-500 mt-1">Download your recruiter-ready resume in your preferred format.</p>
                </div>

                <div className="max-w-2xl mx-auto w-full">
                    <button
                        onClick={triggerDownload}
                        disabled={isGenerating}
                        className={`w-full flex items-center justify-between p-10 bg-slate-900 text-white rounded-[3rem] hover:bg-slate-800 transition-all shadow-[0_30px_100px_rgba(0,0,0,0.1)] group relative overflow-hidden ${isGenerating ? 'opacity-70 cursor-wait' : ''}`}
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-primary-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="flex items-center gap-8 relative z-10">
                            <div className="p-6 bg-white/10 rounded-3xl group-hover:scale-110 transition-transform duration-500 shadow-xl">
                                {isGenerating ? (
                                    <div className="w-12 h-12 border-4 border-primary-400 border-t-transparent rounded-full animate-spin" />
                                ) : (
                                    <Printer className="w-12 h-12 text-primary-400" />
                                )}
                            </div>
                            <div className="text-left">
                                <span className="block text-3xl font-black tracking-tight mb-1">
                                    {isGenerating ? 'Generating PDF...' : 'Download PDF'}
                                </span>
                                <span className="text-sm text-slate-400 font-bold uppercase tracking-widest italic opacity-80">Recruiter-ready A4 document</span>
                            </div>
                        </div>
                        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary-600 transition-colors duration-500 mr-4">
                            <FileDown className="w-8 h-8 text-white" />
                        </div>
                    </button>
                </div>

                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4">
                    <h3 className="font-bold text-slate-900 flex items-center gap-2 underline decoration-indigo-200 underline-offset-4">
                        Pre-flight Checklist
                    </h3>
                    <ul className="space-y-3">
                        {[
                            'Contact information is correct',
                            'Keywords from job description are included',
                            'All bullet points have measurable results (%)',
                            'No spelling or grammatical errors',
                            'File name is professional (Name_Role_Resume.pdf)'
                        ].map((item, i) => (
                            <li key={i} className="flex items-center gap-3 text-sm text-slate-600">
                                <input type="checkbox" className="w-4 h-4 rounded text-primary-600 focus:ring-primary-500" readOnly checked />
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="flex-1 bg-slate-100 p-8 rounded-3xl border border-slate-200 flex items-center justify-center overflow-auto max-h-[1000px]">
                <div ref={resumeRef} className="print-resume-container origin-top scale-[0.55] transform">
                    <ResumePreview />
                </div>
            </div>
        </div>
    );
};

export default Export;
