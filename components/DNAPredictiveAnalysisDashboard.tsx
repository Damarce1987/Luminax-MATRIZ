import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Dna, Zap, Target } from 'lucide-react';
import { performFunctionalDNAAnalysis, DNAAnalysisResult } from '../services/dnaAnalysisService';

const DNAPredictiveAnalysisDashboard: React.FC = () => {
    const [result, setResult] = useState<DNAAnalysisResult | null>(null);
    const [analyzing, setAnalyzing] = useState(false);

    const handleAnalyze = async () => {
        setAnalyzing(true);
        const res = await performFunctionalDNAAnalysis('ATGC-TEDADN-SEQ-992');
        setResult(res);
        setAnalyzing(false);
    };

    return (
        <div className="bg-black border border-indigo-500/30 rounded-3xl p-8 backdrop-blur-xl">
            <h2 className="text-3xl font-black text-white flex items-center gap-4 mb-8">
                <Dna className="text-indigo-400 w-8 h-8" />
                Análisis Funcional TEDADN
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <button 
                    onClick={handleAnalyze}
                    disabled={analyzing}
                    className="p-6 bg-indigo-950/20 border border-indigo-500/30 rounded-2xl hover:bg-indigo-950/40 transition-colors text-left"
                >
                    <p className="text-white font-bold mb-2">Iniciar Secuenciación Funcional</p>
                    <p className="text-slate-400 text-sm">TEDADN-SEQ-992</p>
                    {analyzing && <p className="text-indigo-300 text-xs mt-2 italic font-mono">BioLLM analizando...</p>}
                </button>
                
                {result && (
                    <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
                        <p className="text-white font-bold mb-2 flex items-center gap-2"><Target className="w-4 h-4 text-indigo-400" /> Resultados del BioLLM</p>
                        <p className="text-sm text-slate-300 mb-2">{result.analysis}</p>
                        <p className="text-sm text-slate-400">Exactitud Predictiva Mineral: <span className="text-indigo-400 font-mono">{(result.predictiveAccuracy * 100).toFixed(1)}%</span></p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DNAPredictiveAnalysisDashboard;
