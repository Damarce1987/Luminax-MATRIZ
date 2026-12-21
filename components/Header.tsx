
import React from 'react';
import Icon from './Icon';
import { useAppStore } from '../store/useAppStore';
import { Settings, Lock } from 'lucide-react';

import { signOut } from 'firebase/auth';
import { auth } from '../services/firebaseInit';
// @ts-ignore
import logoImg from '../src/assets/images/luminax_matriz_logo_1784619218253.jpg';

const Header: React.FC = () => {
  const {
    isRefreshing,
    showBeta,
    showCampaign,
    showHistory,
    toggleSection,
    handleManualRefresh,
    setShowHistory,
    setShowSettingsModal,
    environmentIsolation,
    user
  } = useAppStore();

  const handleSignOut = () => {
    signOut(auth);
  };

  return (
    <header className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16 px-2">
        <div className="flex items-center gap-6">
            <div className="w-12 h-12 bg-slate-950 rounded-[18px] flex items-center justify-center overflow-hidden border border-slate-800 shadow-xl">
                <img 
                    src={logoImg} 
                    alt="Luminax MATRIZ" 
                    className="w-full h-full object-cover" 
                    referrerPolicy="no-referrer"
                />
            </div>
            <div>
                <h1 className="text-xl font-bold text-white tracking-tight">Luminax Trust-Chain</h1>
                <div className="flex flex-wrap gap-2 mt-1 items-center">
                    <span className="text-[7px] text-slate-500 font-bold uppercase tracking-[0.2em]">High-Frequency Architecture v3.5</span>
                    <span className="px-2.5 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full text-[7px] font-mono font-bold uppercase tracking-wider">
                        Infraestructura Cuántica Empresarial
                    </span>
                    <span className="px-2.5 py-0.5 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full text-[7px] font-mono font-bold uppercase tracking-wider">
                        Respaldo Legal & Fiduciario Institucional
                    </span>
                    {user?.email && (
                        <>
                            <span className="text-[7px] text-slate-600 font-bold">•</span>
                            <span className="text-[7px] text-blue-500/80 font-bold uppercase tracking-[0.1em]">{user.email}</span>
                        </>
                    )}
                </div>
            </div>
        </div>
        
        <div className="flex items-center gap-4">
             <div className="hidden sm:flex items-center bg-slate-900/50 p-1 rounded-2xl border border-white/5">
                {[
                  { label: 'Impact', state: showCampaign, onClick: () => toggleSection('showCampaign'), icon: 'heart', color: 'rose' },
                  { label: 'Labs', state: showBeta, onClick: () => toggleSection('showBeta'), icon: 'flask', color: 'violet' },
                  { label: 'History', state: showHistory, onClick: () => setShowHistory(!showHistory), icon: 'book', color: 'sky' }
                ].map(btn => (
                    <button
                        key={btn.label}
                        onClick={btn.onClick}
                        className={`flex items-center px-4 py-2 rounded-xl transition-all duration-300 text-[10px] font-bold uppercase tracking-widest ${btn.state ? `bg-${btn.color}-500/10 text-${btn.color}-400` : 'text-slate-500 hover:text-slate-300'}`}
                    >
                        <Icon name={btn.icon} className="w-3 h-3 mr-2" />
                        {btn.label}
                    </button>
                ))}
            </div>
            
            <button
                type="button"
                onClick={() => setShowSettingsModal(true)}
                className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-semibold transition-all shadow-sm cursor-pointer ${
                  environmentIsolation
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/25'
                    : 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
                title="Configuración Global (Environment Isolation)"
            >
                {environmentIsolation ? <Lock className="w-3.5 h-3.5 text-emerald-400" /> : <Settings className="w-4 h-4" />}
                <span className="hidden md:inline">{environmentIsolation ? 'Local-Only' : 'Settings'}</span>
            </button>

            <button
                onClick={handleManualRefresh}
                disabled={isRefreshing}
                className="p-2.5 bg-slate-100 rounded-xl text-slate-900 hover:bg-white transition-all disabled:opacity-50 shadow-sm"
                title="Sync Matrix"
            >
                <Icon name="refresh" className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            </button>

            <button
                onClick={handleSignOut}
                className="p-2.5 bg-slate-800 rounded-xl text-slate-400 hover:text-white hover:bg-slate-700 transition-all shadow-sm"
                title="Sign Out"
            >
                <Icon name="logout" className="w-4 h-4" />
            </button>
        </div>
    </header>
  );
};

export default Header;
