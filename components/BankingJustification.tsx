
import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Download, Copy, Share2, FileCheck, Landmark, Scale, Briefcase } from 'lucide-react';

const BankingJustification: React.FC = () => {
    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        alert('Copiado al portapapeles');
    };

    const template = `ASUNTO: Justificación de Origen de Fondos y Operaciones Cambiarias (Periodos 2023-2026)
TITULAR: JHOANA PAOLA CABANA HERRERA
NIT / CC: 1042422227-1

1. RESUMEN DE LA ACTIVIDAD:
   Exportación de servicios tecnológicos, licenciamiento de software bajo modelo SaaS 
   (Actividad CIIU 6201) y desarrollo de propiedad intelectual (Actividad CIIU 7210).

2. DETALLE DE FONDOS A MONETIZAR (CONSOLIDADO 2023-2026):
   - Ingresos por Licenciamiento SaaS: $95,000 USD
   - Fondos Institucionales / Donaciones Recaudadas: $120,000 USD
   - Valoración de Activo Inmaterial Soportado (IP BioLLM / LuminaOfSol OS): $2,500,000 USD

3. RELACIÓN DE SOPORTES ADJUNTOS:
   - Certificado de Existencia de la IP / Documento de Secreto Industrial (Periodo 2023-2026).
   - Historial de transacciones de la pasarela de pagos / extractos de la plataforma internacional.
   - Certificados de donación emitidos por la fundación que respaldan la campaña "BioLLM Hybrid".
   - Certificación firmada por Contador Público donde se avala la tracción comercial y los estados financieros.`;

    const complianceLetter = `ASUNTO: Justificación de Origen de Fondos y Cumplimiento de Normativa Cambiaria
BARRANQUILLA, Mayo 2026
PARA: Oficial de Cumplimiento - BANCO DAVIVIENDA

Se presenta por medio de este documento la justificación técnica y fiscal para la monetización de divisas correspondientes a los periodos 2023-2026. Los fondos provienen de la exportación de servicios tecnológicos (BioLLM / LuminaOfSol OS) bajo los siguientes conceptos:

- CÓDIGO 2615: Servicios de informática (SaaS) - $95,000 USD.
- CÓDIGO 2620: Pago de regalías de Propiedad Intelectual - $2.5M USD (Valoración).
- CÓDIGO 2906: Donaciones Recaudadas para Acción Social (BioLLM Hybrid).

Toda la operación se encuentra debidamente registrada en el RUT bajo las actividades CIIU 6201 y 7210, garantizando la trazabilidad y la legalidad del capital entrante.

Atentamente,
JHOANA PAOLA CABANA HERRERA`;

    return (
        <div className="bg-slate-900/50 border border-white/10 rounded-[2.5rem] p-8 backdrop-blur-xl">
            <div className="flex flex-col md:flex-row items-start justify-between gap-6 mb-8">
                <div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter mb-2">Justificación Bancaria</h2>
                    <p className="text-[10px] text-slate-500 uppercase tracking-[0.3em] font-bold">Blindaje de Origen de Fondos • Davivienda Integration</p>
                </div>
                <div className="flex gap-2">
                    <button 
                        onClick={() => copyToClipboard(complianceLetter)}
                        className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl transition-colors group flex items-center gap-2"
                    >
                        <Copy className="w-4 h-4 text-indigo-400 group-hover:scale-110 transition-transform" />
                        <span className="text-[10px] font-bold text-white uppercase tracking-widest hidden md:inline">Carta Cumplimiento</span>
                    </button>
                    <button className="p-3 bg-indigo-500 hover:bg-indigo-600 rounded-2xl transition-all shadow-lg shadow-indigo-500/20 group">
                        <Download className="w-5 h-5 text-white group-hover:-translate-y-1 transition-transform" />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-4">
                    <div className="bg-black/40 rounded-3xl p-6 border border-white/5 font-mono text-[10px] text-slate-300 leading-relaxed shadow-inner">
                        <p className="text-emerald-500 font-black mb-2 uppercase tracking-widest">Template: Carta Davivienda</p>
                        {complianceLetter}
                    </div>
                    <div className="bg-black/60 rounded-3xl p-6 border border-white/5 font-mono text-[10px] text-slate-300 whitespace-pre-wrap leading-relaxed shadow-inner">
                        <p className="text-indigo-500 font-black mb-2 uppercase tracking-widest">Template: Histórico Multiaño</p>
                        {template}
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="p-6 bg-emerald-500/10 border border-emerald-500/20 rounded-3xl">
                        <div className="flex items-center gap-3 mb-4">
                            <ShieldCheck className="text-emerald-400 w-5 h-5" />
                            <h4 className="text-white font-black text-[10px] uppercase tracking-widest">Protocolo de Cumplimiento</h4>
                        </div>
                        <ul className="space-y-3">
                            {[
                                "Trazabilidad Blockchain de rendimientos",
                                "Soportes de pasarela SaaS",
                                "Certificados de donación BioLLM",
                                "Certificación de IP Inmaterial"
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-2 text-[10px] text-slate-400">
                                    <div className="w-1 h-1 rounded-full bg-emerald-500" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="p-6 bg-amber-500/10 border border-amber-500/20 rounded-3xl">
                        <div className="flex items-center gap-3 mb-4">
                            <Briefcase className="text-amber-400 w-5 h-5" />
                            <h4 className="text-white font-black text-[10px] uppercase tracking-widest">Tareas Contables</h4>
                        </div>
                        <ul className="space-y-3">
                            <li className="text-[10px] text-slate-400"><span className="text-amber-400 font-bold tracking-tighter">01.</span> Balances de prueba 2023-2026</li>
                            <li className="text-[10px] text-slate-400"><span className="text-amber-400 font-bold tracking-tighter">02.</span> Definición de vehículo jurídico (SAS)</li>
                            <li className="text-[10px] text-slate-400"><span className="text-amber-400 font-bold tracking-tighter">03.</span> Libro contable auxiliar cifrado</li>
                        </ul>
                    </div>

                    <div className="p-6 bg-blue-500/5 border border-white/5 rounded-3xl flex flex-col items-center text-center justify-center">
                        <Landmark className="w-10 h-10 text-slate-500 mb-2 opacity-30" />
                        <p className="text-[9px] text-slate-500 uppercase tracking-widest font-black leading-tight">
                            Status Cambiario:<br/>
                            <span className="text-emerald-500">LISTO PARA MONETIZAR</span>
                        </p>
                    </div>
                </div>
            </div>

            <div className="mt-8 pt-8 border-t border-white/5 flex flex-wrap gap-4 justify-center">
                <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10">
                    <Scale className="w-3 h-3 text-slate-500" />
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">DIAN CIIU 6201</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10">
                    <Scale className="w-3 h-3 text-slate-500" />
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">DIAN CIIU 7210</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10">
                    <FileCheck className="w-3 h-3 text-slate-500" />
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Contador Certificado</span>
                </div>
            </div>
        </div>
    );
};

export default BankingJustification;
