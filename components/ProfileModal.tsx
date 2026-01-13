
import React, { useState } from 'react';
import { UserRole, UserSession } from '../types';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserSession;
  onLogout: () => void;
  onUpdate: (updatedUser: Partial<UserSession>) => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({ isOpen, onClose, user, onLogout, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<Partial<UserSession>>(user);

  if (!isOpen) return null;

  const handleSave = () => {
    onUpdate(editForm);
    setIsEditing(false);
  };

  const permissions = user.role === UserRole.ADMIN 
    ? ['Full CRUD', 'Financial Oversight', 'AI Analytics', 'System Config', 'Audit Access']
    : ['Inventory Tracking', 'POS Processing', 'AI Briefings'];

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xl z-[100] flex items-center justify-center p-6 animate-fade-in">
      <div className="bg-white rounded-[48px] overflow-hidden max-w-2xl w-full shadow-2xl border border-slate-100 transform transition-all scale-100 flex flex-col md:flex-row h-full max-h-[700px]">
        
        {/* Sidebar / Visual ID */}
        <div className="w-full md:w-1/3 bg-slate-900 p-8 flex flex-col items-center text-center justify-between text-white border-r border-slate-800">
          <div className="space-y-6 w-full">
            <div className="w-24 h-24 mx-auto rounded-[32px] bg-emerald-500 border-4 border-slate-800 flex items-center justify-center text-5xl shadow-2xl relative">
              👤
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-blue-500 border-4 border-slate-900 rounded-full flex items-center justify-center text-[10px] font-black">
                PRO
              </div>
            </div>
            <div>
              <h3 className="text-xl font-black">{user.fullName || user.email.split('@')[0]}</h3>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{user.role}</p>
            </div>
            
            <div className="space-y-2 text-left pt-4">
              <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em]">Permissions Hub</p>
              <div className="flex flex-wrap gap-2">
                {permissions.map(p => (
                  <span key={p} className="text-[9px] bg-slate-800 text-slate-400 px-2 py-1 rounded-md border border-slate-700">
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <button 
            onClick={onLogout}
            className="w-full mt-8 py-3 bg-red-500/10 text-red-500 rounded-2xl text-xs font-black border border-red-500/20 hover:bg-red-500 hover:text-white transition-all"
          >
            TERMINATE SESSION
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-10 overflow-y-auto no-scrollbar relative">
          <button 
            onClick={onClose}
            className="absolute top-8 right-8 text-slate-300 hover:text-slate-900 transition-colors"
          >
            ✕
          </button>

          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-black text-slate-900">Identity Details</h2>
              <p className="text-slate-400 text-sm">Nexus Professional Gateway v2.4</p>
            </div>
            <button 
              onClick={() => setIsEditing(!isEditing)}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${isEditing ? 'bg-slate-100 text-slate-500' : 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/20'}`}
            >
              {isEditing ? 'CANCEL EDIT' : 'EDIT DETAILS'}
            </button>
          </div>

          {!isEditing ? (
            <div className="space-y-8 animate-fade-in">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <DetailCard icon="📧" label="Primary Email" value={user.email} />
                <DetailCard icon="🏢" label="Organization" value={user.businessName} />
                <DetailCard icon="📱" label="Direct Contact" value={user.phoneNumber || 'Not Linked'} />
                <DetailCard icon="🛠️" label="Department" value={user.department || 'General Operations'} />
              </div>

              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Account Biography</p>
                <p className="text-slate-600 text-sm italic leading-relaxed">
                  {user.bio || "No professional biography provided. Update your profile to include mission statements or team objectives."}
                </p>
              </div>

              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-2xl border border-blue-100">
                <div className="flex items-center space-x-3">
                  <span className="text-xl">🛡️</span>
                  <div>
                    <p className="text-xs font-black text-blue-900 uppercase">Security Standing</p>
                    <p className="text-[10px] text-blue-700 font-bold">Account Health: 98% (Multi-Factor Enabled)</p>
                  </div>
                </div>
                <div className="h-1.5 w-24 bg-blue-200 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 w-[98%]" />
                </div>
              </div>
              
              <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                Last Activity: {user.lastLogin ? new Date(user.lastLogin).toLocaleString() : 'Just now'}
              </p>
            </div>
          ) : (
            <div className="space-y-6 animate-slide-up">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputGroup label="Full Display Name" value={editForm.fullName || ''} onChange={v => setEditForm({...editForm, fullName: v})} />
                <InputGroup label="Phone Number" value={editForm.phoneNumber || ''} onChange={v => setEditForm({...editForm, phoneNumber: v})} />
                <InputGroup label="Business Title" value={editForm.businessName || ''} onChange={v => setEditForm({...editForm, businessName: v})} />
                <InputGroup label="Department" value={editForm.department || ''} onChange={v => setEditForm({...editForm, department: v})} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Professional Bio</label>
                <textarea 
                  value={editForm.bio || ''} 
                  onChange={e => setEditForm({...editForm, bio: e.target.value})}
                  className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-emerald-500/10 outline-none min-h-[100px] text-sm font-medium"
                />
              </div>
              <button 
                onClick={handleSave}
                className="w-full bg-slate-900 text-white font-black py-4 rounded-2xl hover:bg-slate-800 transition-all shadow-xl"
              >
                COMMIT CHANGES TO DATABASE
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const DetailCard = ({ icon, label, value }: { icon: string, label: string, value: string }) => (
  <div className="p-5 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex items-center space-x-3 mb-1">
      <span className="text-lg">{icon}</span>
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</p>
    </div>
    <p className="text-sm font-bold text-slate-900 truncate">{value}</p>
  </div>
);

const InputGroup = ({ label, value, onChange }: { label: string, value: string, onChange: (v: string) => void }) => (
  <div className="space-y-1">
    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</label>
    <input 
      type="text" 
      value={value} 
      onChange={e => onChange(e.target.value)}
      className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-emerald-500/10 outline-none text-sm font-bold"
    />
  </div>
);
