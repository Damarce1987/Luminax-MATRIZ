
import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, Table, Percent, TrendingUp, History, Landmark, Save, FileSpreadsheet } from 'lucide-react';

const AccountingWorksheet: React.FC = () => {
    const [stats, setStats] = useState({
        vt: 12500, // Volume of transactions
        ts: 1.5,   // Severity factor
        mu: 0.005, // Efficiency factor
        pt: 480000000, // Total assets COP
        r: 0.78,    // Rendimiento yield
    });

    const rm = 500 + (stats.vt * stats.ts * stats.mu);
    const wc = Math.min(stats.pt * stats.r / 12, 25000000);

    const pucData = [
        { code: '163505', name: 'Propiedad Intelectual (BioLLM / LuminaOfSol OS)', debit: '10.000.000.000', credit: '-', desc: 'Activación Intangible' },
        { code: '321505', name: 'Crédito por Valorización Intangibles', debit: '-', credit: '10.000.000.000', desc: 'Soberanía IP' },
        { code: '111005', name: 'Bancos (Cuenta Local / USD)', debit: '380.000.000', credit: '-', desc: 'Ingreso SaaS Monetizado' },
        { code: '415595', name: 'Ingresos Servicios Tecnológicos (SaaS)', debit: '-', credit: '380.000.000', desc: 'Ventas 6201/4791' },
        { code: '112505', name: 'Activos Digitales (LuminaOfSol)', debit: '480.000.000', credit: '-', desc: 'Arbitraje Cripto' },
    ];

    return (
        <div className="bg-slate-900/50 border border-white/10 rounded-[2.5rem] p-8 backdrop-blur-xl">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-10">
                <div>
                    <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Hoja de Trabajo Contable</h2>
                    <p className="text-[10px] text-slate-500 uppercase tracking-[0.3em] font-bold">Asientos NIIF • STEM Calculative Matrix</p>
                </div>
                <div className="flex gap-2">
                    <button className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 rounded-2xl transition-all shadow-lg shadow-emerald-500/20 flex items-center gap-2">
                        <FileSpreadsheet className="w-4 h-4 text-white" />
                        <span className="text-[10px] font-black text-white uppercase tracking-widest">Exportar Excel</span>
                    </button>
                    <button className="p-3 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors">
                        <Save className="w-5 h-5 text-slate-400" />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
                <div className="space-y-6">
                    <div className="p-6 bg-indigo-500/10 border border-indigo-500/20 rounded-3xl">
                        <div className="flex items-center gap-3 mb-6">
                            <Calculator className="text-indigo-400 w-5 h-5" />
                            <h4 className="text-white font-black text-[10px] uppercase tracking-widest">Calculadora de Regalías (Rm)</h4>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <label className="text-[9px] text-slate-500 uppercase font-bold block mb-1">Volumen Transacciones ($V_t$)</label>
                                <input 
                                    type="number" 
                                    value={stats.vt} 
                                    onChange={(e) => setStats({...stats, vt: Number(e.target.value)})}
                                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white font-mono text-xs focus:border-indigo-500 outline-none"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-[9px] text-slate-500 uppercase font-bold block mb-1">Severidad ($T_s$)</label>
                                    <input 
                                        type="number" step="0.1"
                                        value={stats.ts} 
                                        onChange={(e) => setStats({...stats, ts: Number(e.target.value)})}
                                        className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-indigo-400 font-mono text-xs outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="text-[9px] text-slate-500 uppercase font-bold block mb-1">Regalía Calculada</label>
                                    <div className="w-full bg-indigo-500/20 border border-indigo-500/30 rounded-xl px-4 py-2 text-indigo-400 font-bold text-xs">
                                        ${rm.toFixed(2)} USD
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-6 bg-amber-500/10 border border-amber-500/20 rounded-3xl">
                        <div className="flex items-center gap-3 mb-6">
                            <Landmark className="text-amber-400 w-5 h-5" />
                            <h4 className="text-white font-black text-[10px] uppercase tracking-widest">Umbral de Retiro Sugerido (Wc)</h4>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-black/40 rounded-2xl border border-white/5">
                            <div>
                                <p className="text-[8px] text-slate-500 uppercase font-black">Tope Mensual Bancario</p>
                                <p className="text-amber-400 font-mono text-lg font-bold">${wc.toLocaleString()} COP</p>
                            </div>
                            <div className="px-3 py-1 bg-amber-500/20 rounded-lg">
                                <span className="text-[8px] font-black text-amber-500 uppercase">Riesgo Bajo</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-black/40 border border-white/10 rounded-[2rem] overflow-hidden">
                    <div className="p-4 bg-white/5 border-b border-white/10 flex items-center gap-3">
                        <Table className="w-4 h-4 text-slate-500" />
                        <h4 className="text-xs text-white font-bold uppercase tracking-tight">Cuentas PUC de Soberanía</h4>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-white/5">
                                    <th className="px-4 py-3 text-[9px] font-black text-slate-500 uppercase tracking-widest">Cód.</th>
                                    <th className="px-4 py-3 text-[9px] font-black text-slate-500 uppercase tracking-widest">Cuenta</th>
                                    <th className="px-4 py-3 text-[9px] font-black text-slate-500 uppercase tracking-widest text-right">Débito</th>
                                    <th className="px-4 py-3 text-[9px] font-black text-slate-500 uppercase tracking-widest text-right">Crédito</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pucData.map((row, i) => (
                                    <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                        <td className="px-4 py-3 text-[10px] font-mono text-slate-400">{row.code}</td>
                                        <td className="px-4 py-3">
                                            <p className="text-[10px] font-bold text-white leading-tight">{row.name}</p>
                                            <p className="text-[8px] text-slate-500 uppercase italic leading-none">{row.desc}</p>
                                        </td>
                                        <td className="px-4 py-3 text-[10px] font-mono text-emerald-400 text-right">{row.debit}</td>
                                        <td className="px-4 py-3 text-[10px] font-mono text-rose-400 text-right">{row.credit}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div className="p-6 bg-slate-900 border border-white/5 rounded-3xl">
                <div className="flex items-center gap-3 mb-4">
                    <TrendingUp className="text-blue-400 w-5 h-5" />
                    <h4 className="text-white font-black text-[10px] uppercase tracking-widest">Análisis de Patrimonio Formado</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                        { label: "IP BioLLM", value: "$1.5M", growth: "+45%" },
                        { label: "LuminaOfSol Core", value: "$1.0M", growth: "+30%" },
                        { label: "Valuación STEM", value: "$2.5M", growth: "Total IP" }
                    ].map((card, i) => (
                        <div key={i} className="p-4 bg-white/5 rounded-2xl border border-white/5">
                            <p className="text-[8px] text-slate-500 uppercase font-black">{card.label}</p>
                            <div className="flex items-end justify-between">
                                <p className="text-white font-bold text-lg leading-none">{card.value}</p>
                                <span className="text-[8px] font-bold text-blue-400 uppercase italic">{card.growth}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AccountingWorksheet;
