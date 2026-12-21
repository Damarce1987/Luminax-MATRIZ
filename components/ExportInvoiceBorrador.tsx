
import React from 'react';
import { motion } from 'motion/react';
import { FileText, Download, ShieldCheck, Mail, Globe, Hash } from 'lucide-react';

const ExportInvoiceBorrador: React.FC = () => {
    return (
        <div className="bg-slate-950 border border-white/10 rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                <Globe className="w-64 h-64 text-indigo-500" />
            </div>

            <div className="flex flex-col md:flex-row justify-between mb-12 gap-8">
                <div className="space-y-4">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-white flex items-center justify-center rounded-xl">
                            <span className="text-black font-black text-xl">LX</span>
                        </div>
                        <div>
                            <h2 className="text-xl font-black text-white uppercase tracking-tighter">LuminaX Matrix</h2>
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Global IP Export Services</p>
                        </div>
                    </div>
                    <div className="text-[10px] text-slate-400 space-y-1 font-mono uppercase">
                        <p>Nit: 1042422227-1</p>
                        <p>Barranquilla, Colombia</p>
                        <p>jhoanacabana16@gmail.com</p>
                    </div>
                </div>

                <div className="text-right flex flex-col justify-between">
                    <div>
                        <h3 className="text-3xl font-black text-white inline-flex items-center gap-4">
                             <span className="text-indigo-400">#</span>FE-2026-X
                        </h3>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-2">Borrador de Factura de Exportación</p>
                    </div>
                    <div className="flex gap-2 justify-end mt-4">
                        <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 hover:bg-emerald-500/20 transition-all">
                            <Download className="w-3 h-3" />
                            <span className="text-[9px] font-black uppercase tracking-widest">PDF Export</span>
                        </button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12 border-y border-white/5 py-12">
                <div>
                    <h4 className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-4">Adquiriente (Global Client/Partner)</h4>
                    <div className="p-6 bg-white/5 rounded-3xl border border-white/5 space-y-2">
                        <p className="text-white font-bold uppercase text-sm">International Tech Group LLC</p>
                        <p className="text-[10px] text-slate-400 font-mono italic">Delaware, USA • Tax ID: Pending Validation</p>
                    </div>
                </div>
                <div>
                    <h4 className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-4">Detalles de la Transacción</h4>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                            <p className="text-[8px] text-slate-500 uppercase font-black">Fecha Emisión</p>
                            <p className="text-white font-mono text-xs">2026-06-01</p>
                        </div>
                        <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                            <p className="text-[8px] text-slate-500 uppercase font-black">Código Cambiario</p>
                            <p className="text-indigo-400 font-mono text-xs">2615 / 2620</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="overflow-x-auto mb-12">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-white/10">
                            <th className="px-4 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Descripción del Servicio</th>
                            <th className="px-4 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Unidad</th>
                            <th className="px-4 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Vr. Unit</th>
                            <th className="px-4 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                            <td className="px-4 py-6">
                                <p className="text-white font-bold text-xs">Sugerencia: Licenciamiento SaaS BioLLM - High Frequency Module</p>
                                <p className="text-[9px] text-slate-500 italic mt-1">Exportación de servicios tecnológicos exentos de IVA.</p>
                            </td>
                            <td className="px-4 py-6 text-center text-slate-400 font-mono text-xs">Licencia</td>
                            <td className="px-4 py-6 text-right text-slate-400 font-mono text-xs">$2,500.00</td>
                            <td className="px-4 py-6 text-right text-white font-mono text-xs font-bold">$2,500.00</td>
                        </tr>
                        <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                            <td className="px-4 py-6">
                                <p className="text-white font-bold text-xs">Sugerencia: Regalía Mensual Propiedad Intelectual LuminaOfSol OS</p>
                                <p className="text-[9px] text-slate-500 italic mt-1">Derechos de uso de patente y secreto industrial.</p>
                            </td>
                            <td className="px-4 py-6 text-center text-slate-400 font-mono text-xs">Derecho</td>
                            <td className="px-4 py-6 text-right text-slate-400 font-mono text-xs">$15,000.00</td>
                            <td className="px-4 py-6 text-right text-white font-mono text-xs font-bold">$15,000.00</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-end gap-8">
                <div className="max-w-md p-6 bg-indigo-500/5 rounded-3xl border border-indigo-500/10">
                    <div className="flex items-center gap-2 mb-2">
                        <ShieldCheck className="w-4 h-4 text-indigo-400" />
                        <span className="text-[9px] font-black text-indigo-400 uppercase tracking-widest">Certificación DIAN</span>
                    </div>
                    <p className="text-[9px] text-slate-500 uppercase leading-relaxed font-bold italic">
                        Esta factura cumple con la normatividad de facturación electrónica para operaciones de comercio exterior. 
                        Los ingresos se declaran bajo régimen de exportación de servicios.
                    </p>
                </div>
                <div className="w-full md:w-64 space-y-4">
                    <div className="flex justify-between text-slate-500 text-[10px] font-bold uppercase">
                        <span>Subtotal</span>
                        <span className="text-white">$17,500.00</span>
                    </div>
                    <div className="flex justify-between text-emerald-400 text-[10px] font-black uppercase tracking-widest">
                        <span>IVA (0%)</span>
                        <span>$0.00</span>
                    </div>
                    <div className="pt-4 border-t border-white/10 flex justify-between">
                        <span className="text-[10px] font-black text-white uppercase tracking-tighter">Total USD</span>
                        <span className="text-2xl font-black text-white">$17,500.00</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ExportInvoiceBorrador;
