import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CodeAuditReport } from '../types';
import { auditCode } from '../services/softwareAuditService';
import Icon from './Icon';

const SoftwareAuditDashboard: React.FC = () => {
    const [code, setCode] = useState<string>('');
    const [language, setLanguage] = useState<'python' | 'javascript' | 'typescript'>('javascript');
    const [report, setReport] = useState<CodeAuditReport | null>(null);
    const [isAuditing, setIsAuditing] = useState(false);

    const handleAudit = async () => {
        if (!code.trim()) return;
        setIsAuditing(true);
        try {
            const result = await auditCode(code, language);
            setReport(result);
        } catch (error) {
            console.error(error);
        } finally {
            setIsAuditing(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="bg-black/40 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
                <div className="flex flex-col md:flex-row justify-between gap-6">
                    <div>
                        <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                            <Icon name="code" className="text-blue-400" />
                            Poder de Auditoría: Lumina QA
                        </h2>
                        <p className="text-gray-400 text-sm mt-1">Garantiza estándares PEP 8, PEP 257 y ES6+ en tiempo real. Victoria total.</p>
                    </div>
                    <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
                        {(['python', 'javascript', 'typescript'] as const).map(lang => (
                            <button
                                key={lang}
                                onClick={() => setLanguage(lang)}
                                className={`px-4 py-1.5 rounded-lg text-[10px] uppercase font-mono tracking-widest transition-all ${language === lang ? 'bg-blue-600 text-white' : 'text-gray-500 hover:text-gray-300'}`}
                            >
                                {lang}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Input Section */}
                <div className="bg-black/40 border border-white/10 rounded-3xl p-6 flex flex-col">
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                        <Icon name="terminal" className="text-gray-400 w-5 h-5" />
                        Código Fuente ({language.toUpperCase()})
                    </h3>
                    <textarea 
                        className="flex-1 min-h-[300px] bg-white/5 border border-white/10 rounded-2xl p-4 text-mono text-sm text-gray-300 focus:outline-none focus:border-blue-500/50 transition-all resize-none"
                        placeholder={`Pega aquí tu código ${language} para auditar...`}
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                    />
                    <button 
                        onClick={handleAudit}
                        disabled={isAuditing || !code.trim()}
                        className={`mt-4 w-full py-3 rounded-2xl font-bold tracking-widest uppercase text-xs transition-all ${isAuditing ? 'bg-gray-800 text-gray-500' : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/20'}`}
                    >
                        {isAuditing ? 'Ejecutando Auditoría Forense...' : 'Ejecutar Forensic Audit'}
                    </button>
                </div>

                {/* Report Section */}
                <div className="bg-black/40 border border-white/10 rounded-3xl p-6 relative overflow-hidden">
                    <AnimatePresence mode="wait">
                        {!report ? (
                            <motion.div 
                                key="placeholder"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="h-full flex flex-col items-center justify-center text-center space-y-4 py-20"
                            >
                                <Icon name="shield-check" className="w-16 h-16 text-gray-800 opacity-20" />
                                <p className="text-gray-600 text-sm max-w-xs">Esperando carga de código para iniciar análisis estático multidimensional.</p>
                            </motion.div>
                        ) : (
                            <motion.div 
                                key="report"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="space-y-6"
                            >
                                <div className="flex justify-between items-end">
                                    <div className="flex-1">
                                        <p className="text-[10px] text-blue-400 uppercase font-mono tracking-widest">Resumen de Hallazgos</p>
                                        <h4 className="text-2xl font-bold text-white">{report.errorCount} Errores Detectados</h4>
                                        <div className="mt-2 w-full max-w-[200px] bg-white/5 h-1.5 rounded-full overflow-hidden border border-white/5">
                                            <motion.div 
                                                initial={{ width: 0 }}
                                                animate={{ width: `${report.complianceScore}%` }}
                                                className={`h-full ${report.complianceScore > 80 ? 'bg-emerald-500' : report.complianceScore > 50 ? 'bg-yellow-500' : 'bg-red-500'}`}
                                            />
                                        </div>
                                        <p className="text-[10px] text-gray-500 mt-1 font-mono">Cumplimiento PEP8: {report.complianceScore}%</p>
                                    </div>
                                    <div className={`px-4 py-1 rounded-full border text-[10px] font-bold uppercase ${report.criticality === 'Clean' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : report.criticality === 'Minor' ? 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400' : 'bg-red-500/10 border-red-500/30 text-red-400'}`}>
                                        Criticidad: {report.criticality}
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <p className="text-[10px] text-gray-500 uppercase font-mono tracking-widest">Tabla de Observaciones</p>
                                    <div className="bg-white/5 rounded-2xl border border-white/5 overflow-hidden">
                                        <table className="w-full text-left text-xs">
                                            <thead>
                                                <tr className="border-b border-white/5 bg-white/5">
                                                    <th className="px-4 py-2 text-gray-500 font-medium">Línea</th>
                                                    <th className="px-4 py-2 text-gray-500 font-medium">Observación Técnica</th>
                                                    <th className="px-4 py-2 text-gray-500 font-medium text-right">Severidad</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {report.observations.map((obs, idx) => (
                                                    <tr key={idx} className="border-b border-white/5 last:border-0">
                                                        <td className="px-4 py-3 font-mono text-gray-400">{obs.line}</td>
                                                        <td className="px-4 py-3 text-gray-300">{obs.observation}</td>
                                                        <td className="px-4 py-3 text-right">
                                                            <span className={`text-[8px] uppercase px-1.5 py-0.5 rounded ${obs.severity === 'high' ? 'bg-red-500/20 text-red-400' : obs.severity === 'medium' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-blue-500/20 text-blue-400'}`}>
                                                                {obs.severity}
                                                            </span>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex justify-between items-center">
                                        <p className="text-[10px] text-gray-500 uppercase font-mono tracking-widest">Bloque de Código Optimizado</p>
                                        <button 
                                            onClick={() => navigator.clipboard.writeText(report.optimizedCode)}
                                            className="text-[10px] text-blue-400 hover:text-blue-300 flex items-center gap-1"
                                        >
                                            <Icon name="copy" className="w-3 h-3" /> Copiar Commit
                                        </button>
                                    </div>
                                    <pre className="bg-black rounded-2xl p-4 border border-white/5 text-xs text-emerald-500/80 font-mono overflow-x-auto">
                                        {report.optimizedCode}
                                    </pre>
                                </div>
                                <p className="text-[9px] text-gray-700 text-center uppercase tracking-widest">Auditoría finalizada • {new Date(report.timestamp).toLocaleTimeString()}</p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default SoftwareAuditDashboard;
