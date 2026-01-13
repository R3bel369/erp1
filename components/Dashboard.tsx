
import React, { useState } from 'react';
import { ERPData, UserRole } from '../types';
import { getBusinessInsights } from '../services/geminiService';

interface DashboardProps {
  data: ERPData;
}

export const Dashboard: React.FC<DashboardProps> = ({ data }) => {
  const [insight, setInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const isAdmin = data.user?.role === UserRole.ADMIN;

  const totalRevenue = data.sales.reduce((sum, s) => sum + s.totalPrice, 0);
  const totalCost = data.sales.reduce((sum, s) => sum + s.costBasis, 0);
  const grossProfit = totalRevenue - totalCost;
  const criticalStock = data.inventory.filter(i => i.quantity < 10).length;

  const handleGenerateInsights = async () => {
    setLoading(true);
    const result = await getBusinessInsights(data);
    setInsight(result);
    setLoading(false);
  };

  const kpis = [
    { 
      label: 'GROSS REVENUE', 
      value: `$${totalRevenue.toLocaleString()}`, 
      change: '+14.2%', 
      trend: 'up', 
      color: 'emerald', 
      icon: '💎',
      sub: 'Last 30 days performance'
    },
    { 
      label: 'DATABASE SKUs', 
      value: data.inventory.length, 
      change: '+4 new', 
      trend: 'up', 
      color: 'blue', 
      icon: '📦',
      sub: 'Active catalog items'
    },
    { 
      label: 'OPERATING PROFIT', 
      value: `$${grossProfit.toLocaleString()}`, 
      change: '+9.4%', 
      trend: 'up', 
      color: 'indigo', 
      icon: '📈', 
      adminOnly: true,
      sub: 'Net margin after basis'
    },
    { 
      label: 'STOCK VULNERABILITY', 
      value: criticalStock, 
      change: criticalStock > 5 ? '+2 alert' : '-1 safe', 
      trend: criticalStock > 5 ? 'up' : 'down', 
      color: 'rose', 
      icon: '⚠️', 
      adminOnly: true,
      sub: 'Items below threshold'
    },
  ].filter(k => !k.adminOnly || isAdmin);

  return (
    <div className="space-y-10 animate-in fade-in duration-1000 slide-in-from-bottom-8">
      
      {/* 2026 Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-4">
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <span className="px-3 py-1 bg-emerald-500/10 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-500/20">
              Session Live
            </span>
            <span className="text-slate-300">•</span>
            <p className="text-slate-400 font-bold text-sm tracking-tight">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
            </p>
          </div>
          <h1 className="text-5xl font-black text-slate-900 tracking-tighter leading-none">
            Welcome, {data.user?.fullName?.split(' ')[0] || 'Operator'}
          </h1>
        </div>
        
        <div className="flex items-center space-x-4 bg-white p-2 rounded-[24px] border border-slate-100 shadow-sm self-start">
          <button className="px-6 py-3 bg-slate-900 text-white rounded-2xl font-black text-xs tracking-widest uppercase shadow-xl shadow-slate-900/10 hover:scale-105 transition-transform active:scale-95">
            Operational Hub
          </button>
          <button className="px-6 py-3 text-slate-400 font-black text-xs tracking-widest uppercase hover:text-slate-900 transition-colors">
            Forecasts
          </button>
        </div>
      </div>

      {/* Bento Grid KPI Ribbon */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {kpis.map((kpi, idx) => (
          <div key={idx} className="bg-white p-8 rounded-[42px] border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all group relative overflow-hidden">
            {/* Sparkline Simulation background */}
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-slate-50/50 to-transparent pointer-events-none overflow-hidden">
                <div className={`absolute bottom-0 w-full h-8 opacity-20 bg-${kpi.color}-500 blur-xl animate-pulse`}></div>
            </div>

            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center justify-between mb-8">
                <div className={`w-14 h-14 rounded-2xl bg-${kpi.color}-50 flex items-center justify-center text-2xl shadow-inner border border-${kpi.color}-100 group-hover:scale-110 transition-transform duration-500`}>
                  {kpi.icon}
                </div>
                <div className={`flex items-center space-x-1 px-3 py-1.5 rounded-full text-[10px] font-black uppercase ${kpi.trend === 'up' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                  <span>{kpi.trend === 'up' ? '↗' : '↘'}</span>
                  <span>{kpi.change}</span>
                </div>
              </div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] mb-1">{kpi.label}</p>
              <h3 className="text-4xl font-black text-slate-900 tracking-tighter mb-2">{kpi.value}</h3>
              <p className="text-[10px] font-bold text-slate-400 italic opacity-0 group-hover:opacity-100 transition-opacity">{kpi.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* AI Intelligence Hub (Gemini Terminal) */}
      <section className="bg-slate-900 rounded-[56px] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] relative border border-white/5 group">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-blue-500/5 opacity-50"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-500/10 blur-[120px] rounded-full group-hover:bg-emerald-500/20 transition-all duration-1000"></div>
        
        <div className="relative z-10 p-10 lg:p-16 flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-[65%] space-y-10">
            <div className="flex items-center space-x-5">
              <div className="relative">
                <div className="absolute inset-0 bg-emerald-500 rounded-3xl blur-2xl opacity-20 group-hover:opacity-60 transition-opacity"></div>
                <div className="relative w-20 h-20 bg-emerald-500 rounded-[24px] flex items-center justify-center text-4xl shadow-2xl border border-white/20">✨</div>
              </div>
              <div>
                <h3 className="text-4xl font-black text-white tracking-tighter">Nexus Intelligence Terminal</h3>
                <div className="flex items-center space-x-2 text-emerald-400/80 font-black text-[10px] tracking-[0.3em] uppercase">
                    <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
                    <span>Gemini-3.0 Large Model Synthesis</span>
                </div>
              </div>
            </div>

            <div className={`min-h-[200px] p-10 rounded-[40px] bg-white/5 border border-white/10 backdrop-blur-md flex items-center transition-all ${!insight ? 'justify-center border-dashed' : ''}`}>
              {loading ? (
                <div className="flex flex-col items-center space-y-6">
                  <div className="relative w-16 h-16">
                    <div className="absolute inset-0 border-4 border-emerald-500/20 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                  </div>
                  <div className="text-center space-y-1">
                    <p className="text-emerald-400 font-black text-xs uppercase tracking-[0.4em] animate-pulse">Scanning Global Vectors</p>
                    <p className="text-white/20 text-[9px] font-bold uppercase tracking-widest">Inference Step: 14/100</p>
                  </div>
                </div>
              ) : insight ? (
                <div className="animate-in fade-in slide-in-from-left-4 duration-1000">
                  <p className="text-3xl font-medium text-white leading-[1.3] italic border-l-[6px] border-emerald-500 pl-10 py-2">
                    {insight}
                  </p>
                </div>
              ) : (
                <div className="text-center space-y-4 max-w-sm">
                  <p className="text-slate-500 font-bold text-xl leading-relaxed">System ready for synthesis. Initiate a full-spectrum business health audit.</p>
                </div>
              )}
            </div>
          </div>

          <div className="lg:w-[35%] w-full">
            <button 
              onClick={handleGenerateInsights}
              disabled={loading}
              className="w-full h-full aspect-square bg-white text-slate-900 hover:bg-emerald-50 disabled:opacity-50 rounded-[56px] font-black text-2xl tracking-tighter transition-all shadow-2xl flex flex-col items-center justify-center group relative overflow-hidden active:scale-[0.98]"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/0 via-emerald-500/5 to-transparent translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
              <span className="text-5xl mb-6 grayscale group-hover:grayscale-0 group-hover:rotate-12 transition-all">🧠</span>
              <span className="relative z-10">INITIALIZE</span>
              <span className="relative z-10 mb-1">ANALYSIS</span>
              <span className="relative z-10 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mt-2">v2.5 Synthesis Engine</span>
            </button>
          </div>
        </div>
      </section>

      {/* Activity Pulse & Stock Integrity Tables */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        
        {/* Transactional Pulse */}
        <div className="bg-white p-12 rounded-[56px] border border-slate-100 shadow-sm relative overflow-hidden group">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h4 className="font-black text-3xl text-slate-900 tracking-tighter">Live Transactional Pulse</h4>
              <p className="text-slate-400 text-xs font-bold mt-1">Real-time ledger entries across all nodes</p>
            </div>
            <button className="p-4 bg-slate-50 text-slate-400 rounded-2xl hover:bg-slate-900 hover:text-white transition-all">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" /></svg>
            </button>
          </div>

          {data.sales.length > 0 ? (
            <div className="space-y-4">
              {data.sales.slice(0, 5).map(sale => (
                <div key={sale.id} className="flex items-center justify-between p-6 rounded-[32px] bg-slate-50/50 hover:bg-white hover:shadow-xl transition-all border border-transparent hover:border-slate-100 group/item">
                  <div className="flex items-center space-x-5">
                    <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-2xl group-hover/item:scale-110 transition-transform">💰</div>
                    <div>
                      <p className="font-black text-slate-900 text-lg tracking-tight group-hover/item:text-emerald-600 transition-colors">{sale.itemName}</p>
                      <div className="flex items-center space-x-2 text-[10px] text-slate-400 font-black uppercase tracking-widest">
                        <span>{new Date(sale.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        <span>•</span>
                        <span className="text-emerald-500">Verified ID</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-slate-900 text-xl tracking-tighter">+${sale.totalPrice.toFixed(2)}</p>
                    <p className="text-[9px] font-black uppercase text-emerald-500 tracking-widest bg-emerald-50 px-2 py-0.5 rounded-full inline-block mt-1">Settled</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
             <div className="py-24 text-center border-2 border-dashed border-slate-100 rounded-[40px]">
               <span className="text-6xl mb-6 grayscale opacity-20 block">🧾</span>
               <p className="text-slate-400 font-black tracking-tight text-xl">No transactions detected.</p>
             </div>
          )}
        </div>

        {/* Stock Health Monitor */}
        <div className="bg-white p-12 rounded-[56px] border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h4 className="font-black text-3xl text-slate-900 tracking-tighter">Stock Health Monitor</h4>
              <p className="text-slate-400 text-xs font-bold mt-1">Automated replenishment vulnerability check</p>
            </div>
            <div className="px-5 py-2.5 bg-rose-50 border border-rose-100 text-rose-600 rounded-2xl text-[10px] font-black uppercase tracking-widest">
                Priority Sync
            </div>
          </div>
          
          <div className="space-y-5">
            {data.inventory.sort((a, b) => a.quantity - b.quantity).slice(0, 5).map(item => (
              <div key={item.id} className="p-6 rounded-[32px] border border-slate-50 hover:border-slate-200 transition-all flex items-center group">
                <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-2xl group-hover:scale-105 transition-transform mr-6">
                    {item.quantity < 10 ? '🔥' : '💎'}
                </div>
                
                <div className="flex-1 space-y-2">
                  <div className="flex justify-between items-end">
                    <div>
                        <p className="font-black text-slate-900 text-lg group-hover:text-emerald-600 transition-colors tracking-tight">{item.name}</p>
                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Global SKU: {item.sku}</p>
                    </div>
                    <p className={`font-black text-xl tracking-tighter ${item.quantity < 10 ? 'text-rose-500' : 'text-slate-900'}`}>{item.quantity} units</p>
                  </div>
                  <div className="h-3 w-full bg-slate-50 rounded-full overflow-hidden border border-slate-100">
                    <div 
                        className={`h-full ${item.quantity < 10 ? 'bg-rose-500' : 'bg-emerald-500'} transition-all duration-1000 ease-out`} 
                        style={{width: `${Math.min(100, (item.quantity / 50) * 100)}%`}}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
