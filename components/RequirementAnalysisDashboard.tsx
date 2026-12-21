import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RequirementAnalysis } from '../types';
import { analyzeRequirements } from '../services/softwareAuditService';
import Icon from './Icon';

const RequirementAnalysisDashboard: React.FC = () => {
    const [description, setDescription] = useState<string>('');
    const [stakeholders, setStakeholders] = useState<string>('');
    const [analysis, setAnalysis] = useState<RequirementAnalysis | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    const handleAnalyze = async () => {
        if (!description.trim()) return;
        setIsAnalyzing(true);
        try {
            const result = await analyzeRequirements(description, stakeholders);
            setAnalysis(result);
        } catch (error) {
            console.error(error);
        } finally {
            setIsAnalyzing(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="bg-black/40 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
                <div className="flex flex-col md:flex-row justify-between gap-6">
                    <div>
                        <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                            <Icon name="news" className="text-emerald-400" />
                            ART-Lumina: Analizador de Requerimientos
                        </h2>
                        <p className="text-gray-400 text-sm mt-1">Transformando necesidades de negocio en especificaciones técnicas de alta precisión.</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-black/40 border border-white/10 rounded-3xl p-6 flex flex-col space-y-4">
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
                            <Icon name="send" className="text-emerald-400 w-5 h-5" />
                            Definición del Requerimiento
                        </h3>
                        <textarea 
                            className="w-full min-h-[150px] bg-white/5 border border-white/10 rounded-2xl p-4 text-mono text-sm text-gray-300 focus:outline-none focus:border-emerald-500/50 transition-all resize-none"
                            placeholder="Ej: Necesito un sistema de alertas para fluctuaciones de energía en Arabia Saudita..."
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
                            <Icon name="userCheck" className="text-emerald-400 w-5 h-5" />
                            Stakeholders Involucrados
                        </h3>
                        <input 
                            type="text"
                            className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-mono text-sm text-gray-300 focus:outline-none focus:border-emerald-500/50 transition-all"
                            placeholder="Ej: Equipo de Operaciones, Gobierno Regional, Inversores..."
                            value={stakeholders}
                            onChange={(e) => setStakeholders(e.target.value)}
                        />
                    </div>
                    <button 
                        onClick={handleAnalyze}
                        disabled={isAnalyzing || !description.trim()}
                        className={`w-full py-4 rounded-2xl font-bold tracking-widest uppercase text-xs transition-all ${isAnalyzing ? 'bg-gray-800 text-gray-500' : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-900/40'}`}
                    >
                        {isAnalyzing ? 'Procesando Algoritmo ART...' : 'Ejecutar Análisis ART-Lumina'}
                    </button>
                </div>

                <div className="bg-black/40 border border-white/10 rounded-3xl p-6 min-h-[450px]">
                    <AnimatePresence mode="wait">
                        {!analysis ? (
                            <motion.div 
                                key="placeholder"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="h-full flex flex-col items-center justify-center text-center space-y-4 py-20"
                            >
                                <Icon name="chart" className="w-16 h-16 text-gray-800 opacity-20" />
                                <p className="text-gray-600 text-sm max-w-xs">Esperando requerimiento para iniciar desglose técnico y hoja de ruta.</p>
                            </motion.div>
                        ) : (
                            <motion.div 
                                key="analysis"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="space-y-6 h-full overflow-y-auto pr-2 custom-scrollbar"
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-2xl p-4">
                                        <p className="text-[10px] text-emerald-400 uppercase font-mono tracking-widest mb-2">User Stories</p>
                                        <div className="space-y-2">
                                            {analysis.userStories.map(us => (
                                                <div key={us.id} className="text-[11px] text-gray-300">
                                                    <span className="text-emerald-500 font-bold">{us.role}:</span> {us.action} <span className="text-gray-500 font-italic">para {us.benefit}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="bg-blue-500/5 border border-blue-500/20 rounded-2xl p-4">
                                        <p className="text-[10px] text-blue-400 uppercase font-mono tracking-widest mb-2">Tech Stack</p>
                                        <div className="flex flex-wrap gap-2">
                                            {analysis.techStack.map((tech) => (
                                                <span key={tech} className="px-2 py-1 bg-white/5 rounded-lg text-[9px] text-gray-400 border border-white/5">{tech}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4 p-4 bg-white/5 border border-white/10 rounded-2xl">
                                    <h4 className="flex items-center gap-2 text-sm font-bold text-white uppercase tracking-wider">
                                        <Icon name="code" className="w-4 h-4 text-emerald-400" />
                                        Especificaciones Técnicas
                                    </h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <p className="text-[9px] text-gray-500 uppercase">Endpoints / API</p>
                                            <ul className="list-disc list-inside text-[11px] text-gray-300 space-y-1">
                                                {analysis.techSpecs.endpoints.map((e) => <li key={e}>{e}</li>)}
                                            </ul>
                                        </div>
                                        <div className="space-y-2">
                                            <p className="text-[9px] text-gray-500 uppercase">Modelos de Datos</p>
                                            <ul className="list-disc list-inside text-[11px] text-gray-300 space-y-1">
                                                {analysis.techSpecs.dataModels.map((m) => <li key={m}>{m}</li>)}
                                            </ul>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2 bg-yellow-500/5 border border-yellow-500/20 rounded-2xl p-4">
                                        <p className="text-[10px] text-yellow-400 uppercase font-mono tracking-widest">Matriz de Riesgos</p>
                                        {analysis.risks.map((r) => (
                                            <div key={r.risk} className="text-[10px] mb-2 last:mb-0">
                                                <p className="text-gray-200 font-bold">{r.area}: {r.risk}</p>
                                                <p className="text-gray-500 italic">Mitigación: {r.mitigation}</p>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="space-y-2 bg-purple-500/5 border border-purple-500/20 rounded-2xl p-4">
                                        <p className="text-[10px] text-purple-400 uppercase font-mono tracking-widest">Escalabilidad & Seguridad</p>
                                        <div className="space-y-2">
                                            <div className="flex flex-wrap gap-1">
                                                {analysis.securityProtocols.map((s) => <span key={s} className="text-[9px] text-emerald-400">#{s}</span>)}
                                            </div>
                                            <p className="text-[10px] text-gray-400 italic">"{analysis.scalabilityPlan}"</p>
                                        </div>
                                    </div>
                                </div>

                                <p className="text-[9px] text-gray-700 text-center uppercase tracking-widest">ART-Lumina Report • {new Date(analysis.timestamp).toLocaleTimeString()}</p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default RequirementAnalysisDashboard;
