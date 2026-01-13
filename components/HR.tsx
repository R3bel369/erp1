
import React, { useState } from 'react';
import { Employee } from '../types';
import { SessionManager } from '../services/sessionManager';
import { Toast } from './Toast';

interface HRProps {
  employees: Employee[];
  onUpdate: (employees: Employee[]) => void;
}

export const HR: React.FC<HRProps> = ({ employees, onUpdate }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [payrollSummary, setPayrollSummary] = useState<{ [key: string]: number } | null>(null);
  const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);
  const [newEmp, setNewEmp] = useState<Partial<Employee>>({
    name: '', role: '', hourlyRate: 0, hoursWorked: 0
  });

  const calculatePayroll = () => {
    const summary: { [key: string]: number } = {};
    employees.forEach(emp => {
      summary[emp.id] = emp.hourlyRate * emp.hoursWorked;
    });
    setPayrollSummary(summary);
    setToast({ message: "Payroll disbursements calculated for all active personnel.", type: 'success' });
    SessionManager.addAuditLog("Global Payroll Generation Triggered");
  };

  const updateHours = (id: string, hours: number) => {
    onUpdate(employees.map(e => e.id === id ? { ...e, hoursWorked: hours } : e));
  };

  const handleAddEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmp.name || !newEmp.role) return;

    const employee: Employee = {
      id: Math.random().toString(36).substr(2, 9),
      name: newEmp.name,
      role: newEmp.role,
      hourlyRate: Number(newEmp.hourlyRate) || 0,
      hoursWorked: Number(newEmp.hoursWorked) || 0
    };

    onUpdate([...employees, employee]);
    setIsAdding(false);
    setNewEmp({ name: '', role: '', hourlyRate: 0, hoursWorked: 0 });
    setToast({ message: `Personnel onboarded: ${employee.name}`, type: 'success' });
    SessionManager.addAuditLog(`New Employee Record Created: ${employee.name}`);
  };

  const handleDeleteEmployee = (id: string, name: string) => {
    if (confirm(`Terminate record for ${name}? All historical payroll data for this ID will be archived.`)) {
      onUpdate(employees.filter(e => e.id !== id));
      setToast({ message: `Record terminated: ${name}`, type: 'success' });
      SessionManager.addAuditLog(`Employee Record Deleted: ${name} (ID: ${id})`);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-900">Personnel & Payroll</h2>
          <p className="text-slate-500 font-medium">Managing {employees.length} active human assets.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setIsAdding(!isAdding)}
            className={`${isAdding ? 'bg-slate-200 text-slate-600' : 'bg-slate-900 text-white'} px-6 py-3 rounded-2xl font-black transition-all shadow-xl shadow-slate-900/10 flex items-center`}
          >
            {isAdding ? 'Cancel' : 'Add Employee'}
          </button>
          <button 
            onClick={calculatePayroll}
            className="bg-emerald-600 text-white px-6 py-3 rounded-2xl font-black flex items-center hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-600/20"
          >
            <span className="mr-2">💰</span>
            Generate Payroll
          </button>
        </div>
      </div>

      {isAdding && (
        <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-2xl animate-slide-up">
          <h3 className="text-xl font-black text-slate-900 mb-6">Onboard New Personnel</h3>
          <form onSubmit={handleAddEmployee} className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="md:col-span-2 space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Full Legal Name</label>
              <input 
                required
                type="text" 
                value={newEmp.name}
                onChange={e => setNewEmp({...newEmp, name: e.target.value})}
                className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-emerald-500/10 outline-none font-bold text-slate-900"
                placeholder="e.g. Jonathan Ive"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Job Function</label>
              <input 
                required
                type="text" 
                value={newEmp.role}
                onChange={e => setNewEmp({...newEmp, role: e.target.value})}
                className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-emerald-500/10 outline-none font-bold text-slate-900"
                placeholder="e.g. Operations Director"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Hourly Rate ($)</label>
              <input 
                required
                type="number" 
                value={newEmp.hourlyRate}
                onChange={e => setNewEmp({...newEmp, hourlyRate: Number(e.target.value)})}
                className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-emerald-500/10 outline-none font-bold text-slate-900"
              />
            </div>
            <div className="md:col-span-4 pt-4">
              <button type="submit" className="w-full bg-emerald-600 text-white font-black py-5 rounded-2xl hover:bg-emerald-700 transition-all shadow-2xl shadow-emerald-600/20">
                AUTHORIZE EMPLOYMENT RECORD
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {employees.map((emp) => (
          <div key={emp.id} className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-100 hover:border-emerald-500 transition-all group relative overflow-hidden">
            <button 
              onClick={() => handleDeleteEmployee(emp.id, emp.name)}
              className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 p-3 bg-red-50 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all border border-red-100"
              title="Terminate Record"
            >
              🗑️
            </button>

            <div className="flex items-center space-x-5 mb-8">
              <div className="w-16 h-16 rounded-3xl bg-slate-900 flex items-center justify-center font-black text-xl text-white shadow-xl">
                {emp.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h3 className="font-black text-xl text-slate-900 leading-tight">{emp.name}</h3>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{emp.role}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6 border-t border-slate-50 pt-8">
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] mb-1">Standard Rate</p>
                <p className="text-xl font-black text-slate-900">${emp.hourlyRate}<span className="text-xs text-slate-400 font-bold">/hr</span></p>
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] mb-1">Hours Logged</p>
                <input 
                  type="number" 
                  value={emp.hoursWorked}
                  onChange={(e) => updateHours(emp.id, Number(e.target.value))}
                  className="w-full bg-slate-50 rounded-xl border border-slate-100 px-3 py-2 font-black text-slate-900 outline-none focus:ring-4 focus:ring-emerald-500/10 transition-all"
                />
              </div>
            </div>

            {payrollSummary && payrollSummary[emp.id] !== undefined && (
              <div className="mt-8 p-6 bg-emerald-50 rounded-3xl border border-emerald-100 animate-slide-up">
                <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-1">Monthly Disbursement</p>
                <p className="text-3xl font-black text-emerald-700">${payrollSummary[emp.id].toLocaleString()}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {employees.length === 0 && !isAdding && (
        <div className="bg-white p-24 rounded-[40px] border border-slate-100 text-center space-y-4">
          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-4xl grayscale opacity-50">👥</div>
          <p className="text-slate-400 font-bold text-lg">No personnel records detected in active registry.</p>
          <button 
            onClick={() => setIsAdding(true)}
            className="text-emerald-600 font-black uppercase tracking-widest text-xs hover:text-emerald-700"
          >
            + Initialize First Record
          </button>
        </div>
      )}
    </div>
  );
};
