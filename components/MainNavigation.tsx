import React from 'react';
import Icon from './Icon';
import { useAppStore } from '../store/useAppStore';

const hubStyles: Record<string, { bg: string; text: string; border: string }> = {
    indigo: {
        bg: 'bg-indigo-500/15',
        text: 'text-indigo-300',
        border: 'border-indigo-500/40'
    },
    emerald: {
        bg: 'bg-emerald-500/15',
        text: 'text-emerald-300',
        border: 'border-emerald-500/40'
    },
    blue: {
        bg: 'bg-blue-500/15',
        text: 'text-blue-300',
        border: 'border-blue-500/40'
    },
    amber: {
        bg: 'bg-amber-500/15',
        text: 'text-amber-300',
        border: 'border-amber-500/40'
    },
    violet: {
        bg: 'bg-violet-500/15',
        text: 'text-violet-300',
        border: 'border-violet-500/40'
    }
};

const MainNavigation: React.FC = () => {
    const { activeHub, setActiveHub } = useAppStore();

    const hubs = [
        { id: 'pagos', label: 'Pagos & Tesorería', icon: 'creditCard', color: 'emerald' },
        { id: 'facturas', label: 'Facturas & DIAN', icon: 'list', color: 'blue' },
        { id: 'contabilidad', label: 'Libro Mayor & Inventario', icon: 'database', color: 'indigo' },
        { id: 'negocios', label: 'Modelos de Negocio', icon: 'chart', color: 'amber' },
        { id: 'corporativo', label: 'Gobernanza S.A.S.', icon: 'landmark', color: 'violet' },
    ] as const;

    return (
        <nav className="fixed inset-x-0 bottom-4 sm:bottom-auto sm:top-6 z-50 px-4 pointer-events-none">
            <div className="max-w-fit mx-auto bg-[#070B14]/95 backdrop-blur-xl border border-slate-800 rounded-2xl p-1.5 flex items-center gap-1 shadow-2xl pointer-events-auto overflow-x-auto">
                <button 
                    onClick={() => setActiveHub(null)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        !activeHub ? 'bg-slate-800 text-white border border-slate-700' : 'text-slate-400 hover:text-white'
                    }`}
                >
                    Inicio
                </button>
                <div className="w-px h-4 bg-slate-800 mx-0.5 shrink-0" />
                {hubs.map((hub) => {
                    const styles = hubStyles[hub.color] || { bg: 'bg-slate-800', text: 'text-slate-200', border: 'border-slate-700' };
                    const isSelected = activeHub === hub.id;

                    return (
                        <button 
                            key={hub.id}
                            onClick={() => setActiveHub(hub.id)}
                            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                              isSelected 
                                ? `${styles.bg} ${styles.text} ${styles.border}` 
                                : 'border-transparent text-slate-400 hover:text-slate-100 hover:bg-slate-800/50'
                            }`}
                        >
                            <Icon name={hub.icon} className="w-3.5 h-3.5 shrink-0" />
                            <span className="hidden md:inline">{hub.label}</span>
                        </button>
                    );
                })}
            </div>
        </nav>
    );
};

export default MainNavigation;
