import {
    LayoutGrid, CheckCircle2, FolderOpen, Timer, Users, BarChart2, Settings, LogOut,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const navItems = [
    { icon: LayoutGrid, label: 'Dashboard', path: '/' },
    { icon: CheckCircle2, label: 'My Issues', path: '/issues' },
    { icon: FolderOpen, label: 'Projects', path: '/projects' },
    { icon: Timer, label: 'Sprints', path: '/sprints' },
    { icon: Users, label: 'Team', path: '/team' },
    { icon: BarChart2, label: 'Analytics', path: '/analytics' },
];

const initials = (name: string) => name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase();

interface SidebarProps {
    isOpen: boolean;
    setIsOpen: (o: boolean) => void;
}

export const Sidebar = ({ isOpen, setIsOpen }: SidebarProps) => {
    const { pathname } = useLocation();
    const { user, logout } = useAuth();

    return (
        <>
            {/* Mobile backdrop */}
            <div
                className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
                onClick={() => setIsOpen(false)}
            />

            <aside
                className={`glass-sidebar fixed top-0 left-0 h-screen w-[240px] flex flex-col z-50 select-none shadow-2xl lg:shadow-none transition-transform duration-300 ease-in-out lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
            >
                {/* Logo */}
                <div className="h-[58px] flex items-center gap-2.5 px-5 border-b border-white/[0.06] flex-shrink-0">
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)' }}>
                        <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4" xmlns="http://www.w3.org/2000/svg">
                            <rect x="3" y="3" width="6" height="6" rx="1.5" fill="white" fillOpacity="0.9" />
                            <rect x="11" y="3" width="6" height="6" rx="1.5" fill="white" fillOpacity="0.5" />
                            <rect x="3" y="11" width="6" height="6" rx="1.5" fill="white" fillOpacity="0.5" />
                            <rect x="11" y="11" width="6" height="6" rx="1.5" fill="white" fillOpacity="0.9" />
                        </svg>
                    </div>
                    <span className="font-semibold text-sm text-white tracking-wide">Kanbrix</span>
                    <kbd className="ml-auto hidden sm:block text-[10px] font-mono px-1.5 py-0.5 rounded"
                        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', color: '#64748b' }}>⌘K</kbd>
                </div>

                {/* Nav */}
                <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
                    <p className="px-2 pb-2 text-[10px] font-bold tracking-[0.1em] text-slate-600 uppercase">Workspace</p>
                    {navItems.map((item) => {
                        const isActive = pathname === item.path;
                        return (
                            <Link key={item.path} to={item.path} onClick={() => setIsOpen(false)} className={`nav-link ${isActive ? 'active' : ''}`}>
                                {isActive && <span className="absolute left-0 top-1/4 bottom-1/4 w-0.5 rounded-r-full" style={{ background: '#818cf8' }} />}
                                <item.icon size={15} style={{ color: isActive ? '#818cf8' : '#475569' }} />
                                <span>{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>

                {/* Bottom */}
                <div className="px-3 py-3 border-t border-white/[0.06] space-y-1 flex-shrink-0">
                    <Link to="/settings" onClick={() => setIsOpen(false)} className="nav-link">
                        <Settings size={15} style={{ color: '#475569' }} />
                        <span>Settings</span>
                    </Link>
                    <button onClick={logout} className="nav-link w-full text-left">
                        <LogOut size={15} style={{ color: '#475569' }} />
                        <span>Log out</span>
                    </button>
                    <div className="flex items-center gap-3 px-2 py-2.5 rounded-lg cursor-pointer transition-colors mt-1"
                        style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: 12, marginTop: 8 }}>
                        <div className="relative">
                            <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                                style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
                                {user ? initials(user.name) : '?'}
                            </div>
                            <div className="absolute bottom-0 right-0 w-2 h-2 rounded-full" style={{ background: '#4ade80', border: '2px solid #0a0c14' }} />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-[13px] font-medium text-slate-200 truncate">{user?.name ?? 'User'}</p>
                            <p className="text-[11px] text-slate-500 truncate">{user?.role ?? '—'}</p>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
};
