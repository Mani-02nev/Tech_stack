import { useState } from 'react';
import { Plus, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ListFormProps {
    title: string;
    items: string[];
    onAdd: (item: string) => void;
    onRemove: (item: string) => void;
    placeholder: string;
    icon: any;
    subtitle?: string;
}

const ListForm = ({ title, items, onAdd, onRemove, placeholder, icon: Icon, subtitle }: ListFormProps) => {
    const [newItem, setNewItem] = useState('');

    const handleAdd = (e: React.FormEvent) => {
        e.preventDefault();
        if (newItem.trim()) {
            onAdd(newItem.trim());
            setNewItem('');
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex items-center justify-between bg-white/50 backdrop-blur-sm p-6 rounded-[2rem] border border-slate-100 shadow-sm">
                <div>
                    <h3 className="text-2xl font-black text-slate-950 flex items-center gap-3 tracking-tight uppercase">
                        <Icon className="w-6 h-6 text-primary-600" />
                        {title}
                    </h3>
                    {subtitle && <p className="text-sm text-slate-400 font-medium mt-1">{subtitle}</p>}
                </div>
            </div>

            <div className="space-y-6">
                <form onSubmit={handleAdd} className="relative group">
                    <input
                        type="text"
                        value={newItem}
                        onChange={(e) => setNewItem(e.target.value)}
                        className="w-full pl-6 pr-32 py-5 bg-white border border-slate-100 rounded-[1.5rem] focus:ring-4 focus:ring-primary-50 focus:border-primary-400 outline-none transition-all font-bold text-slate-800 shadow-[0_10px_30px_rgba(0,0,0,0.02)]"
                        placeholder={placeholder}
                    />
                    <button
                        type="submit"
                        disabled={!newItem.trim()}
                        className="absolute right-3 top-2 bottom-2 px-6 bg-slate-950 text-white rounded-[1.15rem] text-[10px] font-black uppercase tracking-widest hover:bg-primary-600 transition-all disabled:opacity-20 flex items-center gap-2 group-focus-within:shadow-xl active:scale-95"
                    >
                        <Plus className="w-3.5 h-3.5" />
                        Add Tag
                    </button>
                </form>

                <div className="flex flex-wrap gap-3 min-h-[100px] p-6 bg-slate-50/50 rounded-[2rem] border border-slate-100/50">
                    <AnimatePresence>
                        {items.map((item, idx) => (
                            <motion.div
                                key={item + idx}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.1 } }}
                                className="group flex items-center gap-2 pl-4 pr-2 py-2 bg-white border border-slate-200 rounded-xl shadow-sm hover:border-primary-300 hover:shadow-md transition-all cursor-default"
                            >
                                <span className="text-[11px] font-black text-slate-700 uppercase tracking-widest">{item}</span>
                                <button
                                    onClick={() => onRemove(item)}
                                    className="p-1.5 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all active:scale-90"
                                >
                                    <X className="w-3.5 h-3.5" />
                                </button>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                    {items.length === 0 && (
                        <div className="w-full flex flex-col items-center justify-center py-4 opacity-30 select-none">
                            <Sparkles className="w-8 h-8 text-slate-300 mb-2" />
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Inventory is empty</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ListForm;
