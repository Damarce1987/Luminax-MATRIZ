import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Truck, Zap, Activity, Thermometer, Wind, ShieldCheck, EyeOff, Radio, AlertTriangle, Layers, Rocket, Code, Database, Server, CheckCircle2, ShieldEllipsis, Fingerprint, TrendingUp, Sparkles, Brain, Workflow, Infinity, Heart, Globe, UserCheck, MessageSquareCode } from 'lucide-react';
import { calculateOptimalRoute } from '../services/geophysics/geoLogisticsService';
import { get_dogger_bank_telemetry } from '../services/analytics/businessDataService';

const GeoLogisticsDashboard: React.FC = () => {
    const [route, setRoute] = useState<any>(null);
    const [calculating, setCalculating] = useState(false);
    const [telemetry, setTelemetry] = useState<any>(null);
    const [shadowMode, setShadowMode] = useState(true);

    useEffect(() => {
        const fetchTelemetry = async () => {
            const data = await get_dogger_bank_telemetry();
            setTelemetry(data);
        };
        fetchTelemetry();
    }, []);

    const handleCalculate = async () => {
        setCalculating(true);
        const result = await calculateOptimalRoute('Barranquilla', 'Bogotá');
        setRoute(result);
        setCalculating(false);
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Optimal':
            case 'Stable':
            case 'High Yield':
                return 'text-emerald-400';
            default:
                return 'text-amber-400';
        }
    };

    return (
        <div className="bg-slate-900/50 border border-white/10 rounded-[2.5rem] p-8 backdrop-blur-xl">
            <div className="flex flex-col lg:flex-row gap-8">
                <div className="flex-1">
                    <h2 className="text-3xl font-black text-white flex items-center gap-4 mb-8 uppercase tracking-tighter">
                        <Layers className="text-amber-400 w-8 h-8" />
                        LuminaOfSol Aetheris Paleo-Tech
                    </h2>
                    
                    <div className="grid grid-cols-1 gap-6">
                        <button 
                            onClick={handleCalculate}
                            disabled={calculating}
                            className="p-8 bg-amber-500/10 border border-amber-500/20 rounded-3xl hover:bg-amber-500/20 transition-all text-left group"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-white font-black uppercase tracking-widest text-sm mb-1">Análisis de Mapeo Paleo-Tecnológico</h3>
                                    <p className="text-slate-400 text-[10px] uppercase font-bold tracking-widest italic">Sitios Arqueológicos → Inferencia de Resonancia</p>
                                </div>
                                <Activity className={`w-5 h-5 text-amber-400 ${calculating ? 'animate-pulse' : ''}`} />
                            </div>
                            {calculating ? (
                                <div className="space-y-2">
                                    <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                                        <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 2 }} className="h-full bg-amber-500" />
                                    </div>
                                    <p className="text-[10px] text-amber-300 font-mono italic">Decodificando firmas arqueológicas...</p>
                                </div>
                            ) : (
                                <p className="text-xs text-slate-500 leading-relaxed">Activa el motor de procesamiento geoespacial.</p>
                            )}
                        </button>
                        
                        {route && (
                            <motion.div 
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="p-8 bg-emerald-500/5 rounded-3xl border border-emerald-500/20"
                            >
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="p-2 bg-emerald-500/20 rounded-xl">
                                        <Zap className="w-4 h-4 text-emerald-400" />
                                    </div>
                                    <h4 className="text-emerald-400 font-black uppercase tracking-[0.2em] text-xs">Resultados de Ruta</h4>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-4 bg-black/40 rounded-2xl border border-white/5">
                                        <p className="text-[8px] text-slate-500 uppercase font-black mb-1">Status</p>
                                        <p className="text-xs text-white font-mono">{route.status}</p>
                                    </div>
                                    <div className="p-4 bg-black/40 rounded-2xl border border-white/5">
                                        <p className="text-[8px] text-slate-500 uppercase font-black mb-1">Eco-Impact</p>
                                        <p className="text-xs text-emerald-400 font-black">{(route.impactScore * 100).toFixed(1)}%</p>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </div>

                    {telemetry?.complianceMatrix && (
                        <div className="mt-8 p-8 bg-emerald-500/10 border border-emerald-500/20 rounded-[2.5rem] relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-8 opacity-5">
                                <CheckCircle2 className="w-32 h-32 text-emerald-400" />
                            </div>
                            <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-6">
                                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                                    <h4 className="text-xs font-black text-white uppercase tracking-[0.2em]">Matriz de Cumplimiento Neural</h4>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="p-4 bg-black/40 rounded-2xl border border-white/5">
                                        <p className="text-[8px] text-slate-500 uppercase font-black mb-1">Privacidad Ética</p>
                                        <p className="text-[10px] text-white font-bold">{telemetry.complianceMatrix.standard}</p>
                                    </div>
                                    <div className="p-4 bg-black/40 rounded-2xl border border-white/5">
                                        <p className="text-[8px] text-slate-500 uppercase font-black mb-1">Sistema de Auditoría</p>
                                        <p className="text-[10px] text-white font-bold">{telemetry.complianceMatrix.audit}</p>
                                    </div>
                                    <div className="p-4 bg-black/40 rounded-2xl border border-white/5">
                                        <p className="text-[8px] text-slate-500 uppercase font-black mb-1">Sensores Perovskita</p>
                                        <p className="text-[10px] text-emerald-400 font-black">{telemetry.complianceMatrix.perovskiteStatus}</p>
                                    </div>
                                    <div className="p-4 bg-black/40 rounded-2xl border border-white/5">
                                        <p className="text-[8px] text-slate-500 uppercase font-black mb-1">Enlace Fiscal</p>
                                        <p className="text-[10px] text-indigo-400 font-black">{telemetry.complianceMatrix.fiscalLink}</p>
                                    </div>
                                </div>

                                {telemetry.stockResilience && (
                                    <div className="mt-6 p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex items-center gap-2">
                                                <Zap className="w-3.5 h-3.5 text-emerald-400" />
                                                <h5 className="text-[10px] font-black text-white uppercase tracking-widest">Resiliencia de Stock</h5>
                                            </div>
                                            <span className="text-[10px] font-mono text-emerald-400">{telemetry.stockResilience.status}</span>
                                        </div>
                                        <div className="grid grid-cols-3 gap-4">
                                            <div>
                                                <p className="text-[7px] text-slate-500 uppercase font-black mb-1">Days of Supply</p>
                                                <p className="text-[9px] text-white font-bold">{telemetry.stockResilience.daysOfSupply}d</p>
                                            </div>
                                            <div>
                                                <p className="text-[7px] text-slate-500 uppercase font-black mb-1">Lead Time</p>
                                                <p className="text-[9px] text-white font-bold">{telemetry.stockResilience.leadTime}d</p>
                                            </div>
                                            <div>
                                                <p className="text-[7px] text-slate-500 uppercase font-black mb-1">Algoritmo</p>
                                                <p className="text-[9px] text-indigo-400 font-black">Predictive</p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {telemetry?.transparencyLedger && (
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-8 p-6 bg-white/5 border border-white/10 rounded-[2rem] backdrop-blur-md"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                                    <h4 className="text-[10px] font-black text-white uppercase tracking-[0.2em]">Libro de Transparencia Tecnológica</h4>
                                </div>
                                <span className="text-[8px] font-black text-emerald-400 uppercase tracking-widest px-2 py-1 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
                                    Integridad Verificada
                                </span>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {Object.entries(telemetry.transparencyLedger).map(([key, value]) => (
                                    <div key={key} className="p-3 bg-black/20 rounded-xl border border-white/5">
                                        <p className="text-[7px] text-slate-500 uppercase font-black mb-1">{key.replace(/([A-Z])/g, ' $1')}</p>
                                        <p className="text-[9px] text-white font-bold truncate">{value as string}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {telemetry?.anomalies && (
                        <div className="mt-8 space-y-4">
                            <h4 className="text-[10px] font-black text-rose-500 uppercase tracking-[0.2em]">Detección de Anomalías de Terceros</h4>
                            <div className="grid grid-cols-1 gap-3">
                                {telemetry.anomalies.map((anomaly: any, idx: number) => (
                                    <div key={idx} className="p-4 bg-black/40 border border-rose-500/20 rounded-2xl flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <AlertTriangle className="w-4 h-4 text-rose-400" />
                                            <div>
                                                <p className="text-[9px] text-white font-black uppercase">{anomaly.source}</p>
                                                <p className="text-[8px] text-slate-500">{anomaly.type}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[9px] text-emerald-400 font-bold">{anomaly.reportStatus}</p>
                                            <p className="text-[8px] text-slate-500">Impacto: {anomaly.impact}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {telemetry?.paleoTechArrays && (
                        <div className="mt-8 p-8 bg-gradient-to-br from-amber-500/10 to-white/5 border border-amber-500/20 rounded-[2.5rem] relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-8 opacity-5">
                                <Database className="w-32 h-32 text-amber-400" />
                            </div>
                            <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-6">
                                    <Layers className="w-5 h-5 text-amber-400" />
                                    <h4 className="text-xs font-black text-white uppercase tracking-[0.2em]">Array Paleo-Tecnológico</h4>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    {telemetry.paleoTechArrays.map((item: any) => (
                                        <div key={item.id} className="p-4 bg-black/40 rounded-2xl border border-white/5">
                                            <p className="text-[8px] text-amber-400 uppercase font-black mb-1">{item.site}</p>
                                            <p className="text-[10px] text-white font-bold">{item.type}</p>
                                            <p className="text-[8px] text-slate-500 mt-2 italic">{item.function}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {telemetry?.bioElectricMapping && (
                        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-8 bg-indigo-500/10 border border-indigo-500/20 rounded-[2.5rem]">
                                <div className="flex items-center gap-3 mb-6">
                                    <Zap className="w-5 h-5 text-indigo-400" />
                                    <h4 className="text-xs font-black text-white uppercase tracking-widest">Mapeo Bio-Eléctrico</h4>
                                </div>
                                <div className="space-y-3">
                                    {Object.entries(telemetry.bioElectricMapping).map(([key, value]) => (
                                        <div key={key} className="flex justify-between p-3 bg-black/40 rounded-xl border border-white/5">
                                            <span className="text-[8px] text-slate-500 uppercase font-black">{key.replace(/([A-Z])/g, ' $1')}</span>
                                            <span className="text-[9px] text-slate-300 font-bold">{value as string}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem]">
                                <div className="flex items-center gap-3 mb-6">
                                    <Brain className="w-5 h-5 text-emerald-400" />
                                    <h4 className="text-xs font-black text-white uppercase tracking-widest">Simulación de Resonancia</h4>
                                </div>
                                <div className="space-y-4">
                                    {Object.entries(telemetry.resonantSimulations).map(([key, value]) => (
                                        <div key={key} className="flex flex-col gap-1">
                                            <span className="text-[8px] text-slate-500 uppercase font-black">{key.replace(/([A-Z])/g, ' $1')}</span>
                                            <div className="h-1 bg-black/40 rounded-full overflow-hidden">
                                                <motion.div initial={{width: 0}} animate={{width: "100%"}} className="h-full bg-emerald-400" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {telemetry?.sovereignShield && (
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-8 p-8 bg-indigo-500/10 border border-indigo-500/20 rounded-[2.5rem] relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-5">
                                <ShieldCheck className="w-32 h-32 text-indigo-400" />
                            </div>
                            <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-6">
                                    <ShieldCheck className="w-5 h-5 text-indigo-400" />
                                    <h4 className="text-xs font-black text-white uppercase tracking-[0.2em]">Escudo de Soberanía Operativa TerraLumina</h4>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {Object.entries(telemetry.sovereignShield).filter(([key]) => key !== 'status').map(([key, value]) => (
                                        <div key={key} className="p-4 bg-black/40 rounded-2xl border border-white/5 backdrop-blur-sm group hover:bg-emerald-500/10 transition-colors">
                                            <p className="text-[8px] text-slate-500 uppercase font-black mb-1 tracking-widest">{key.replace(/([A-Z])/g, ' $1')}</p>
                                            <p className="text-[10px] text-white font-bold leading-tight uppercase">{value as string}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between">
                                    <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Estado de Privacidad Ética</span>
                                    <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 text-[8px] font-black rounded-full uppercase tracking-widest animate-pulse">
                                        {telemetry.sovereignShield.status}
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {telemetry?.infrastructure && (
                        <motion.div 
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4"
                        >
                            <div className="p-6 bg-black/40 border border-white/5 rounded-3xl group hover:border-indigo-500/30 transition-all">
                                <div className="flex items-center gap-3 mb-3">
                                    <Layers className="w-4 h-4 text-indigo-400" />
                                    <h5 className="text-[10px] font-black text-white uppercase tracking-widest">Stack Tecnológico</h5>
                                </div>
                                <p className="text-[10px] text-slate-400 font-mono leading-tight">{telemetry.infrastructure.stack}</p>
                            </div>
                            <div className="p-6 bg-black/40 border border-white/5 rounded-3xl group hover:border-indigo-500/30 transition-all">
                                <div className="flex items-center gap-3 mb-3">
                                    <Server className="w-4 h-4 text-indigo-400" />
                                    <h5 className="text-[10px] font-black text-white uppercase tracking-widest">Bus de Eventos</h5>
                                </div>
                                <p className="text-[10px] text-slate-400 font-mono leading-tight">{telemetry.infrastructure.bus}</p>
                            </div>
                            <div className="p-6 bg-black/40 border border-white/5 rounded-3xl group hover:border-indigo-500/30 transition-all">
                                <div className="flex items-center gap-3 mb-3">
                                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                                    <h5 className="text-[10px] font-black text-white uppercase tracking-widest">Seguridad Zero-Trust</h5>
                                </div>
                                <p className="text-[10px] text-slate-400 font-mono leading-tight">{telemetry.infrastructure.security}</p>
                            </div>
                        </motion.div>
                    )}

                    {telemetry?.roadmap && (
                        <div className="mt-8 space-y-4">
                            <div className="flex items-center gap-3 mb-4">
                                <Rocket className="w-5 h-5 text-indigo-400" />
                                <h3 className="text-sm font-black text-white uppercase tracking-[0.2em]">Hoja de Ruta: TerraLumina Echo</h3>
                            </div>
                            <div className="space-y-3">
                                {telemetry.roadmap.map((item: any, idx: number) => (
                                    <div key={idx} className="flex items-center gap-4 group">
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-black border transition-all ${
                                            item.status === 'Done' ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400' :
                                            item.status === 'Active' ? 'bg-indigo-500/20 border-indigo-500/40 text-indigo-400 animate-pulse' :
                                            'bg-white/5 border-white/10 text-slate-500'
                                        }`}>
                                            {item.step}
                                        </div>
                                        <div className="flex-1 p-4 bg-white/5 rounded-2xl border border-white/5 group-hover:bg-white/10 transition-all flex items-center justify-between">
                                            <span className={`text-[10px] font-bold uppercase tracking-tight ${item.status === 'Done' ? 'text-slate-400 line-through' : 'text-white'}`}>
                                                {item.task}
                                            </span>
                                            <span className={`text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest ${
                                                item.status === 'Done' ? 'bg-emerald-500/10 text-emerald-400' :
                                                item.status === 'Active' ? 'bg-indigo-500/10 text-indigo-400' :
                                                'bg-slate-500/10 text-slate-500'
                                            }`}>
                                                {item.status}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {telemetry?.hybridThreats && (
                        <div className="mt-8 space-y-4">
                            <div className="flex items-center justify-between">
                                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Monitoreo de Amenazas Híbridas</h4>
                                <div className="flex gap-2">
                                    <div className="flex items-center gap-2 px-4 py-2 rounded-xl border bg-emerald-500/20 border-emerald-500/30 text-emerald-400">
                                        <Zap className="w-3.5 h-3.5 animate-pulse" />
                                        <span className="text-[10px] font-black uppercase tracking-widest">Liquidación {"<"} 72h Activa</span>
                                    </div>
                                    <div className="flex items-center gap-2 px-4 py-2 rounded-xl border bg-indigo-500/20 border-indigo-500/30 text-indigo-400">
                                        <MessageSquareCode className="w-3.5 h-3.5 animate-pulse" />
                                        <span className="text-[10px] font-black uppercase tracking-widest">Zero-Knowledge Processing Activo</span>
                                    </div>
                                    <button 
                                        onClick={() => setShadowMode(!shadowMode)}
                                        className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all ${
                                            shadowMode 
                                                ? 'bg-rose-500/20 border-rose-500/30 text-rose-400' 
                                                : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'
                                        }`}
                                    >
                                        <EyeOff className={`w-3.5 h-3.5 ${shadowMode ? 'animate-pulse' : ''}`} />
                                        <span className="text-[10px] font-black uppercase tracking-widest">Modo Silencio {shadowMode ? 'ON' : 'OFF'}</span>
                                    </button>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {telemetry.hybridThreats.map((threat: any, idx: number) => (
                                    <motion.div 
                                        key={idx}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        className="p-4 bg-black/40 border border-white/5 rounded-2xl flex items-center justify-between group overflow-hidden relative"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className={`p-2 rounded-xl ${threat.status === 'Secure' ? 'bg-emerald-500/10' : 'bg-amber-500/10'}`}>
                                                {threat.type === 'Guerra Híbrida' ? <Radio className="w-4 h-4 text-indigo-400" /> : <AlertTriangle className="w-4 h-4 text-orange-400" />}
                                            </div>
                                            <div>
                                                <p className="text-[10px] text-white font-black uppercase tracking-tighter">{threat.type}</p>
                                                <p className="text-[8px] text-slate-500 italic">{threat.detection}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className={`text-[10px] font-black uppercase ${threat.status === 'Secure' ? 'text-emerald-400' : 'text-amber-400'}`}>
                                                {threat.status}
                                            </p>
                                            <p className="text-[8px] text-slate-500 font-mono tracking-tighter">Riesgo: {threat.risk}</p>
                                        </div>
                                        {threat.status === 'Blocked' && (
                                            <div className="absolute inset-0 bg-rose-500/5 pointer-events-none" />
                                        )}
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <div className="lg:w-1/2">
                    <div className="bg-black/40 border border-white/5 rounded-[2rem] p-8 h-full">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-lg font-black text-white uppercase tracking-tighter">Telemetría de Frecuencia</h3>
                            <div className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                <span className="text-[8px] font-black text-emerald-400 uppercase tracking-widest">Global Echo</span>
                            </div>
                        </div>

                        {telemetry ? (
                            <div className="space-y-4">
                                {telemetry.sensors.map((sensor: any) => (
                                    <div key={sensor.id} className="p-4 bg-white/5 rounded-2xl border border-white/5 group hover:bg-white/10 transition-colors">
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="flex items-center gap-3">
                                                {sensor.type.includes('Conductividad') && <Database className="w-4 h-4 text-amber-400" />}
                                                {sensor.type.includes('Ionosférico') && <Zap className="w-4 h-4 text-sky-400" />}
                                                {sensor.type.includes('Resonancia') && <Activity className="w-4 h-4 text-indigo-400" />}
                                                <span className="text-[10px] font-black text-white uppercase tracking-widest">{sensor.type}</span>
                                            </div>
                                            <span className={`text-[10px] font-bold font-mono ${getStatusColor(sensor.status)}`}>
                                                {sensor.value} {sensor.unit}
                                            </span>
                                        </div>
                                        <p className="text-[9px] text-slate-500 italic leading-relaxed">{sensor.detail}</p>
                                    </div>
                                ))}
                                <div className="pt-6 border-t border-white/5">
                                    <div className="flex justify-between items-end">
                                        <div>
                                            <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">Eficiencia Operativa</p>
                                            <p className="text-3xl font-black text-white">{telemetry.efficiency}%</p>
                                        </div>
                                        <p className="text-[10px] text-slate-500 font-mono uppercase tracking-widest">Sinc: {new Date(telemetry.lastSync).toLocaleTimeString()}</p>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="h-full flex items-center justify-center py-12">
                                <Activity className="w-8 h-8 text-slate-700 animate-spin" />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GeoLogisticsDashboard;
