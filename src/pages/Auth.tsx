import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

type AuthMode = 'login' | 'signup';

const panelVariants = {
    initial: { opacity: 0, y: 16, filter: 'blur(4px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.35, ease: 'easeOut' as any } },
    exit: { opacity: 0, y: -12, filter: 'blur(4px)', transition: { duration: 0.25 } },
};

export const Auth = () => {
    const { login, signup } = useAuth();
    const [mode, setMode] = useState<AuthMode>('login');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPw, setShowPw] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const switchMode = (m: AuthMode) => { setMode(m); setError(''); };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            if (mode === 'login') {
                await login(email, password);
            } else {
                await signup(name, email, password);
            }
        } catch (err: any) {
            setError(err?.response?.data?.message || 'Something went wrong. Try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4" style={{ background: '#0c0e16' }}>
            {/* Blobs */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full opacity-25"
                    style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.4) 0%, transparent 70%)', animation: 'blob 20s infinite alternate ease-in-out' }} />
                <div className="absolute top-1/3 -right-32 w-[400px] h-[400px] rounded-full opacity-20"
                    style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.4) 0%, transparent 70%)', animation: 'blob 15s 2s infinite alternate-reverse ease-in-out' }} />
            </div>

            <div className="w-full max-w-[400px] relative z-10">
                {/* Logo */}
                <div className="flex items-center justify-center gap-3 mb-8">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                        style={{ background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)', boxShadow: '0 0 30px rgba(99,102,241,0.4)' }}>
                        <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5">
                            <rect x="3" y="3" width="6" height="6" rx="1.5" fill="white" fillOpacity="0.9" />
                            <rect x="11" y="3" width="6" height="6" rx="1.5" fill="white" fillOpacity="0.5" />
                            <rect x="3" y="11" width="6" height="6" rx="1.5" fill="white" fillOpacity="0.5" />
                            <rect x="11" y="11" width="6" height="6" rx="1.5" fill="white" fillOpacity="0.9" />
                        </svg>
                    </div>
                    <span className="text-xl font-bold text-white tracking-tight">Kanbrix</span>
                </div>

                {/* Card */}
                <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20, backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)', padding: '28px 28px 24px' }}>
                    {/* Mode tabs */}
                    <div className="flex mb-6" style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 10, padding: 3 }}>
                        {(['login', 'signup'] as const).map((m) => (
                            <button key={m} onClick={() => switchMode(m)}
                                className="flex-1 py-1.5 rounded-lg text-[13px] font-semibold transition-all"
                                style={{ background: mode === m ? 'rgba(99,102,241,0.22)' : 'transparent', color: mode === m ? '#a5b4fc' : '#64748b', border: mode === m ? '1px solid rgba(99,102,241,0.22)' : '1px solid transparent' }}>
                                {m === 'login' ? 'Sign In' : 'Sign Up'}
                            </button>
                        ))}
                    </div>

                    <AnimatePresence mode="wait" initial={false}>
                        <motion.form key={mode} variants={panelVariants} initial="initial" animate="animate" exit="exit" onSubmit={handleSubmit} className="space-y-4">
                            {mode === 'signup' && (
                                <label className="block">
                                    <span className="block text-[12px] font-medium text-slate-400 mb-1.5">Full Name</span>
                                    <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="John Doe" required
                                        className="w-full px-3.5 py-2.5 text-[13px] rounded-lg text-slate-100 outline-none transition-all"
                                        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.09)', fontFamily: 'Inter, sans-serif' }}
                                        onFocus={e => { e.target.style.borderColor = 'rgba(99,102,241,0.6)'; e.target.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.12)'; }}
                                        onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.09)'; e.target.style.boxShadow = 'none'; }}
                                    />
                                </label>
                            )}
                            <label className="block">
                                <span className="block text-[12px] font-medium text-slate-400 mb-1.5">Email Address</span>
                                <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required
                                    className="w-full px-3.5 py-2.5 text-[13px] rounded-lg text-slate-100 outline-none transition-all"
                                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.09)', fontFamily: 'Inter, sans-serif' }}
                                    onFocus={e => { e.target.style.borderColor = 'rgba(99,102,241,0.6)'; e.target.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.12)'; }}
                                    onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.09)'; e.target.style.boxShadow = 'none'; }}
                                />
                            </label>
                            <label className="block">
                                <span className="block text-[12px] font-medium text-slate-400 mb-1.5">Password</span>
                                <div className="relative">
                                    <input type={showPw ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required
                                        className="w-full px-3.5 py-2.5 pr-10 text-[13px] rounded-lg text-slate-100 outline-none transition-all"
                                        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.09)', fontFamily: 'Inter, sans-serif' }}
                                        onFocus={e => { e.target.style.borderColor = 'rgba(99,102,241,0.6)'; e.target.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.12)'; }}
                                        onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.09)'; e.target.style.boxShadow = 'none'; }}
                                    />
                                    <button type="button" onClick={() => setShowPw(!showPw)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors">
                                        {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                                    </button>
                                </div>
                            </label>

                            {error && (
                                <div className="flex items-center gap-2 px-3 py-2 rounded-lg text-[12px] font-medium" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#f87171' }}>
                                    <AlertCircle size={13} />
                                    {error}
                                </div>
                            )}

                            <button type="submit" disabled={loading}
                                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-[14px] font-semibold text-white transition-all mt-2"
                                style={{ background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)', boxShadow: '0 0 20px rgba(99,102,241,0.3)', opacity: loading ? 0.8 : 1 }}>
                                {loading ? <Loader2 size={16} className="animate-spin" /> : <>
                                    {mode === 'login' ? 'Sign In' : 'Create Account'}
                                    <ArrowRight size={16} />
                                </>}
                            </button>
                        </motion.form>
                    </AnimatePresence>

                    {mode === 'login' && (
                        <p className="text-center text-[11px] text-slate-500 mt-4">
                            Demo: <span className="text-indigo-400 font-medium">john@example.com</span> / <span className="text-indigo-400 font-medium">password123</span>
                        </p>
                    )}

                    <p className="text-center text-[12px] text-slate-500 mt-4">
                        {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
                        <button onClick={() => switchMode(mode === 'login' ? 'signup' : 'login')}
                            className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
                            {mode === 'login' ? 'Sign up' : 'Sign in'}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};
