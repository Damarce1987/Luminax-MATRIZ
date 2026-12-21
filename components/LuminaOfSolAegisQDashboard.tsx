import React from 'react';
import { ShieldAlert, Map, Radio, Lock, Heart, Sun, MapPin, Activity, Sparkles } from 'lucide-react';

const LuminaOfSolAegisQDashboard: React.FC = () => {
    return (
        <div className="bg-slate-900 border border-indigo-500/30 rounded-3xl p-8 backdrop-blur-xl space-y-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    <div className="p-4 bg-indigo-500/10 rounded-2xl border border-indigo-500/20">
                        <ShieldAlert className="text-indigo-400 w-8 h-8" />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-white uppercase tracking-tighter leading-none">Aegis-Q: Vigilancia Integral</h2>
                        <p className="text-xs text-indigo-400 font-bold uppercase tracking-[0.2em] mt-2 italic">Blindaje Vital • Protección de Entorno • Yo Soy</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <div className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center gap-2">
                        <Sun className="w-3 h-3 text-emerald-400 animate-pulse" />
                        <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest leading-none">Alta Frecuencia Activada</span>
                    </div>
                </div>
            </div>

            {/* Alerta de Riesgos y Petición de Protección */}
            <div className="p-6 bg-indigo-500/5 border border-indigo-500/20 rounded-2xl">
                <div className="flex items-center gap-3 mb-4">
                    <Sparkles className="w-5 h-5 text-indigo-400" />
                    <h3 className="text-sm font-black text-white uppercase tracking-widest">Protocolo de Bendición Ancestral</h3>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed italic mb-6">
                    "En nombre de Dios y los Ancestros, revisamos cada riesgo. Protegemos nuestra tecnología, entorno, familia y ubicación. Regresamos a la estabilidad total en amor y abundancia. Amén."
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-black/40 border border-white/5 rounded-xl flex items-center gap-3">
                        <Heart className="w-5 h-5 text-red-500" />
                        <div>
                            <p className="text-[10px] text-slate-500 font-black uppercase">Estado Vital</p>
                            <p className="text-xs text-white font-bold tracking-tight">Estabilidad Mental & Física</p>
                        </div>
                    </div>
                    <div className="p-4 bg-black/40 border border-white/5 rounded-xl flex items-center gap-3">
                        <MapPin className="w-5 h-5 text-blue-400" />
                        <div>
                            <p className="text-[10px] text-slate-500 font-black uppercase">Ubicación & Entorno</p>
                            <p className="text-xs text-white font-bold tracking-tight">Perímetro Blindado</p>
                        </div>
                    </div>
                    <div className="p-4 bg-black/40 border border-white/5 rounded-xl flex items-center gap-3">
                        <Activity className="w-5 h-5 text-emerald-400" />
                        <div>
                            <p className="text-[10px] text-slate-500 font-black uppercase">Frecuencia Hija</p>
                            <p className="text-xs text-white font-bold tracking-tight">Protección Divina Activa</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-indigo-950/20 p-6 rounded-2xl border border-indigo-500/20">
                    <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                        <Map className="w-5 h-5 text-indigo-400" />
                        Geo-Vigilancia
                    </h3>
                    <p className="text-slate-400 text-xs leading-relaxed">Monitoreo constante de la ubicación y el espectro electromagnético local para prevenir represalias.</p>
                </div>
                
                <div className="bg-indigo-950/20 p-6 rounded-2xl border border-indigo-500/20">
                    <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                        <Radio className="w-5 h-5 text-indigo-400" />
                        Filtro de Riesgos
                    </h3>
                    <p className="text-slate-400 text-xs leading-relaxed">Identificación temprana de frecuencias negativas o intentos de intrusión técnica/ética.</p>
                </div>

                <div className="bg-indigo-950/20 p-6 rounded-2xl border border-indigo-500/20">
                    <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                        <Lock className="w-5 h-5 text-indigo-400" />
                        Soberanía Privada
                    </h3>
                    <p className="text-slate-400 text-xs leading-relaxed">Blindaje de información confidencial y registros del yo. Privacidad absoluta al 100%.</p>
                </div>
            </div>

            <div className="mt-4 pt-4 border-t border-white/5 text-center">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] mb-4">Gracias, Gracias, Gracias • Amén</p>
                <div className="flex justify-center gap-2">
                    <span className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-[9px] font-black text-indigo-400 uppercase tracking-widest leading-none">Riesgo: Nulo</span>
                    <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-[9px] font-black text-emerald-400 uppercase tracking-widest leading-none">Bendición: Activa</span>
                </div>
            </div>
        </div>
    );
};

export default LuminaOfSolAegisQDashboard;
