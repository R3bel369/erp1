
import React, { useState } from 'react';
import { AppView, UserRole, ERPData, UserSession } from '../types';
import { ProfileModal } from './ProfileModal';

interface LayoutProps {
  children: React.ReactNode;
  activeView: AppView;
  onViewChange: (view: AppView) => void;
  onLogout: () => void;
  businessName: string;
  userEmail: string;
  userRole: UserRole;
  user: UserSession;
  onProfileUpdate: (updatedUser: Partial<UserSession>) => void;
  data: ERPData;
}

export const Layout: React.FC<LayoutProps> = ({ 
  children, activeView, onViewChange, onLogout, businessName, userEmail, userRole, user, onProfileUpdate, data
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const lowStockItems = data.inventory.filter(i => i.quantity < 5);

  const menuItems = [
    { id: AppView.DASHBOARD, label: 'Dashboard', icon: '📊', roles: [UserRole.ADMIN, UserRole.STAFF] },
    { id: AppView.INVENTORY, label: 'Inventory', icon: '📦', roles: [UserRole.ADMIN, UserRole.STAFF] },
    { id: AppView.SALES, label: 'Sales & POS', icon: '💰', roles: [UserRole.ADMIN, UserRole.STAFF] },
    { id: AppView.AI_INSIGHTS, label: 'AI Insights', icon: '📈', roles: [UserRole.ADMIN, UserRole.STAFF] },
    { id: AppView.HR, label: 'HR & Payroll', icon: '👥', roles: [UserRole.ADMIN] },
    { id: AppView.FINANCIALS, label: 'Financials', icon: '💎', roles: [UserRole.ADMIN] },
    { id: AppView.AUDIT_LOG, label: 'Audit Log', icon: '📋', roles: [UserRole.ADMIN] },
  ].filter(item => item.roles.includes(userRole));

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <ProfileModal 
        isOpen={showProfile} 
        onClose={() => setShowProfile(false)} 
        user={user}
        onLogout={onLogout}
        onUpdate={onProfileUpdate}
      />

      {/* Sidebar */}
      <aside className={`sidebar-gradient text-slate-400 transition-all duration-500 ease-in-out ${isSidebarOpen ? 'w-72' : 'w-24'} flex flex-col relative z-20 shadow-[8px_0_32px_-12px_rgba(0,0,0,0.3)]`}>
        <div className="p-8 flex items-center space-x-4">
          <div className="w-10 h-10 bg-emerald-500 rounded-2xl flex items-center justify-center font-black text-white shadow-lg shadow-emerald-500/20 shrink-0">N</div>
          {isSidebarOpen && (
            <div className="animate-in fade-in slide-in-from-left duration-500">
              <h1 className="text-xl font-black text-white tracking-tight">Nexus ERP</h1>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Enterprise OS</p>
            </div>
          )}
        </div>
        
        <nav className="flex-1 mt-6 px-4 space-y-2 overflow-y-auto no-scrollbar">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full flex items-center p-4 rounded-2xl transition-all group relative ${
                activeView === item.id 
                  ? 'bg-emerald-500 text-white shadow-xl shadow-emerald-500/20' 
                  : 'hover:bg-white/5 hover:text-slate-100'
              }`}
            >
              <span className={`text-xl w-6 h-6 flex items-center justify-center shrink-0 transition-transform ${activeView === item.id ? 'scale-110' : 'group-hover:scale-110 grayscale group-hover:grayscale-0'}`}>
                {item.icon}
              </span>
              {isSidebarOpen && (
                <span className={`ml-4 font-bold text-sm tracking-tight animate-in fade-in duration-300`}>
                  {item.label}
                </span>
              )}
              {activeView === item.id && (
                <div className="absolute left-0 w-1.5 h-6 bg-white rounded-full -ml-0.75" />
              )}
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-white/5">
          <button 
            onClick={onLogout} 
            className="w-full flex items-center p-4 rounded-2xl hover:bg-red-500/10 transition-all group"
          >
            <span className="text-xl shrink-0 group-hover:rotate-12 transition-transform">🚪</span>
            {isSidebarOpen && <span className="ml-4 font-bold text-sm text-red-400/80 group-hover:text-red-400">Terminate Session</span>}
          </button>
        </div>
      </aside>

      {/* Main Container */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        {/* Header */}
        <header className="h-24 sticky top-0 z-10 bg-white/80 backdrop-blur-xl px-10 flex items-center justify-between border-b border-slate-100">
          <div className="flex items-center space-x-8">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)} 
              className="p-3 rounded-2xl bg-slate-50 text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-all active:scale-95"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h7" /></svg>
            </button>
            
            <div className="animate-in fade-in slide-in-from-top duration-700">
              <h2 className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.3em] mb-0.5">{activeView.replace('_', ' ')}</h2>
              <p className="text-xl font-black text-slate-900 tracking-tight">{businessName}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="hidden lg:flex items-center px-4 py-2 bg-slate-50 rounded-2xl border border-slate-100 group focus-within:ring-2 focus-within:ring-emerald-500/10 focus-within:border-emerald-500 transition-all">
              <span className="text-slate-300 mr-3">🔍</span>
              <input type="text" placeholder="Global Database Search..." className="bg-transparent text-sm font-bold text-slate-900 outline-none w-48 xl:w-64 placeholder:text-slate-300" />
            </div>

            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center hover:bg-slate-50 transition-all relative group"
              >
                <span className="text-xl group-hover:scale-110 transition-transform">🔔</span>
                {lowStockItems.length > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-6 h-6 bg-red-500 border-4 border-white text-white text-[10px] font-black rounded-full flex items-center justify-center animate-pulse">
                    {lowStockItems.length}
                  </span>
                )}
              </button>
              
              {showNotifications && (
                <div className="absolute right-0 mt-4 w-96 bg-white border border-slate-100 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] rounded-[32px] z-50 overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300">
                  <div className="p-6 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
                    <span className="font-black text-slate-900 uppercase tracking-widest text-xs">Alert Registry</span>
                    <button onClick={() => setShowNotifications(false)} className="text-slate-400 hover:text-slate-900 text-sm">✕</button>
                  </div>
                  <div className="max-h-[400px] overflow-y-auto p-4 space-y-3">
                    {lowStockItems.length > 0 ? lowStockItems.map(i => (
                      <div key={i.id} className="p-5 bg-red-50/50 rounded-2xl border border-red-100/50 hover:bg-red-50 transition-colors">
                        <div className="flex justify-between items-start mb-2">
                          <p className="text-sm font-black text-red-700">{i.name}</p>
                          <span className="bg-red-100 text-red-600 text-[8px] font-black px-2 py-0.5 rounded-full uppercase">Critical</span>
                        </div>
                        <p className="text-xs text-red-600/70 font-bold leading-relaxed">Inventory depletion detected. Current stock: {i.quantity} units. Replenishment required immediately.</p>
                      </div>
                    )) : (
                      <div className="py-20 text-center flex flex-col items-center">
                        <span className="text-4xl mb-4 grayscale opacity-30">🛡️</span>
                        <p className="text-slate-400 text-sm font-bold">No system threats detected.</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <button 
              onClick={() => setShowProfile(true)}
              className="flex items-center space-x-4 bg-slate-900 p-1.5 pr-6 rounded-2xl border border-slate-800 hover:bg-slate-800 transition-all group shadow-xl shadow-slate-900/10"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-lg text-white font-black group-hover:scale-110 transition-transform">
                {user.fullName?.charAt(0) || '👤'}
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-xs font-black text-white leading-none mb-1">{user.fullName || user.email.split('@')[0]}</p>
                <div className="flex items-center space-x-1.5">
                  <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></div>
                  <p className="text-[9px] font-black uppercase text-emerald-400 tracking-widest">{userRole}</p>
                </div>
              </div>
            </button>
          </div>
        </header>

        {/* Viewport content */}
        <main className="flex-1 overflow-y-auto p-10 no-scrollbar relative">
          <div className="max-w-[1400px] mx-auto pb-20">
            {children}
          </div>
        </main>

        {/* Background Mesh Overlay for Depth */}
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 blur-[120px] -mr-48 -mb-48 rounded-full pointer-events-none"></div>
      </div>
    </div>
  );
};
