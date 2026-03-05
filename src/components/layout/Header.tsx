import { Bell, Search, Plus, Menu } from 'lucide-react';

interface HeaderProps {
    onMenuClick: () => void;
}

export const Header = ({ onMenuClick }: HeaderProps) => {
    return (
        <header className="glass-header h-[58px] px-4 md:px-6 flex items-center justify-between gap-4 z-30 sticky top-0">
            <div className="flex items-center gap-3 flex-1 min-w-0">
                <button
                    onClick={onMenuClick}
                    className="lg:hidden w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-200 hover:bg-white/[0.06] transition-colors"
                >
                    <Menu size={18} />
                </button>

                {/* Search */}
                <div className="relative flex-1 max-w-md">
                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                        type="text"
                        placeholder="Search issues, projects…"
                        className="input-search"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1 pointer-events-none">
                        <kbd className="hidden sm:block text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/[0.05] border border-white/[0.07] text-slate-500">⌘</kbd>
                        <kbd className="hidden sm:block text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/[0.05] border border-white/[0.07] text-slate-500">K</kbd>
                    </div>
                </div>
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-2 flex-shrink-0">
                <button className="btn-primary">
                    <Plus size={14} className="hidden sm:block" />
                    New Issue
                </button>

                <div className="w-px h-5 bg-white/[0.08] mx-0.5 sm:mx-1" />

                <button
                    className="relative w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-200 hover:bg-white/[0.06] border border-transparent hover:border-white/[0.07] transition-all"
                >
                    <Bell size={15} />
                    <span
                        className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-indigo-400"
                        style={{ boxShadow: '0 0 0 2px #0c0e16' }}
                    />
                </button>
            </div>
        </header>
    );
};
