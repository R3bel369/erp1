
import React, { useState } from 'react';

interface AuthProps {
  onLogin: (email: string, password: string) => void;
  error?: string | null;
}

type RoleType = 'staff' | 'admin';

export const Auth: React.FC<AuthProps> = ({ onLogin, error: externalError }) => {
  const [targetRole, setTargetRole] = useState<RoleType>('staff');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showForgot, setShowForgot] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(email, password);
  };

  const handleQuickFill = () => {
    if (targetRole === 'staff') {
      setEmail('staff@erp.com');
      setPassword('staff123');
    }
  };

  if (showForgot) {
    return (
      <div className="min-h-screen mesh-gradient flex items-center justify-center p-6 text-white overflow-hidden">
        <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-3xl"></div>
        <div className="relative w-full max-w-md glass-card rounded-[48px] p-12 shadow-[0_32px_128px_-16px_rgba(0,0,0,0.5)] text-center space-y-8 animate-in fade-in zoom-in duration-500 border border-white/10">
          <div className="w-24 h-24 bg-slate-900/50 rounded-3xl flex items-center justify-center mx-auto shadow-inner">
            <span className="text-5xl">🔐</span>
          </div>
          <div className="space-y-3">
            <h2 className="text-4xl font-black tracking-tight text-slate-900 leading-tight">Security Access Protocol</h2>
            <p className="text-slate-500 font-bold px-4">Contact your departmental supervisor or the IT Security Liaison to initiate a credential reset sequence.</p>
          </div>
          <button 
            onClick={() => setShowForgot(false)}
            className="w-full bg-slate-900 text-white font-black py-5 rounded-2xl hover:bg-slate-800 transition-all shadow-2xl active:scale-[0.98] tracking-widest uppercase text-xs"
          >
            Return to Gateway
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen mesh-gradient flex items-center justify-center p-6 selection:bg-emerald-500/20">
      <div className="relative w-full max-w-[1100px] flex flex-col md:flex-row glass-card rounded-[56px] overflow-hidden shadow-[0_64px_128px_-32px_rgba(0,0,0,0.6)] border border-white/30">
        
        {/* Left Wing: Immersive Branding */}
        <div className="hidden md:flex md:w-5/12 bg-slate-900 p-16 flex-col justify-between text-white relative overflow-hidden">
          {/* Animated Background Elements */}
          <div className="absolute top-0 left-0 w-full h-full opacity-30">
            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/20 blur-[120px] rounded-full -mr-32 -mt-32 animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-600/20 blur-[100px] rounded-full -ml-20 -mb-20"></div>
          </div>

          <div className="relative z-10 space-y-12">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 bg-emerald-500 rounded-2xl flex items-center justify-center font-black text-3xl shadow-[0_0_32px_rgba(16,185,129,0.4)]">N</div>
              <div>
                <h1 className="text-2xl font-black tracking-tighter">NEXUS</h1>
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-emerald-500/80">Enterprise</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <h2 className="text-5xl font-black leading-[1.05] tracking-tight">The Future of Resource Planning.</h2>
              <p className="text-slate-400 text-lg font-medium leading-relaxed max-w-sm">Seamlessly integrate AI, IoT, and real-time logistics into your core business flow.</p>
            </div>
          </div>

          <div className="relative z-10 pt-12 border-t border-white/5 space-y-8">
            <div className="flex items-center space-x-6">
              <div className="flex -space-x-3">
                {[1,2,3].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-400">
                    {i === 1 ? 'JD' : i === 2 ? 'SK' : 'AL'}
                  </div>
                ))}
              </div>
              <p className="text-xs font-bold text-slate-500 tracking-tight">Trusted by 14k+ Global Operations Managers</p>
            </div>
            <div className="flex items-center space-x-3 text-emerald-400/90 font-black text-[10px] tracking-[0.3em] uppercase">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-ping"></span>
              <span>Encrypted Terminal Active</span>
            </div>
          </div>
        </div>

        {/* Right Wing: Identity Gateway Form */}
        <div className="flex-1 p-12 md:p-20 bg-white flex flex-col justify-center relative">
          <div className="max-w-md mx-auto w-full">
            <div className="mb-10 text-center md:text-left">
              <h3 className="text-4xl font-black text-slate-900 tracking-tight mb-2">Initialize Session</h3>
              <p className="text-slate-500 font-bold text-lg">Select your terminal environment to continue</p>
            </div>

            {/* Role Switcher - Sliding Segmented Control */}
            <div className="relative bg-slate-100 p-1.5 rounded-3xl flex mb-10 border border-slate-200 shadow-inner overflow-hidden">
              <div 
                className={`absolute top-1.5 bottom-1.5 left-1.5 w-[calc(50%-6px)] bg-white rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition-all duration-500 cubic-bezier(0.4, 0, 0.2, 1) ${targetRole === 'admin' ? 'translate-x-full' : 'translate-x-0'}`}
              ></div>
              
              <button 
                onClick={() => setTargetRole('staff')}
                className={`relative z-10 flex-1 py-4 text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-500 ${targetRole === 'staff' ? 'text-emerald-600' : 'text-slate-400 hover:text-slate-600'}`}
              >
                Operational Portal
              </button>
              <button 
                onClick={() => setTargetRole('admin')}
                className={`relative z-10 flex-1 py-4 text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-500 ${targetRole === 'admin' ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
              >
                Admin Terminal
              </button>
            </div>

            {/* Credential Guide Card - CONDITIONAL: ONLY FOR STAFF */}
            {targetRole === 'staff' && (
              <div className="mb-10 p-6 rounded-[32px] border bg-emerald-50/40 border-emerald-100/50 animate-in fade-in slide-in-from-top-4 duration-700">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-emerald-600 mb-0.5">Staff Onboarding Guide</p>
                    <p className="text-xs text-slate-500 font-medium italic">Demo credentials for evaluation:</p>
                  </div>
                  <button 
                    onClick={handleQuickFill}
                    className="bg-white border border-emerald-100 text-emerald-600 text-[9px] font-black uppercase px-3 py-1.5 rounded-xl hover:bg-emerald-500 hover:text-white transition-all shadow-sm"
                  >
                    Quick Sync
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/70 p-4 rounded-2xl border border-white">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Login</p>
                    <code className="text-xs font-black text-slate-700">staff@erp.com</code>
                  </div>
                  <div className="bg-white/70 p-4 rounded-2xl border border-white">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Passkey</p>
                    <code className="text-xs font-black text-slate-700">staff123</code>
                  </div>
                </div>
              </div>
            )}

            {externalError && (
              <div className="mb-8 p-5 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-sm font-bold flex items-center animate-bounce shadow-sm">
                <span className="mr-3 text-xl">⚠️</span>
                {externalError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] ml-2">Secure Email Address</label>
                <div className="relative group">
                  <input 
                    required
                    type="email" 
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className={`w-full pl-14 pr-6 py-5 bg-slate-50 rounded-[28px] border border-slate-100 focus:ring-8 focus:bg-white outline-none transition-all font-black text-slate-900 placeholder:text-slate-300 placeholder:font-bold ${targetRole === 'staff' ? 'focus:ring-emerald-500/10 focus:border-emerald-500' : 'focus:ring-indigo-500/10 focus:border-indigo-500'}`}
                    placeholder="name@nexus.global"
                  />
                  <span className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl grayscale group-focus-within:grayscale-0 transition-all duration-300">📧</span>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] ml-2">Departmental Passkey</label>
                <div className="relative group">
                  <input 
                    required
                    type="password" 
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className={`w-full pl-14 pr-6 py-5 bg-slate-50 rounded-[28px] border border-slate-100 focus:ring-8 focus:bg-white outline-none transition-all font-black text-slate-900 placeholder:text-slate-300 placeholder:font-bold ${targetRole === 'staff' ? 'focus:ring-emerald-500/10 focus:border-emerald-500' : 'focus:ring-indigo-500/10 focus:border-indigo-500'}`}
                    placeholder="••••••••••••"
                  />
                  <span className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl grayscale group-focus-within:grayscale-0 transition-all duration-300">🔑</span>
                </div>
              </div>

              <div className="flex items-center justify-between px-2">
                <label className="flex items-center space-x-3 cursor-pointer group">
                  <div className="relative">
                    <input type="checkbox" className="peer hidden" />
                    <div className={`w-6 h-6 border-2 border-slate-200 rounded-lg transition-all ${targetRole === 'staff' ? 'peer-checked:bg-emerald-500 peer-checked:border-emerald-500' : 'peer-checked:bg-indigo-500 peer-checked:border-indigo-500'}`}></div>
                    <span className="absolute inset-0 flex items-center justify-center text-white scale-0 peer-checked:scale-100 transition-transform font-black">✓</span>
                  </div>
                  <span className="text-sm text-slate-500 font-black group-hover:text-slate-800 transition-colors">Remember Station</span>
                </label>
                <button 
                  type="button"
                  onClick={() => setShowForgot(true)}
                  className={`text-sm font-black underline underline-offset-8 transition-all ${targetRole === 'staff' ? 'text-emerald-600 hover:text-emerald-700 decoration-emerald-200 hover:decoration-emerald-500' : 'text-indigo-600 hover:text-indigo-700 decoration-indigo-200 hover:decoration-indigo-500'}`}
                >
                  Forgot Key?
                </button>
              </div>

              <button 
                type="submit"
                className={`w-full text-white font-black py-6 rounded-[32px] transition-all shadow-[0_24px_48px_-12px_rgba(0,0,0,0.1)] active:scale-[0.97] flex items-center justify-center space-x-4 group relative overflow-hidden ${targetRole === 'staff' ? 'bg-slate-900 hover:bg-emerald-600' : 'bg-slate-900 hover:bg-indigo-600'}`}
              >
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full duration-1000`}></div>
                <span className="text-sm tracking-[0.2em] relative z-10">AUTHORIZE {targetRole.toUpperCase()} ACCESS</span>
                <span className="group-hover:translate-x-2 transition-transform relative z-10 text-xl">→</span>
              </button>
            </form>

            <div className="mt-16 pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-[9px] text-slate-400 font-black uppercase tracking-[0.4em]">
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-slate-200 rounded-full"></span>
                <span>System Architecture v2.5.0-Release</span>
              </div>
              <span className="hover:text-slate-900 transition-colors cursor-help">Policy & Data Privacy Registry</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
