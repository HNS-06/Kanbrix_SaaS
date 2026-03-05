import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { CheckCircle2, Clock, AlertTriangle, ListChecks, TrendingUp, TrendingDown, Plus, RefreshCw } from 'lucide-react';
import { getDashboard } from '../services/api';
import { useAuth } from '../context/AuthContext';

interface DashboardData {
    stats: { total: number; done: number; inProgress: number; overdue: number; };
    velocity: { day: string; done: number; todo: number; }[];
    statusBreakdown: { name: string; value: number; color: string; }[];
    activity: { user: string; action: string; issue: string; ago: string; dot: string; }[];
}

const StatCard = ({ icon: Icon, label, value, trend, up, delay, iconBg, iconColor, loading }: any) => (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.4, ease: [0.23, 1, 0.32, 1] }} className="glass-card p-5">
        <div className="flex items-start justify-between mb-4">
            <div className="stat-card-icon" style={{ background: iconBg }}>
                <Icon size={18} style={{ color: iconColor }} />
            </div>
            <span className="flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full"
                style={{ color: up ? '#22c55e' : '#ef4444', background: up ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)' }}>
                {up ? <TrendingUp size={11} /> : <TrendingDown size={11} />} {trend}
            </span>
        </div>
        {loading ? (
            <div className="h-9 w-16 rounded-md animate-pulse mb-1" style={{ background: 'rgba(255,255,255,0.07)' }} />
        ) : (
            <div className="text-3xl font-bold text-slate-100 tracking-tight mb-1">{value}</div>
        )}
        <div className="text-[13px] text-slate-400 font-medium">{label}</div>
    </motion.div>
);

export const Dashboard = () => {
    const { user } = useAuth();
    const [data, setData] = useState<DashboardData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const load = async () => {
        setLoading(true); setError('');
        try {
            const res = await getDashboard();
            setData(res.data);
        } catch {
            setError('Could not load dashboard data. Is the backend running on port 5000?');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { load(); }, []);

    const stats = data?.stats;

    return (
        <div className="max-w-6xl mx-auto space-y-6">
            <div className="flex items-center justify-between mb-2">
                <div>
                    <h1 className="text-xl font-bold text-slate-100 tracking-tight">Dashboard</h1>
                    <p className="text-[13px] text-slate-400 mt-0.5">
                        Welcome back, <span className="text-indigo-400 font-semibold">{user?.name ?? '…'}</span>
                        {' · '}Active Sprint: <span className="text-indigo-400 font-medium">Sprint 4</span>
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <button onClick={load} disabled={loading}
                        className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-100 transition-colors"
                        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                        <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
                    </button>
                    <button className="btn-primary"><Plus size={14} />New Project</button>
                </div>
            </div>

            {error && (
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl text-[13px]"
                    style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', color: '#f87171' }}>
                    <AlertTriangle size={14} />
                    {error}
                </div>
            )}

            {/* Stat cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard icon={ListChecks} label="Total Issues" value={stats?.total ?? '—'} trend="+12.5%" up={true} delay={0.05} iconBg="rgba(99,102,241,0.15)" iconColor="#818cf8" loading={loading} />
                <StatCard icon={CheckCircle2} label="Completed" value={stats?.done ?? '—'} trend="+8.2%" up={true} delay={0.10} iconBg="rgba(34,197,94,0.15)" iconColor="#4ade80" loading={loading} />
                <StatCard icon={Clock} label="In Progress" value={stats?.inProgress ?? '—'} trend="-2.4%" up={false} delay={0.15} iconBg="rgba(234,179,8,0.15)" iconColor="#facc15" loading={loading} />
                <StatCard icon={AlertTriangle} label="Overdue" value={stats?.overdue ?? '—'} trend="-4.1%" up={true} delay={0.20} iconBg="rgba(239,68,68,0.12)" iconColor="#f87171" loading={loading} />
            </div>

            <div className="grid lg:grid-cols-3 gap-4">
                {/* Area chart */}
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-6 lg:col-span-2">
                    <div className="flex items-center justify-between mb-5">
                        <div>
                            <h2 className="text-[14px] font-semibold text-slate-200">Issue Velocity</h2>
                            <p className="text-[12px] text-slate-500 mt-0.5">Issues completed vs. opened this week</p>
                        </div>
                        <select className="text-[12px] rounded-md px-2.5 py-1.5 text-slate-300 outline-none"
                            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.07)' }}>
                            <option>This Week</option><option>Last Week</option><option>This Month</option>
                        </select>
                    </div>
                    <div className="h-56">
                        {loading ? <div className="h-full rounded-xl animate-pulse" style={{ background: 'rgba(255,255,255,0.04)' }} /> : (
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={data?.velocity} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="gDone" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} /><stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="gTodo" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.25} /><stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                                    <XAxis dataKey="day" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} dy={8} />
                                    <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                                    <Tooltip contentStyle={{ background: 'rgba(12,14,22,0.95)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, fontSize: 12 }} itemStyle={{ color: '#e2e8f0' }} labelStyle={{ color: '#94a3b8', fontSize: 11 }} />
                                    <Area type="monotone" dataKey="done" name="Completed" stroke="#6366f1" strokeWidth={2.5} fill="url(#gDone)" dot={false} activeDot={{ r: 4, strokeWidth: 0, fill: '#818cf8' }} />
                                    <Area type="monotone" dataKey="todo" name="Opened" stroke="#8b5cf6" strokeWidth={2} fill="url(#gTodo)" dot={false} activeDot={{ r: 4, strokeWidth: 0, fill: '#a78bfa' }} />
                                </AreaChart>
                            </ResponsiveContainer>
                        )}
                    </div>
                </motion.div>

                {/* Pie chart */}
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="glass-card p-6">
                    <h2 className="text-[14px] font-semibold text-slate-200 mb-1">Status Breakdown</h2>
                    <p className="text-[12px] text-slate-500 mb-4">By current status</p>
                    {loading ? <div className="h-40 rounded-xl animate-pulse" style={{ background: 'rgba(255,255,255,0.04)' }} /> : (
                        <div className="h-40">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie data={data?.statusBreakdown} innerRadius={48} outerRadius={68} paddingAngle={3} dataKey="value" strokeWidth={0}>
                                        {data?.statusBreakdown.map((e) => <Cell key={e.name} fill={e.color} />)}
                                    </Pie>
                                    <Tooltip contentStyle={{ background: 'rgba(12,14,22,0.95)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, fontSize: 12 }} itemStyle={{ color: '#e2e8f0' }} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    )}
                    <div className="mt-3 space-y-2">
                        {(data?.statusBreakdown ?? []).map((s) => (
                            <div key={s.name} className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: s.color }} />
                                    <span className="text-[12px] text-slate-400">{s.name}</span>
                                </div>
                                <span className="text-[12px] font-semibold text-slate-300">{s.value}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Activity feed */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-6">
                <h2 className="text-[14px] font-semibold text-slate-200 mb-5">Recent Activity</h2>
                {loading ? (
                    <div className="space-y-4">
                        {[1, 2, 3].map(i => <div key={i} className="h-10 rounded-lg animate-pulse" style={{ background: 'rgba(255,255,255,0.04)' }} />)}
                    </div>
                ) : (
                    <div className="space-y-4">
                        {(data?.activity ?? []).map((item, i) => (
                            <div key={i} className="flex items-start gap-4">
                                <div className="mt-1 flex flex-col items-center">
                                    <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: item.dot, boxShadow: `0 0 0 3px rgba(12,14,22,1), 0 0 0 5px ${item.dot}30` }} />
                                    {i !== (data?.activity.length ?? 0) - 1 && <div className="w-px mt-1" style={{ background: 'rgba(255,255,255,0.05)', height: 24 }} />}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-[13px] text-slate-300 leading-snug">
                                        <span className="font-semibold text-slate-100">{item.user}</span> {item.action} <span className="text-indigo-400 font-medium">{item.issue}</span>
                                    </p>
                                    <p className="text-[11px] text-slate-500 mt-0.5">{item.ago}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </motion.div>
        </div>
    );
};
