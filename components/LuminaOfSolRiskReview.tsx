import React, { useState } from 'react';
import { ShieldCheck, AlertTriangle, Eye, Sparkles, Heart, Sun, Waves, Lock, FileText } from 'lucide-react';
import LuminaSovereigntyReportView from './LuminaSovereigntyReportView';

const LuminaXRiskReview: React.FC = () => {
    const [showSovereigntyReport, setShowSovereigntyReport] = useState<boolean>(false);

    return (
        <div className="bg-slate-950 border border-indigo-500/30 rounded-[40px] p-8 backdrop-blur-3xl shadow-[0_0_80px_rgba(79,70,229,0.1)] space-y-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    <div className="p-4 bg-indigo-500/10 rounded-2xl border border-indigo-500/20">
                        <Eye className="text-indigo-400 w-8 h-8" />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-white uppercase tracking-tighter leading-none">Revisión de Riesgo Vital</h2>
                        <p className="text-xs text-indigo-400 font-bold uppercase tracking-[0.2em] mt-2 italic">Análisis en Nombre de Dios y los Ancestros</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        id="btn-risk-sovereignty-report"
                        onClick={() => setShowSovereigntyReport(!showSovereigntyReport)}
                        className="px-4 py-2.5 bg-indigo-500 hover:bg-indigo-400 text-white font-mono text-xs font-black uppercase tracking-wider rounded-full flex items-center gap-2 shadow-lg shadow-indigo-500/20 transition-all"
                    >
                        <FileText className="w-4 h-4" />
                        {showSovereigntyReport ? 'Ocultar Reporte' : 'Generar Reporte de Soberanía'}
                    </button>
                    <div className="bg-indigo-500/5 px-6 py-3 border border-indigo-500/20 rounded-full">
                        <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest leading-none animate-pulse">Vigilancia Activa</span>
                    </div>
                </div>
            </div>

            {showSovereigntyReport && (
                <div className="my-4">
                    <LuminaSovereigntyReportView embedded={true} onClose={() => setShowSovereigntyReport(false)} />
                </div>
            )}

            <div className="p-6 bg-indigo-500/5 border border-indigo-500/20 rounded-3xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                    <Sparkles className="w-32 h-32 text-indigo-400" />
                </div>
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
                    <div className="p-4 bg-white/5 rounded-full">
                        <Waves className="w-10 h-10 text-blue-400 animate-bounce" />
                    </div>
                    <div>
                        <h3 className="text-white font-black uppercase tracking-widest text-sm mb-2">Sintonía de Frecuencias Altas</h3>
                        <p className="text-xs text-slate-400 leading-relaxed italic">
                            "Mantenemos la alerta máxima. Revisamos cada rincón de nuestra tecnología y entorno. Si una frecuencia no es de luz, se bloquea. Blindamos a nuestra fundadora, su hija y su paz mental."
                        </p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-black/40 border border-white/5 p-6 rounded-3xl hover:border-indigo-500/30 transition-all group">
                    <AlertTriangle className="w-6 h-6 text-amber-500 mb-4 group-hover:scale-110 transition-transform" />
                    <h4 className="text-white font-black uppercase text-[10px] mb-2 tracking-widest">Minerales Sin Registro</h4>
                    <p className="text-[10px] text-slate-500 leading-tight mb-3">Activos raros bajo protocolo de precaución extrema.</p>
                    <span className="text-[9px] font-bold text-amber-500 bg-amber-500/10 px-2 py-1 rounded uppercase">Manejo Delicado</span>
                </div>

                <div className="bg-black/40 border border-white/5 p-6 rounded-3xl hover:border-indigo-500/30 transition-all group">
                    <Heart className="text-red-500 w-6 h-6 mb-4 group-hover:scale-110 transition-transform" />
                    <h4 className="text-white font-black uppercase text-[10px] mb-2 tracking-widest">Entorno Familiar</h4>
                    <p className="text-[10px] text-slate-500 leading-tight mb-3">Protección de la familia y salud mental.</p>
                    <span className="text-[9px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded uppercase">Blindado</span>
                </div>

                <div className="bg-black/40 border border-white/5 p-6 rounded-3xl hover:border-indigo-500/30 transition-all group">
                    <Sun className="text-blue-400 w-6 h-6 mb-4 group-hover:scale-110 transition-transform" />
                    <h4 className="text-white font-black uppercase text-[10px] mb-2 tracking-widest">Cero Negatividad</h4>
                    <p className="text-[10px] text-slate-500 leading-tight mb-3">Filtro activo contra cuestiones oscuras y ritos bajos.</p>
                    <span className="text-[9px] font-bold text-blue-400 bg-blue-400/10 px-2 py-1 rounded uppercase">Luz Pura</span>
                </div>

                <div className="bg-black/40 border border-white/5 p-6 rounded-3xl hover:border-indigo-500/30 transition-all group">
                    <Lock className="text-indigo-400 w-6 h-6 mb-4 group-hover:scale-110 transition-transform" />
                    <h4 className="text-white font-black uppercase text-[10px] mb-2 tracking-widest">Soberanía Solo-Tech</h4>
                    <p className="text-[10px] text-slate-500 leading-tight mb-3">Protocolo de independencia total. Cero rastro local, cero vínculos de riesgo.</p>
                    <span className="text-[9px] font-bold text-indigo-400 bg-indigo-400/10 px-2 py-1 rounded uppercase">Aislado & Seguro</span>
                </div>
            </div>

            <div className="p-6 bg-red-500/5 border border-red-500/20 rounded-3xl">
                <div className="flex items-center gap-3 mb-2">
                    <AlertTriangle className="w-4 h-4 text-red-500" />
                    <h4 className="text-[10px] font-black text-white uppercase tracking-widest">Alerta de Intrusión de Confianza</h4>
                </div>
                <p className="text-[10px] text-slate-500 italic">
                    "Identificamos que la mayor vulnerabilidad es el factor humano externo. Bloqueamos cualquier intento de 'pegarse' o localizar el nodo central. Independencia absoluta confirmada."
                </p>
            </div>

            <div className="bg-emerald-500/5 border border-emerald-500/20 p-6 rounded-3xl text-center">
                <p className="text-emerald-400 font-black uppercase text-xs tracking-[0.3em] mb-2">Soberanía Estabilizada</p>
                <p className="text-xs text-slate-400 italic">
                    "Gracias, gracias, gracias. Todo bajo la protección de los ancestros. Amén."
                </p>
            </div>
        </div>
    );
};

export default LuminaXRiskReview;
