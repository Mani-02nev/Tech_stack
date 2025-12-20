import { Heart, Code, ShieldCheck } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-slate-200 mt-auto">
            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">

                    {/* Brand & Developer Info */}
                    <div className="space-y-2">
                        <h3 className="text-xl font-black text-slate-900 tracking-tight">KS Resume AI</h3>
                        <div className="flex items-center gap-2 text-sm font-medium text-slate-500 justify-center md:justify-start">
                            <Code className="w-4 h-4 text-emerald-500" />
                            <span>Master Developer: <span className="text-slate-900 font-bold">KARUPPASAMY</span></span>
                        </div>
                        <p className="text-xs text-slate-400">© {new Date().getFullYear()} All Rights Reserved.</p>
                    </div>

                    {/* Links / Badges */}
                    <div className="flex items-center gap-6">
                        <div className="group flex flex-col items-center md:items-end">
                            <span className="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">
                                <ShieldCheck className="w-3 h-3" /> Secure System
                            </span>
                            <span className="text-xs font-bold text-slate-600 group-hover:text-primary-600 transition-colors">
                                Powered by React & Firebase
                            </span>
                        </div>
                        <div className="w-px h-8 bg-slate-100 hidden md:block" />
                        <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                            <span>Made with</span>
                            <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />
                            <span>in India</span>
                        </div>
                    </div>

                </div>
            </div>
        </footer>
    );
};

export default Footer;
