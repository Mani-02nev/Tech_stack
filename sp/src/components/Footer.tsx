import { Heart, Code, ShieldCheck } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-dark-secondary border-t border-border-default mt-auto">
            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">

                    {/* Brand & Developer Info */}
                    <div className="space-y-2">
                        <h3 className="text-xl font-black text-text-primary tracking-tight">KS Resume Builder AI</h3>
                        <div className="flex items-center gap-2 text-sm font-medium text-text-secondary justify-center md:justify-start">
                            <Code className="w-4 h-4 text-gamma-500" />
                            <span>Master Developer: <span className="text-gamma-500 font-bold">KARUPPASAMY</span></span>
                        </div>
                        <p className="text-xs text-text-muted">© {new Date().getFullYear()} All Rights Reserved.</p>
                    </div>

                    {/* Links / Badges */}
                    <div className="flex items-center gap-6">
                        <div className="group flex flex-col items-center md:items-end">
                            <span className="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-text-muted mb-1">
                                <ShieldCheck className="w-3 h-3" /> Secure System
                            </span>
                        </div>
                        <div className="w-px h-8 bg-border-light hidden md:block" />
                        <div className="flex items-center gap-2 text-xs font-bold text-text-secondary">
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
