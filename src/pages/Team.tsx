import { motion } from 'framer-motion';
import { Mail, Shield, User } from 'lucide-react';

const team = [
    { name: 'John Doe', email: 'john@example.com', role: 'PRODUCT MANAGER', active: true, color: '#6366f1' },
    { name: 'Sarah K.', email: 'sarah@example.com', role: 'LEAD ENGINEER', active: true, color: '#8b5cf6' },
    { name: 'Alex M.', email: 'alex@example.com', role: 'UI/UX DESIGNER', active: true, color: '#ec4899' },
    { name: 'Mike Ross', email: 'mike@example.com', role: 'MEMBER', active: false, color: '#64748b' },
];

export const Team = () => {
    return (
        <div className="max-w-5xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold text-slate-100 tracking-tight">Team Directory</h1>
                    <p className="text-[13px] text-slate-400 mt-0.5">{team.length} members in your workspace</p>
                </div>
                <button className="btn-primary">Invite Member</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {team.map((member, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                        className="glass-card p-5 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="relative">
                                <div className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold text-white shadow-lg"
                                    style={{ background: member.color }}>
                                    {member.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2"
                                    style={{ background: member.active ? '#4ade80' : '#94a3b8', borderColor: '#0f111a' }} />
                            </div>
                            <div>
                                <h3 className="text-[15px] font-semibold text-slate-100">{member.name}</h3>
                                <div className="flex items-center gap-2 mt-1">
                                    <Mail size={12} className="text-slate-500" />
                                    <span className="text-[12px] text-slate-400">{member.email}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold uppercase tracking-wider bg-white/[0.04] text-slate-300">
                            {member.role === 'MEMBER' ? <User size={12} /> : <Shield size={12} className={member.role === 'PRODUCT MANAGER' ? 'text-indigo-400' : ''} />}
                            {member.role}
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};
