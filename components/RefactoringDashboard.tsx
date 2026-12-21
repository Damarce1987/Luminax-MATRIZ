import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CodeRefactorReport, CodeIntegrityReport } from '../types';
import { refactorCode, scanCodeIntegrity } from '../services/softwareAuditService';
import { optimizeDatabase, OptimizationResult } from '../services/DatabaseOptimizationService';
import { cleanupOldLogs } from '../services/InternalAuditService';
import Icon from './Icon';

const RefactoringDashboard: React.FC = () => {
    const [code, setCode] = useState<string>('');
    const [language, setLanguage] = useState<'python' | 'javascript' | 'typescript'>('javascript');
    const [report, setReport] = useState<CodeRefactorReport | null>(null);
    const [isRefactoring, setIsRefactoring] = useState(false);
    
    // Integrity States
    const [isScanningIntegrity, setIsScanningIntegrity] = useState(false);
    const [integrityReport, setIntegrityReport] = useState<CodeIntegrityReport | null>(null);
    
    // DB Optimization States
    const [isOptimizing, setIsOptimizing] = useState(false);
    const [optimizationResults, setOptimizationResults] = useState<OptimizationResult[] | null>(null);
    const [cleanupCount, setCleanupCount] = useState<number | null>(null);

    const handleRefactor = async () => {
        if (!code.trim()) return;
        setIsRefactoring(true);
        try {
            const result = await refactorCode(code, language);
            setReport(result);
        } catch (error) {
            console.error(error);
        } finally {
            setIsRefactoring(false);
        }
    };

    const runMaintenance = async () => {
        setIsOptimizing(true);
        try {
            const results = await optimizeDatabase();
            const logsDeleted = await cleanupOldLogs(30);
            setOptimizationResults(results);
            setCleanupCount(logsDeleted);
        } catch (error) {
            console.error("Maintenance Error:", error);
        } finally {
            setIsOptimizing(false);
        }
    };

    const handleIntegrityScan = async () => {
        setIsScanningIntegrity(true);
        try {
            const result = await scanCodeIntegrity();
            setIntegrityReport(result);
        } catch (error) {
            console.error("Integrity Scan Error:", error);
        } finally {
            setIsScanningIntegrity(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="bg-black/40 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
                <div className="flex flex-col md:flex-row justify-between gap-6">
                    <div>
                        <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                            <Icon name="wrench" className="text-blue-400" />
                            Optimización Estructural y Mantenimiento
                        </h2>
                        <p className="text-gray-400 text-sm mt-1">Refactorización de código e integridad de datos forenses en tiempo real.</p>
                    </div>
                    <div className="flex gap-4">
                        <button 
                            onClick={handleIntegrityScan}
                            disabled={isScanningIntegrity}
                            className={`px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all flex items-center gap-2 ${isScanningIntegrity ? 'bg-gray-800 text-gray-500' : 'bg-blue-600/20 text-blue-400 border border-blue-500/30 hover:bg-blue-600/30'}`}
                        >
                            <Icon name="shield-check" className={isScanningIntegrity ? 'animate-pulse' : ''} />
                            {isScanningIntegrity ? 'Escaneando...' : 'Reporte Integridad de Código'}
                        </button>
                        <button 
                            onClick={runMaintenance}
                            disabled={isOptimizing}
                            className={`px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all flex items-center gap-2 ${isOptimizing ? 'bg-gray-800 text-gray-500' : 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-600/30'}`}
                        >
                            <Icon name="zap" className={isOptimizing ? 'animate-spin' : ''} />
                            {isOptimizing ? 'Limpiando...' : 'Limpieza de Base de Datos'}
                        </button>
                    </div>
                </div>
            </div>

            {optimizationResults && (
                <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-4"
                >
                    <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-4">
                        <p className="text-[10px] text-emerald-400 uppercase font-mono tracking-widest mb-1">Logs de Auditoría</p>
                        <p className="text-2xl font-bold text-white">{cleanupCount} <span className="text-xs font-normal text-gray-500">eliminados</span></p>
                    </div>
                    {optimizationResults.map((res, i) => (
                        <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-4">
                            <p className="text-[10px] text-gray-400 uppercase font-mono tracking-widest mb-1">{res.collection}</p>
                            <div className="flex justify-between items-end">
                                <p className="text-2xl font-bold text-white">{res.itemsFixed + res.itemsDeleted}</p>
                                <span className={`text-[8px] font-bold px-2 py-0.5 rounded-full ${res.status === 'SUCCESS' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                                    {res.status}
                                </span>
                            </div>
                        </div>
                    ))}
                </motion.div>
            )}

            {integrityReport && (
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-black/60 border border-blue-500/30 rounded-3xl p-6 backdrop-blur-2xl shadow-2xl shadow-blue-900/20"
                >
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <p className="text-[10px] text-blue-400 uppercase font-mono tracking-[0.2em] mb-1">Audit Log: Quantum Integrity</p>
                            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                <Icon name="activity" className="text-blue-500" />
                                Análisis de Cuellos de Botella y Complejidad
                            </h3>
                        </div>
                        <button 
                            onClick={() => setIntegrityReport(null)}
                            className="text-gray-500 hover:text-white transition-colors"
                        >
                            <Icon name="x" />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="space-y-4">
                            <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest border-l-2 border-red-500 pl-3">Puntos de Fricción Identificados</h4>
                            <div className="space-y-3">
                                {integrityReport.complexityHotspots.map((hotspot, idx) => (
                                    <div key={idx} className="bg-white/5 border border-white/10 p-4 rounded-2xl group hover:border-blue-500/30 transition-all">
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="text-xs font-bold text-blue-300 font-mono">{hotspot.area}</span>
                                            <span className={`text-[8px] font-bold px-2 py-0.5 rounded-full uppercase ${
                                                hotspot.severity === 'high' ? 'bg-red-500/20 text-red-400' : 
                                                hotspot.severity === 'medium' ? 'bg-orange-500/20 text-orange-400' : 
                                                'bg-blue-500/20 text-blue-400'
                                            }`}>
                                                {hotspot.severity}
                                            </span>
                                        </div>
                                        <p className="text-xs text-gray-400 leading-relaxed">{hotspot.issue}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest border-l-2 border-emerald-500 pl-3">Rutas de Refactorización Sugeridas</h4>
                            <div className="space-y-3">
                                {integrityReport.refactorPathways.map((path, idx) => (
                                    <div key={idx} className="bg-emerald-500/5 border border-emerald-500/10 p-4 rounded-2xl group hover:border-emerald-500/30 transition-all">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center">
                                                <Icon name="arrow-right" className="text-emerald-500 w-4 h-4" />
                                            </div>
                                            <p className="text-xs font-bold text-white leading-tight">{path.pathway}</p>
                                        </div>
                                        <p className="text-[11px] text-gray-400 pl-11">{path.benefit}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-black/40 border border-white/10 rounded-3xl p-6 flex flex-col">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                            <Icon name="code" className="text-gray-400 w-5 h-5" />
                            Código a Refactorizar
                        </h3>
                        <div className="flex bg-white/5 p-1 rounded-lg border border-white/10 scale-75 origin-right">
                            {(['python', 'javascript', 'typescript'] as const).map(lang => (
                                <button
                                    key={lang}
                                    onClick={() => setLanguage(lang)}
                                    className={`px-3 py-1 rounded-md text-[8px] font-mono uppercase tracking-widest transition-all ${language === lang ? 'bg-blue-600 text-white' : 'text-gray-500 hover:text-gray-300'}`}
                                >
                                    {lang}
                                </button>
                            ))}
                        </div>
                    </div>
                    <textarea 
                        className="flex-1 min-h-[350px] bg-white/5 border border-white/10 rounded-2xl p-4 text-mono text-sm text-gray-300 focus:outline-none focus:border-blue-500/50 transition-all resize-none"
                        placeholder={`Pega aquí tu código ${language} redundante o complejo...`}
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                    />
                    <button 
                        onClick={handleRefactor}
                        disabled={isRefactoring || !code.trim()}
                        className={`mt-4 w-full py-3 rounded-2xl font-bold tracking-widest uppercase text-xs transition-all ${isRefactoring ? 'bg-gray-800 text-gray-500' : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/40'}`}
                    >
                        {isRefactoring ? 'Refactorizando...' : 'Ejecutar Cirugía Reconstructiva'}
                    </button>
                </div>

                <div className="bg-black/40 border border-white/10 rounded-3xl p-6 min-h-[450px]">
                    <AnimatePresence mode="wait">
                        {!report ? (
                            <motion.div 
                                key="placeholder"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="h-full flex flex-col items-center justify-center text-center space-y-4 py-20"
                            >
                                <Icon name="scissors" className="w-16 h-16 text-gray-800 opacity-20" />
                                <p className="text-gray-600 text-sm max-w-xs">El Arquitecto está listo para eliminar la redundancia y simplificar tu arquitectura.</p>
                            </motion.div>
                        ) : (
                            <motion.div 
                                key="report"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="space-y-6"
                            >
                                <div className="flex justify-between items-end">
                                    <div className="flex-1">
                                        <p className="text-[10px] text-blue-400 uppercase font-mono tracking-widest">Informe de Refactorización</p>
                                        <h4 className="text-2xl font-bold text-white">Ahorro del {report.savingsPercentage}%</h4>
                                        <div className="mt-2 w-full max-w-[200px] bg-white/5 h-1.5 rounded-full overflow-hidden border border-white/5">
                                            <motion.div 
                                                initial={{ width: 0 }}
                                                animate={{ width: `${report.savingsPercentage}%` }}
                                                className="h-full bg-emerald-500"
                                            />
                                        </div>
                                        <p className="text-[10px] text-gray-500 mt-1 font-mono">De {report.originalLines} a {report.refactoredLines} líneas.</p>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <p className="text-[10px] text-gray-500 uppercase font-mono tracking-widest">Mejoras Aplicadas</p>
                                    <div className="space-y-2">
                                        {report.improvements.map((imp, idx) => (
                                            <div key={idx} className="flex gap-3 items-start text-xs text-gray-300 bg-white/5 p-3 rounded-xl border border-white/5">
                                                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1 flex-shrink-0" />
                                                {imp}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex justify-between items-center">
                                        <p className="text-[10px] text-gray-500 uppercase font-mono tracking-widest">Código Refactorizado (Limpio)</p>
                                        <button 
                                            onClick={() => navigator.clipboard.writeText(report.refactoredCode)}
                                            className="text-[10px] text-blue-400 hover:text-blue-300 flex items-center gap-1"
                                        >
                                            <Icon name="copy" className="w-3 h-3" /> Copiar
                                        </button>
                                    </div>
                                    <pre className="bg-black rounded-2xl p-4 border border-white/5 text-xs text-emerald-400/80 font-mono overflow-auto max-h-[200px]">
                                        {report.refactoredCode}
                                    </pre>
                                </div>

                                <p className="text-[9px] text-gray-700 text-center uppercase tracking-widest">Arquitectura optimizada • {new Date(report.timestamp).toLocaleTimeString()}</p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default RefactoringDashboard;
