import { useState } from 'react';
import { useResumeStore } from '../store/resumeStore';
import PageEditor from '../components/ResumeEditor/PageEditor';
import MasterResumeRenderer from '../components/ResumeRender/MasterResumeRenderer';
import { FileText, Download, Sparkles, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ResumeBuilder = () => {
    const { document } = useResumeStore();
    const [activePageIndex, setActivePageIndex] = useState(0);
    const navigate = useNavigate();

    // Safety check just in case document isn't loaded yet
    if (!document || !document.pages || document.pages.length === 0) {
        return <div className="text-white p-10">Loading Editor...</div>;
    }

    const activePage = document.pages.find(p => p.pageIndex === activePageIndex) || document.pages[0];

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="flex flex-col h-screen bg-dark-primary text-text-primary overflow-hidden print:h-auto print:overflow-visible">
            {/* Top Toolbar */}
            <header className="h-20 border-b border-border-default bg-gradient-to-r from-dark-card to-dark-hover flex items-center justify-between px-8 z-20 shrink-0 print:hidden shadow-dark-lg">
                <div className="flex items-center gap-6">
                    <button onClick={() => navigate('/')} className="p-3 hover:bg-dark-hover rounded-xl text-text-secondary hover:text-gamma-500 transition-all active:scale-95">
                        <ChevronLeft className="w-5 h-5" />
                    </button>
                    <div className="flex items-center gap-3">
                        <FileText className="w-6 h-6 text-gamma-500" />
                        <h1 className="font-black text-xl hidden md:block text-text-primary">Resume <span className="text-gamma-500">Editor</span></h1>
                    </div>
                    <div className="h-8 w-px bg-border-default mx-2" />
                    <div className="flex gap-3">
                        {document.pages.map((page) => (
                            <button
                                key={page.pageIndex}
                                onClick={() => setActivePageIndex(page.pageIndex)}
                                className={`px-5 py-2.5 rounded-2xl text-xs font-black uppercase tracking-[0.15em] flex items-center gap-2 transition-all ${activePageIndex === page.pageIndex
                                    ? 'bg-gamma-500 text-white shadow-gamma'
                                    : 'bg-dark-hover text-text-muted hover:text-text-primary hover:bg-dark-card border border-border-default'
                                    }`}
                            >
                                <FileText className="w-3.5 h-3.5" />
                                {page.pageType === 'PRIMARY' ? 'Page 1' : 'Page 2'}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <button
                        onClick={() => navigate('/analyzer')}
                        className="px-5 py-3 glass-card border-gamma-500/30 rounded-2xl text-xs font-bold uppercase tracking-[0.15em] hover:bg-gamma-500/10 transition-all flex items-center gap-2 group"
                    >
                        <Sparkles className="w-4 h-4 text-gamma-500 group-hover:scale-110 transition-transform" />
                        <span className="text-text-primary group-hover:text-gamma-400 transition-colors">AI Analyzer</span>
                    </button>
                    <button
                        onClick={handlePrint}
                        className="px-6 py-3 bg-gamma-500 text-white rounded-2xl text-xs font-black uppercase tracking-[0.15em] hover:bg-gamma-600 transition-all flex items-center gap-2 shadow-gamma active:scale-95 group"
                    >
                        <Download className="w-4 h-4 group-hover:scale-110 transition-transform" />
                        Export PDF
                    </button>
                </div>
            </header>

            <div className="flex flex-1 overflow-hidden relative print:overflow-visible print:h-auto">
                {/* Editor Pane (Left) */}
                <div className="w-full lg:w-[45%] xl:w-[40%] overflow-y-auto custom-scrollbar border-r border-border-default pb-20 bg-gradient-to-br from-dark-primary via-dark-secondary to-dark-primary print:hidden">
                    <PageEditor page={activePage} />
                </div>

                {/* Preview Pane (Right) */}
                <div className="hidden lg:flex flex-1 bg-gradient-to-br from-neutral-50 to-neutral-100 overflow-y-auto justify-center p-10 relative print:fixed print:inset-0 print:z-50 print:bg-white print:block print:w-screen print:h-auto print:overflow-visible print:p-0">
                    <div className="scale-[0.85] origin-top shadow-2xl rounded-2xl overflow-hidden print:scale-100 print:shadow-none print:transform-none print:rounded-none">
                        <MasterResumeRenderer />
                    </div>

                    {/* Floating Info */}
                    <div className="absolute bottom-8 right-8 px-5 py-3 bg-white/90 backdrop-blur-sm rounded-2xl text-[10px] font-bold text-neutral-600 shadow-lg border border-neutral-200 pointer-events-none print:hidden flex items-center gap-2">
                        <div className="w-2 h-2 bg-gamma-500 rounded-full animate-pulse"></div>
                        A4 Preview • Scale 100%
                    </div>
                </div>
            </div>

            {/* Mobile Switcher for Preview (Floating) */}
            <div className="lg:hidden absolute bottom-6 left-1/2 -translate-x-1/2 z-50 flex gap-2 print:hidden">
                <button
                    onClick={() => { /* Toggle mobile preview logic if needed */ }}
                    className="px-6 py-3 bg-dark-card border border-border-default rounded-full text-xs font-bold uppercase tracking-widest shadow-dark-lg"
                >
                    Show Preview
                </button>
            </div>
        </div>
    );
};

export default ResumeBuilder;
