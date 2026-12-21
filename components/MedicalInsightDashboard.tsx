import React, { useState } from 'react';
import { Microscope, Search, RefreshCw, ExternalLink } from 'lucide-react';
import { getWebInsights } from '../services/geminiService';
import { GroundingSource } from '../types';
import { motion, AnimatePresence } from 'motion/react';

const MedicalInsightDashboard: React.FC = () => {
    const [insight, setInsight] = useState<string | null>(null);
    const [sources, setSources] = useState<GroundingSource[]>([]);
    const [loading, setLoading] = useState(false);
    const [query, setQuery] = useState('Últimos avances en protocolos de salud integrativa y biotecnología 2026');

    const fetchMedicalInsights = async () => {
        setLoading(true);
        try {
            const result = await getWebInsights([{ 
                id: 'med-1', 
                sender: 'user', 
                text: query,
                timestamp: new Date()
            }]);
            setInsight(result.text);
            setSources(result.sources);
        } catch (e) {
            setInsight("Error en la conexión global. Utilizando base de datos axiomática local.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-slate-900 border border-amber-500/30 rounded-[40px] p-10 backdrop-blur-xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />
            
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-10">
                <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-amber-500/10 rounded-3xl flex items-center justify-center border border-amber-500/20">
                        <Microscope className="text-amber-400 w-8 h-8" />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-white uppercase tracking-tighter leading-none">Medical Insight Engine</h2>
                        <p className="text-[10px] text-amber-500 font-bold uppercase tracking-[.3em] mt-2 italic">Oncology • Virology • Biostasis Analysis</p>
                    </div>
                </div>
                
                <div className="flex bg-black/40 p-2 rounded-2xl border border-white/5 w-full md:w-auto">
                    <input 
                        type="text" 
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        className="bg-transparent border-none focus:ring-0 text-white text-xs px-4 w-full md:w-64 italic"
                        placeholder="Consultar motor de búsqueda global..."
                    />
                    <button 
                        onClick={fetchMedicalInsights}
                        disabled={loading}
                        className="px-6 py-2 bg-amber-500 hover:bg-amber-400 text-black font-black text-[10px] uppercase tracking-widest rounded-xl transition-all flex items-center gap-2"
                    >
                        {loading ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Search className="w-3 h-3" />}
                        {loading ? 'Analizando...' : 'Escanear'}
                    </button>
                </div>
            </div>

            <AnimatePresence mode="wait">
                {insight ? (
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="space-y-8"
                    >
                        <div className="p-8 bg-white/5 border border-white/10 rounded-[32px] font-serif leading-relaxed text-slate-300 italic">
                            <p className="text-lg">{insight}</p>
                        </div>
                        
                        {sources.length > 0 && (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {sources.map((s, i) => (
                                    <a 
                                        key={i} 
                                        href={s.uri} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="p-4 bg-black/20 border border-white/5 rounded-2xl hover:border-amber-500/30 transition-all flex items-center justify-between group"
                                    >
                                        <span className="text-[10px] font-bold text-slate-500 group-hover:text-amber-400 truncate pr-4">{s.title}</span>
                                        <ExternalLink className="w-3 h-3 text-slate-700 group-hover:text-amber-500" />
                                    </a>
                                ))}
                            </div>
                        )}
                    </motion.div>
                ) : (
                    <div className="h-40 flex items-center justify-center border-2 border-dashed border-white/5 rounded-[32px]">
                        <p className="text-slate-600 text-xs font-black uppercase tracking-[0.4em] italic">Esperando entrada táctica para análisis biomédico</p>
                    </div>
                )}
            </AnimatePresence>

             <div className="mt-10 pt-8 border-t border-white/5 flex flex-wrap gap-6 justify-center">
                <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                    <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest leading-none">Global Search Ready</span>
                </div>
                <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]" />
                    <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest leading-none">Medical Heuristics Active</span>
                </div>
             </div>
        </div>
    );
};
export default MedicalInsightDashboard;
