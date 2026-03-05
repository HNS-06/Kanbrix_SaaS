import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { getDashboard, getTaskStats } from '../services/api';

export const Analytics = () => {
    const [data, setData] = useState<any>(null);
    const [stats, setStats] = useState<any>(null);

    useEffect(() => {
        getDashboard().then(r => setData(r.data));
        getTaskStats().then(r => setStats(r.data));
    }, []);

    return (
        <div className="max-w-6xl mx-auto space-y-6">
            <div>
                <h1 className="text-xl font-bold text-slate-100 tracking-tight">Analytics</h1>
                <p className="text-[13px] text-slate-400 mt-0.5">Detailed workspace performance and velocity</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-4">
                {/* Weekly Completion Bar Chart */}
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6">
                    <h2 className="text-[14px] font-semibold text-slate-200 mb-5">Issues Completed</h2>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data?.velocity ?? []} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                                <XAxis dataKey="day" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} dy={10} />
                                <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                                <RechartsTooltip cursor={{ fill: 'rgba(255,255,255,0.02)' }} contentStyle={{ background: 'rgba(12,14,22,0.95)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8 }} />
                                <Bar dataKey="done" name="Completed" fill="#818cf8" radius={[4, 4, 0, 0]} maxBarSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Lead Time Trend Line Chart */}
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6">
                    <h2 className="text-[14px] font-semibold text-slate-200 mb-5">Average Lead Time (Days)</h2>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={data?.velocity ?? []} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                                <XAxis dataKey="day" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} dy={10} />
                                <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                                <RechartsTooltip contentStyle={{ background: 'rgba(12,14,22,0.95)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8 }} />
                                <Line type="monotone" dataKey="todo" name="Lead Time" stroke="#ec4899" strokeWidth={3} dot={{ r: 4, fill: '#18181b', strokeWidth: 2 }} activeDot={{ r: 6 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>
            </div>

            {/* Raw stats grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: 'Backlog Size', value: stats?.backlog ?? 0 },
                    { label: 'In Code Review', value: stats?.review ?? 0 },
                    { label: 'Total Planned', value: stats?.todo ?? 0 },
                    { label: 'Total Done', value: stats?.done ?? 0 },
                ].map((s, i) => (
                    <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 + i * 0.05 }} className="glass-card p-4 flex flex-col items-center justify-center text-center">
                        <span className="text-2xl font-bold text-slate-100">{s.value}</span>
                        <span className="text-[12px] text-slate-500 font-medium">{s.label}</span>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};
