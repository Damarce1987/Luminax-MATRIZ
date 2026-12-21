import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { CreditCard, TrendingUp, DollarSign } from 'lucide-react';
import { getFinancialSummary } from '../services/commercial/financialService';
import Skeleton from './Skeleton';

const FinanceDashboard: React.FC = () => {
    const [summary, setSummary] = useState<any>(null);

    useEffect(() => {
        getFinancialSummary().then(setSummary);
    }, []);

    if (!summary) return (
        <div className="bg-black border border-amber-500/30 rounded-3xl p-8 backdrop-blur-xl">
             <Skeleton className="h-8 w-64 mb-8" />
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <Skeleton className="h-24 rounded-2xl" />
                <Skeleton className="h-24 rounded-2xl" />
                <Skeleton className="h-24 rounded-2xl" />
            </div>
        </div>
    );

    return (
        <div className="bg-black border border-amber-500/30 rounded-3xl p-8 backdrop-blur-xl">
            <h2 className="text-3xl font-black text-white flex items-center gap-4 mb-8">
                <CreditCard className="text-amber-400 w-8 h-8" />
                LuminaX Financial Automator
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white/5 p-6 rounded-2xl border border-amber-500/20">
                    <p className="text-slate-400 text-xs uppercase mb-2">Ingresos</p>
                    <p className="text-emerald-400 text-2xl font-black">${summary.totalIncome.toLocaleString()}</p>
                </div>
                <div className="bg-white/5 p-6 rounded-2xl border border-amber-500/20">
                    <p className="text-slate-400 text-xs uppercase mb-2">Gastos</p>
                    <p className="text-rose-400 text-2xl font-black">${Math.abs(summary.totalExpenses).toLocaleString()}</p>
                </div>
                <div className="bg-white/5 p-6 rounded-2xl border border-amber-500/20">
                    <p className="text-slate-400 text-xs uppercase mb-2">Impuestos Pendientes</p>
                    <p className="text-amber-400 text-2xl font-black mb-4">${Math.abs(summary.pendingTaxes).toLocaleString()}</p>
                    
                    <div className="space-y-3">
                        <label className="block text-[10px] text-slate-500 uppercase font-black">Calcular Impuestos (Tasa 20%)</label>
                        <input 
                            type="number" 
                            placeholder="Ingrese ingresos gravables"
                            className="w-full bg-black border border-white/10 rounded-xl p-3 text-white text-sm"
                            onChange={(e) => {
                                const income = parseFloat(e.target.value) || 0;
                                // Temporary display logic for this example
                                const estimated = income * 0.20;
                                (e.target.nextElementSibling as HTMLElement).innerText = `Impuesto estimado: $${estimated.toLocaleString()}`;
                            }}
                        />
                        <p className="text-[10px] text-slate-500 font-bold italic"></p>
                        <a href="https://www.dian.gov.co" target="_blank" className="text-[10px] text-amber-500 hover:text-amber-300 font-black uppercase flex items-center gap-1">
                            Ver Documentación Fiscal (DIAN) ↗
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FinanceDashboard;
