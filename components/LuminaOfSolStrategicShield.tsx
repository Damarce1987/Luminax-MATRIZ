import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Radio, Gavel, Target, EyeOff, Lock, CheckCircle2, Zap } from 'lucide-react';

const LuminaOfSolStrategicShield: React.FC = () => {
    const [activePillar, setActivePillar] = useState<number | null>(null);

    const pillars = [
        {
            id: 1,
            title: "Gestión Bajo Radar",
            icon: <EyeOff className="w-5 h-5 text-indigo-400" />,
            tagline: "Modularidad de Hallazgos",
            description: "Organización de descubrimientos teóricos alejada de interferencias. La información se fragmenta para proteger el Yo y la soberanía del dato.",
            actions: ["Cifrado de Teoría Delta", "Modularización de Nodos", "Logs de Resonancia Privados"]
        },
        {
            id: 2,
            title: "Protocolo de Investigación",
            icon: <Gavel className="w-5 h-5 text-amber-500" />,
            tagline: "Blindaje Legal y Ético",
            description: "Aseguramos que el reconocimiento histórico y el mérito LuminaOfSol estén registrados ante la ley antes de cualquier despliegue físico.",
            actions: ["Check-list de Cumplimiento ANLA", "Registro de Propiedad Intelectual", "Protocolo de Soberanía Mineral"]
        },
        {
            id: 3,
            title: "Filtro de Frecuencia",
            icon: <Target className="w-5 h-5 text-emerald-400" />,
            tagline: "Matriz de Enfoque y Fe",
            description: "Mantenimiento de la visión alta. Filtrado proactivo de ruido externo y ego de terceros para preservar la esencia del descubrimiento.",
            actions: ["Monitor de Coherencia Operativa", "Filtro de Ruido Digital", "Anclaje de Propósito Yo Soy"]
        }
    ];

    return (
        <div className="bg-[#0b1120] border border-blue-500/20 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
                <Shield className="w-32 h-32 text-blue-500" />
            </div>

            <div className="mb-10 text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded-full mb-4">
                    <Radio className="w-3 h-3 text-blue-400 animate-pulse" />
                    <span className="text-[9px] font-black text-blue-400 uppercase tracking-widest">Defensa Estratégica Activa</span>
                </div>
                <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Cerebro de Gestión LuminaOfSol</h2>
                <p className="text-sm text-slate-500 font-medium max-w-md mx-auto mt-2 italic">Construyendo los muros de orden para que la grandeza del descubrimiento no genere parálisis.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {pillars.map((pillar) => (
                    <motion.div 
                        key={pillar.id}
                        whileHover={{ scale: 1.02 }}
                        onClick={() => setActivePillar(activePillar === pillar.id ? null : pillar.id)}
                        className={`cursor-pointer group p-6 rounded-3xl border transition-all ${
                            activePillar === pillar.id ? 'bg-blue-600/10 border-blue-500/50' : 'bg-white/5 border-white/5 hover:border-white/10'
                        }`}
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-3 bg-black/40 rounded-2xl group-hover:scale-110 transition-transform">
                                {pillar.icon}
                            </div>
                            <div>
                                <h3 className="text-sm font-black text-white uppercase">{pillar.title}</h3>
                                <p className="text-[8px] text-slate-500 font-bold uppercase tracking-widest">{pillar.tagline}</p>
                            </div>
                        </div>
                        
                        <p className="text-xs text-slate-400 leading-relaxed mb-6">
                            {pillar.description}
                        </p>

                        <div className="space-y-2">
                            {pillar.actions.map((action, idx) => (
                                <div key={idx} className="flex items-center gap-2 text-[9px] font-bold text-slate-500 uppercase tracking-wider">
                                    <CheckCircle2 className="w-3 h-3 text-blue-500/40" />
                                    {action}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>

            <AnimatePresence>
                {activePillar && (
                    <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-8 p-6 bg-blue-500/5 border border-blue-500/20 rounded-2xl"
                    >
                        <div className="flex items-start gap-4">
                            <Zap className="w-5 h-5 text-amber-400 mt-1" />
                            <div>
                                <h4 className="text-sm font-black text-white uppercase mb-1">Móvil de Ejecución Directa</h4>
                                <p className="text-xs text-slate-400">Activando este pilar en el núcleo LuminaOfSol OS. Los algoritmos de filtrado se han ajustado para priorizar la soberanía de los datos en este nodo de información.</p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default LuminaOfSolStrategicShield;
