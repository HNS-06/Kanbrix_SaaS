import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { getTasks } from '../services/api';
import { useAuth } from '../context/AuthContext';

export const MyIssues = () => {
    const { user } = useAuth();
    const [tasks, setTasks] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getTasks().then(res => setTasks(res.data)).finally(() => setLoading(false));
    }, []);

    const initials = user?.name.split(' ').map(n => n[0]).join('') || '';
    const myTasks = tasks.filter(t => t.assignees.includes(initials));

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div>
                <h1 className="text-xl font-bold text-slate-100 tracking-tight">My Issues</h1>
                <p className="text-[13px] text-slate-400 mt-0.5">Assigned to {user?.name}</p>
            </div>

            {loading ? (
                <div className="space-y-3">
                    {[1, 2, 3].map(i => <div key={i} className="h-16 rounded-xl animate-pulse" style={{ background: 'rgba(255,255,255,0.04)' }} />)}
                </div>
            ) : myTasks.length === 0 ? (
                <div className="glass-card p-12 flex flex-col items-center justify-center text-center">
                    <CheckCircle2 size={40} className="text-emerald-500 mb-4 opacity-80" />
                    <h3 className="text-lg font-semibold text-slate-200">You're all caught up!</h3>
                    <p className="text-slate-400 text-sm mt-2 max-w-sm">No issues are currently assigned to you. Enjoy your empty inbox or grab a task from the board.</p>
                </div>
            ) : (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
                    {myTasks.map(task => (
                        <div key={task.id} className="glass-card p-4 flex items-center justify-between hover:bg-white/[0.02] transition-colors cursor-pointer border border-white/[0.05]">
                            <div className="flex items-center gap-4">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${task.status === 'DONE' ? 'bg-emerald-500/20 text-emerald-500' : 'bg-indigo-500/20 text-indigo-400'}`}>
                                    {task.status === 'DONE' ? <CheckCircle2 size={16} /> : <Clock size={16} />}
                                </div>
                                <div>
                                    <h4 className="text-[14px] font-semibold text-slate-100">{task.title}</h4>
                                    <div className="flex items-center gap-3 mt-1 text-[12px]">
                                        <span className="text-slate-500 font-mono">NEX-{task.number}</span>
                                        <span className="text-slate-400 font-medium px-2 py-0.5 rounded-full bg-white/[0.05]">{task.label}</span>
                                        {task.priority === 'HIGH' && (
                                            <span className="flex items-center gap-1 text-red-400 bg-red-400/10 px-2 py-0.5 rounded-full font-medium">
                                                <AlertCircle size={10} /> High Priority
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <div className="text-[12px] font-semibold text-slate-400 bg-white/[0.05] px-3 py-1 rounded-lg">
                                {task.status.replace('_', ' ')}
                            </div>
                        </div>
                    ))}
                </motion.div>
            )}
        </div>
    );
};
