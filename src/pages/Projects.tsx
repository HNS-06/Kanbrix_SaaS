import { motion } from 'framer-motion';
import { Plus, Users, CheckCircle2, MoreHorizontal, FolderOpen, Clock } from 'lucide-react';

const projects = [
    { id: 1, name: 'Kanbrix Platform', description: 'Core SaaS platform with billing, auth, and multi-tenancy.', status: 'ACTIVE', issues: 48, done: 35, members: 5, color: '#6366f1' },
    { id: 2, name: 'Mobile App', description: 'React Native companion app for iOS and Android.', status: 'ACTIVE', issues: 32, done: 18, members: 3, color: '#8b5cf6' },
    { id: 3, name: 'Marketing Site', description: 'Public-facing website and landing pages.', status: 'COMPLETED', issues: 22, done: 22, members: 2, color: '#22c55e' },
    { id: 4, name: 'Admin Dashboard', description: 'Internal analytics and management interface.', status: 'PLANNING', issues: 14, done: 0, members: 4, color: '#f59e0b' },
    { id: 5, name: 'API Gateway', description: 'Centralized API layer with rate limiting and caching.', status: 'ACTIVE', issues: 26, done: 14, members: 3, color: '#3b82f6' },
    { id: 6, name: 'Data Pipeline', description: 'ETL workflows for analytics and reporting.', status: 'ON_HOLD', issues: 18, done: 6, members: 2, color: '#ef4444' },
];

const statusColors: Record<string, { bg: string; text: string; label: string }> = {
    ACTIVE: { bg: 'rgba(34,197,94,0.12)', text: '#4ade80', label: 'Active' },
    PLANNING: { bg: 'rgba(245,158,11,0.12)', text: '#fbbf24', label: 'Planning' },
    COMPLETED: { bg: 'rgba(99,102,241,0.12)', text: '#818cf8', label: 'Completed' },
    ON_HOLD: { bg: 'rgba(239,68,68,0.12)', text: '#f87171', label: 'On Hold' },
};

const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.07 } },
};
const item = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' as any } },
};

export const Projects = () => {
    return (
        <div className="max-w-6xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold text-slate-100 tracking-tight">Projects</h1>
                    <p className="text-[13px] text-slate-400 mt-0.5">{projects.length} active workspaces</p>
                </div>
                <button className="btn-primary">
                    <Plus size={14} />
                    New Project
                </button>
            </div>

            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
            >
                {projects.map((p) => {
                    const pct = p.issues > 0 ? Math.round((p.done / p.issues) * 100) : 0;
                    const s = statusColors[p.status];
                    return (
                        <motion.div key={p.id} variants={item} className="glass-card p-5 cursor-pointer flex flex-col gap-4">
                            <div className="flex items-start justify-between">
                                <div className="flex items-center gap-3">
                                    <div
                                        className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                                        style={{ background: `${p.color}25` }}
                                    >
                                        <FolderOpen size={17} style={{ color: p.color }} />
                                    </div>
                                    <div>
                                        <h3 className="text-[14px] font-semibold text-slate-100 leading-tight">{p.name}</h3>
                                        <span
                                            className="inline-block mt-1 px-2 py-0.5 rounded-full text-[11px] font-semibold"
                                            style={{ background: s.bg, color: s.text }}
                                        >
                                            {s.label}
                                        </span>
                                    </div>
                                </div>
                                <button className="w-7 h-7 flex items-center justify-center rounded-md text-slate-500 hover:text-slate-200 hover:bg-white/[0.05] transition-colors">
                                    <MoreHorizontal size={15} />
                                </button>
                            </div>

                            <p className="text-[13px] text-slate-400 leading-relaxed line-clamp-2">{p.description}</p>

                            <div>
                                <div className="flex justify-between items-center mb-1.5">
                                    <span className="text-[11px] text-slate-500 font-medium">Progress</span>
                                    <span className="text-[11px] text-slate-400 font-semibold">{pct}%</span>
                                </div>
                                <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${pct}%` }}
                                        transition={{ delay: 0.3, duration: 0.6, ease: 'easeOut' }}
                                        className="h-full rounded-full"
                                        style={{ background: p.color }}
                                    />
                                </div>
                            </div>

                            <div className="flex items-center justify-between pt-1 border-t border-white/[0.05]">
                                <div className="flex items-center gap-3">
                                    <span className="flex items-center gap-1.5 text-[12px] text-slate-400">
                                        <CheckCircle2 size={12} className="text-slate-500" />
                                        {p.done}/{p.issues}
                                    </span>
                                    <span className="flex items-center gap-1.5 text-[12px] text-slate-400">
                                        <Clock size={12} className="text-slate-500" />
                                        {p.issues - p.done} left
                                    </span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <Users size={12} className="text-slate-500" />
                                    <span className="text-[12px] text-slate-400">{p.members}</span>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </motion.div>
        </div>
    );
};
