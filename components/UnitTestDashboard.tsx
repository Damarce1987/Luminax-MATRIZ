import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UnitTestSuite } from '../types';
import { generateUnitTests } from '../services/softwareAuditService';
import Icon from './Icon';

const UnitTestDashboard: React.FC = () => {
    const [code, setCode] = useState<string>('');
    const [language, setLanguage] = useState<'python' | 'javascript' | 'typescript'>('javascript');
    const [suite, setSuite] = useState<UnitTestSuite | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);

    const handleGenerate = async () => {
        if (!code.trim()) return;
        setIsGenerating(true);
        try {
            const result = await generateUnitTests(code, language);
            setSuite(result);
        } catch (error) {
            console.error(error);
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="bg-black/40 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
                <div className="flex flex-col md:flex-row justify-between gap-6">
                    <div>
                        <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                            <Icon name="test-tube" className="text-purple-400" />
                            Escudo de Calidad: Unit Tests
                        </h2>
                        <p className="text-gray-400 text-sm mt-1">Generación de pruebas unitarias para asegurar resultados correctos y robustez.</p>
                    </div>
                    <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
                        {(['python', 'javascript', 'typescript'] as const).map(lang => (
                            <button
                                key={lang}
                                onClick={() => setLanguage(lang)}
                                className={`px-4 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-widest transition-all ${language === lang ? 'bg-purple-600 text-white' : 'text-gray-500 hover:text-gray-300'}`}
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
                        <Icon name="code" className="text-gray-400 w-5 h-5" />
                        Código para Probar
                    </h3>
                    <textarea 
                        className="flex-1 min-h-[300px] bg-white/5 border border-white/10 rounded-2xl p-4 text-mono text-sm text-gray-300 focus:outline-none focus:border-purple-500/50 transition-all resize-none"
                        placeholder={`Pega aquí tu código ${language} para generar pruebas...`}
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                    />
                    <button 
                        onClick={handleGenerate}
                        disabled={isGenerating || !code.trim()}
                        className={`mt-4 w-full py-3 rounded-2xl font-bold tracking-widest uppercase text-xs transition-all ${isGenerating ? 'bg-gray-800 text-gray-500' : 'bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-900/20'}`}
                    >
                        {isGenerating ? 'Generando Suite de Pruebas...' : 'Generar Unit Tests (Vitest/PyTest)'}
                    </button>
                </div>

                {/* Test Suite Section */}
                <div className="bg-black/40 border border-white/10 rounded-3xl p-6 overflow-hidden min-h-[450px]">
                    <AnimatePresence mode="wait">
                        {!suite ? (
                            <motion.div 
                                key="placeholder"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="h-full flex flex-col items-center justify-center text-center space-y-4 py-20"
                            >
                                <Icon name="shield-check" className="w-16 h-16 text-gray-800 opacity-20" />
                                <p className="text-gray-600 text-sm max-w-xs">El oráculo está listo para predecir fallos y asegurar la integridad de tu código.</p>
                            </motion.div>
                        ) : (
                            <motion.div 
                                key="suite"
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="space-y-6"
                            >
                                <div className="flex justify-between items-center">
                                    <div>
                                        <p className="text-[10px] text-purple-400 uppercase font-mono tracking-widest">Suite de Pruebas Generada</p>
                                        <h4 className="text-xl font-bold text-white">{suite.testFramework} Framework</h4>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[10px] text-gray-500 uppercase font-mono">Cobertura Estimada</p>
                                        <p className="text-lg font-bold text-emerald-400">{suite.coverageEstimate}%</p>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <p className="text-[10px] text-gray-500 uppercase font-mono tracking-widest">Aseveraciones Clave (Assertions)</p>
                                    <div className="flex flex-wrap gap-2">
                                        {suite.assertions.map((assertion, idx) => (
                                            <span key={idx} className="text-[9px] px-2 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-300 rounded-md font-mono">
                                                {assertion}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex justify-between items-center">
                                        <p className="text-[10px] text-gray-500 uppercase font-mono tracking-widest">Código de Pruebas</p>
                                        <button 
                                            onClick={() => navigator.clipboard.writeText(suite.testCode)}
                                            className="text-[10px] text-purple-400 hover:text-purple-300 flex items-center gap-1"
                                        >
                                            <Icon name="copy" className="w-3 h-3" /> Copiar Tests
                                        </button>
                                    </div>
                                    <pre className="bg-black rounded-2xl p-4 border border-white/5 text-xs text-purple-400/90 font-mono overflow-auto max-h-[300px]">
                                        {suite.testCode}
                                    </pre>
                                </div>

                                <p className="text-[9px] text-gray-700 text-center uppercase tracking-widest">Suite validada • {new Date(suite.timestamp).toLocaleTimeString()}</p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default UnitTestDashboard;
