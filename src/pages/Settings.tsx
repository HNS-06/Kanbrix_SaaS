import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Shield, Bell, Key, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Settings = () => {
    const { user, logout } = useAuth();
    const [activeTab, setActiveTab] = useState('profile');

    const initials = user?.name.split(' ').map(n => n[0]).join('').toUpperCase() || '?';

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div>
                <h1 className="text-xl font-bold text-slate-100 tracking-tight">Settings & Profile</h1>
                <p className="text-[13px] text-slate-400 mt-0.5">Manage your account preferences</p>
            </div>

            <div className="flex flex-col md:flex-row gap-6 items-start">
                {/* Sidebar tabs */}
                <div className="w-full md:w-64 flex flex-col gap-1">
                    <button onClick={() => setActiveTab('profile')} className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-[13px] font-medium transition-colors ${activeTab === 'profile' ? 'bg-indigo-500/10 text-indigo-400' : 'text-slate-400 hover:bg-white/[0.04]'}`}>
                        <User size={16} /> My Profile
                    </button>
                    <button onClick={() => setActiveTab('notifications')} className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-[13px] font-medium transition-colors ${activeTab === 'notifications' ? 'bg-indigo-500/10 text-indigo-400' : 'text-slate-400 hover:bg-white/[0.04]'}`}>
                        <Bell size={16} /> Notifications
                    </button>
                    <button onClick={() => setActiveTab('security')} className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-[13px] font-medium transition-colors ${activeTab === 'security' ? 'bg-indigo-500/10 text-indigo-400' : 'text-slate-400 hover:bg-white/[0.04]'}`}>
                        <Key size={16} /> Security
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 w-full">
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6">

                        {activeTab === 'profile' && (
                            <div className="space-y-6">
                                <div>
                                    <h2 className="text-[15px] font-semibold text-slate-100">Profile Information</h2>
                                    <p className="text-[12px] text-slate-500 mt-0.5">Update your account's profile information and email address.</p>
                                </div>

                                <div className="flex items-center gap-5 pb-6 border-b border-white/[0.05]">
                                    <div className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold text-white shadow-lg"
                                        style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
                                        {initials}
                                    </div>
                                    <div className="space-y-2 flex-1">
                                        <button className="px-3 py-1.5 rounded-lg text-[12px] font-medium bg-white/[0.05] text-slate-200 hover:bg-white/[0.1] transition-colors border border-white/[0.05]">
                                            Change Photo
                                        </button>
                                        <button className="px-3 py-1.5 rounded-lg text-[12px] font-medium text-slate-400 hover:text-slate-200 transition-colors ml-2">
                                            Remove
                                        </button>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <label className="block">
                                        <span className="block text-[12px] font-medium text-slate-400 mb-1.5">Full Name</span>
                                        <div className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg border border-white/[0.09] bg-white/[0.02]">
                                            <User size={15} className="text-slate-500" />
                                            <input type="text" defaultValue={user?.name} className="bg-transparent border-none outline-none text-[13px] text-slate-200 w-full" />
                                        </div>
                                    </label>

                                    <label className="block">
                                        <span className="block text-[12px] font-medium text-slate-400 mb-1.5">Role</span>
                                        <div className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg border border-white/[0.04] bg-white/[0.01]">
                                            <Shield size={15} className="text-indigo-400" />
                                            <input type="text" readOnly value={user?.role} className="bg-transparent border-none outline-none text-[13px] text-slate-400 w-full cursor-not-allowed" />
                                        </div>
                                    </label>

                                    <label className="block md:col-span-2">
                                        <span className="block text-[12px] font-medium text-slate-400 mb-1.5">Email Address</span>
                                        <div className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg border border-white/[0.09] bg-white/[0.02]">
                                            <Mail size={15} className="text-slate-500" />
                                            <input type="email" defaultValue={user?.email} className="bg-transparent border-none outline-none text-[13px] text-slate-200 w-full" />
                                        </div>
                                    </label>
                                </div>

                                <div className="flex justify-end pt-4">
                                    <button className="btn-primary">Save Changes</button>
                                </div>
                            </div>
                        )}

                        {activeTab === 'notifications' && (
                            <div className="space-y-6">
                                <div>
                                    <h2 className="text-[15px] font-semibold text-slate-100">Notification Preferences</h2>
                                    <p className="text-[12px] text-slate-500 mt-0.5">Choose what updates you want to receive.</p>
                                </div>
                                <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm">
                                    Placeholder for notification settings...
                                </div>
                            </div>
                        )}

                        {activeTab === 'security' && (
                            <div className="space-y-6">
                                <div>
                                    <h2 className="text-[15px] font-semibold text-slate-100">Security</h2>
                                    <p className="text-[12px] text-slate-500 mt-0.5">Manage your password and security settings.</p>
                                </div>
                                <button onClick={logout} className="flex items-center gap-2 px-4 py-2 rounded-lg text-[13px] font-medium text-red-400 bg-red-400/10 hover:bg-red-400/20 transition-colors">
                                    <LogOut size={14} /> Log Out of All Devices
                                </button>
                            </div>
                        )}

                    </motion.div>
                </div>
            </div>
        </div>
    );
};
