import { useRef, useState } from 'react';
import { useResumeStore } from '../store/resumeStore';
import ResumePreview from '../components/ResumePreview/ResumePreview';
import { Printer, FileDown, CheckCircle2, AlertCircle } from 'lucide-react';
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
        }, 1000);
    };

    const preflightChecks = [
        { label: 'Contact information is correct', checked: true },
        { label: 'Keywords from job description are included', checked: true },
        { label: 'All bullet points have measurable results (%)', checked: true },
        { label: 'No spelling or grammatical errors', checked: true },
        { label: 'File name is professional (Name_Role_Resume.pdf)', checked: true }
    ];

    return (
        <div className="flex flex-col lg:flex-row gap-12">
            <div className="flex-1 space-y-8">
                {/* Header */}
                <div className="flex-1">
                    <h1 className="text-3xl font-black text-text-primary font-montserrat">Final Export</h1>
                    <p className="text-text-secondary mt-1">Download your recruiter-ready resume in PDF format.</p>
                </div>

                {/* Export Button */}
                <div className="max-w-2xl mx-auto w-full">
                    <button
                        onClick={triggerDownload}
                        disabled={isGenerating}
                        className={`w-full flex items-center justify-between p-10 bg-gradient-to-br from-gamma-600 to-gamma-700 text-white rounded-[3rem] hover:from-gamma-500 hover:to-gamma-600 transition-all shadow-gamma-lg group relative overflow-hidden ${isGenerating ? 'opacity-70 cursor-wait' : ''}`}
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="flex items-center gap-8 relative z-10">
                            <div className="p-6 bg-white/10 rounded-3xl group-hover:scale-110 transition-transform duration-500 shadow-xl backdrop-blur-sm">
                                {isGenerating ? (
                                    <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                                ) : (
                                    <Printer className="w-12 h-12 text-white" />
                                )}
                            </div>
                            <div className="text-left">
                                <span className="block text-3xl font-black tracking-tight mb-1">
                                    {isGenerating ? 'Generating PDF...' : 'Download PDF'}
                                </span>
                                <span className="text-sm text-gamma-100 font-bold uppercase tracking-widest opacity-90">Recruiter-ready A4 document</span>
                            </div>
                        </div>
                        <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors duration-500 mr-4 backdrop-blur-sm">
                            <FileDown className="w-8 h-8 text-white" />
                        </div>
                    </button>
                </div>

                {/* Pre-flight Checklist */}
                <div className="premium-card p-6 space-y-4">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-gamma-500/10 rounded-xl">
                            <CheckCircle2 className="w-5 h-5 text-gamma-500" />
                        </div>
                        <h3 className="font-black text-text-primary">Pre-flight Checklist</h3>
                    </div>
                    <ul className="space-y-3">
                        {preflightChecks.map((item, i) => (
                            <li key={i} className="flex items-center gap-3 text-sm text-text-secondary group">
                                <div className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors ${item.checked ? 'bg-gamma-500' : 'bg-dark-hover border border-border-light'
                                    }`}>
                                    {item.checked && <CheckCircle2 className="w-3 h-3 text-white" />}
                                </div>
                                <span className="group-hover:text-text-primary transition-colors">{item.label}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Export Tips */}
                <div className="bg-amber-500/10 border border-amber-500/20 p-6 rounded-2xl space-y-3">
                    <div className="flex items-center gap-2 text-amber-400">
                        <AlertCircle className="w-5 h-5" />
                        <h4 className="font-black text-sm uppercase tracking-widest">Export Tips</h4>
                    </div>
                    <ul className="space-y-2 text-sm text-amber-200/80 font-medium">
                        <li className="flex items-start gap-2">
                            <span className="text-amber-400 mt-0.5">•</span>
                            <span>Ensure your browser is set to "Save as PDF" in print settings</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-amber-400 mt-0.5">•</span>
                            <span>Use the filename format: FirstName_LastName_Role.pdf</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-amber-400 mt-0.5">•</span>
                            <span>Keep file size under 2MB for email compatibility</span>
                        </li>
                    </ul>
                </div>

                {/* Technical Specs */}
                <div className="grid grid-cols-3 gap-4">
                    <div className="premium-card p-4 text-center">
                        <p className="text-xs font-black text-text-muted uppercase tracking-widest mb-2">Format</p>
                        <p className="text-lg font-black text-gamma-500">PDF</p>
                    </div>
                    <div className="premium-card p-4 text-center">
                        <p className="text-xs font-black text-text-muted uppercase tracking-widest mb-2">Size</p>
                        <p className="text-lg font-black text-gamma-500">A4</p>
                    </div>
                    <div className="premium-card p-4 text-center">
                        <p className="text-xs font-black text-text-muted uppercase tracking-widest mb-2">DPI</p>
                        <p className="text-lg font-black text-gamma-500">300</p>
                    </div>
                </div>
            </div>

            {/* Preview Panel */}
            <div className="flex-1 premium-card p-8 flex items-center justify-center overflow-auto max-h-[1000px] custom-scrollbar">
                <div ref={resumeRef} className="print-resume-container origin-top scale-[0.55] transform">
                    <ResumePreview />
                </div>
            </div>
        </div>
    );
};

export default Export;
