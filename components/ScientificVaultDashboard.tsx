
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Beaker, ScrollText, Database, FlaskConical, Atom, ShieldAlert, CheckCircle2, ChevronRight, Binary } from 'lucide-react';
import { ScientificFormula, ChemicalReport, ScientificVaultState } from '../types';
import { getScientificFormulas, getChemicalReports, getScientificVaultState } from '../services/scientificVaultService';
import AncestralRitual from './AncestralRitual';
import { Ghost } from 'lucide-react';

const ScientificVaultDashboard: React.FC = () => {
    const [formulas, setFormulas] = useState<ScientificFormula[]>([]);
    const [reports, setReports] = useState<ChemicalReport[]>([]);
    const [state, setState] = useState<ScientificVaultState | null>(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'formulas' | 'reports'>('formulas');
    const [selectedItem, setSelectedItem] = useState<string | null>(null);

    // Ritual States
    const [ritualOpen, setRitualOpen] = useState(false);
    const [ritualTarget, setRitualTarget] = useState<ScientificFormula | null>(null);

    const loadData = async () => {
        setLoading(true);
        try {
            const [f, r, s] = await Promise.all([
                getScientificFormulas(),
                getChemicalReports(),
                getScientificVaultState()
            ]);
            setFormulas(f);
            setReports(r);
            setState(s);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleAction = (formula: ScientificFormula) => {
        if (formula.ancestralPermission !== 'Granted' && formula.ancestralPermission !== 'Not-Required') {
            setRitualTarget(formula);
            setRitualOpen(true);
        } else {
            alert(`Transferring ${formula.title} to secure production node... Gratitude acknowledged.`);
        }
    };

    const confirmRitual = () => {
        if (ritualTarget) {
            setFormulas(prev => prev.map(f => f.id === ritualTarget.id ? { ...f, ancestralPermission: 'Granted' } : f));
            setRitualOpen(false);
            setRitualTarget(null);
        }
    };

    if (loading) return (
        <div className="p-12 text-center">
            <div className="inline-block animate-spin mb-4">
                <FlaskConical className="w-8 h-8 text-indigo-500" />
            </div>
            <p className="text-[10px] text-slate-500 uppercase tracking-[0.4em] font-medium">Decrypting Scientific Core...</p>
        </div>
    );

    return (
        <div className="bg-[#0f172a] border border-blue-500/20 rounded-[40px] p-8 md:p-12 shadow-2xl relative overflow-hidden">
            {/* Background Atmosphere */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 mb-12 relative z-10">
                <div>
                    <h2 className="text-4xl font-light text-white flex items-center gap-4">
                        <Database className="text-indigo-400 w-10 h-10" />
                        LuminaX <span className="font-bold">Intellectual Vault</span>
                    </h2>
                    <p className="text-xs text-slate-400 mt-2 font-medium uppercase tracking-[0.2em]">
                        Propiedad Intelectual, Fórmulas y Reportes Científicos
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full lg:w-auto">
                    <div className="bg-white/5 border border-white/5 rounded-2xl p-4 text-center">
                        <span className="block text-[8px] text-slate-500 font-bold uppercase tracking-widest mb-1">Formulas</span>
                        <span className="text-xl font-bold text-white">{state?.totalFormulaCount}</span>
                    </div>
                    <div className="bg-white/5 border border-white/5 rounded-2xl p-4 text-center">
                        <span className="block text-[8px] text-slate-500 font-bold uppercase tracking-widest mb-1">Research Threads</span>
                        <span className="text-xl font-bold text-white">{state?.activeResearchThreads}</span>
                    </div>
                    <div className="bg-white/5 border border-white/5 rounded-2xl p-4 text-center">
                        <span className="block text-[8px] text-slate-500 font-bold uppercase tracking-widest mb-1">Patent Alignment</span>
                        <span className="text-xl font-bold text-indigo-400">{state?.globalPatentAlignment}%</span>
                    </div>
                    <div className="bg-white/5 border border-white/5 rounded-2xl p-4 text-center">
                        <span className="block text-[8px] text-slate-500 font-bold uppercase tracking-widest mb-1">Last Audit</span>
                        <span className="text-[10px] font-bold text-slate-300">Today</span>
                    </div>
                </div>
            </div>

            {/* Tab Navigation */}
            <div className="flex gap-4 mb-8 p-1.5 bg-slate-900/50 rounded-2xl border border-white/5 w-fit">
                <button 
                    onClick={() => setActiveTab('formulas')}
                    className={`px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all flex items-center gap-2 ${
                        activeTab === 'formulas' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-slate-500 hover:text-white'
                    }`}
                >
                    <Beaker className="w-4 h-4" />
                    Fórmulas & Recetas
                </button>
                <button 
                    onClick={() => setActiveTab('reports')}
                    className={`px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all flex items-center gap-2 ${
                        activeTab === 'reports' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-slate-500 hover:text-white'
                    }`}
                >
                    <ScrollText className="w-4 h-4" />
                    Informes Químicos
                </button>
            </div>

            {/* Search/Filter Placeholder */}
            <div className="mb-8 relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Atom className="w-4 h-4 text-slate-500" />
                </div>
                <input 
                    type="text" 
                    placeholder="Search the Neural Library..."
                    className="w-full bg-slate-900/40 border border-white/5 rounded-2xl py-4 pl-12 pr-6 text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all font-mono"
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence mode="wait">
                    {activeTab === 'formulas' ? (
                        formulas.map((formula) => (
                            <motion.div 
                                key={formula.id}
                                layout
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="bg-slate-900/30 border border-white/5 rounded-3xl p-6 hover:border-indigo-500/30 transition-all group overflow-hidden relative cursor-pointer"
                                onClick={() => setSelectedItem(selectedItem === formula.id ? null : formula.id)}
                            >
                                <div className="flex justify-between items-start mb-6">
                                    <div className={`p-3 rounded-2xl ${
                                        formula.complexity === 'Omega' ? 'bg-indigo-500/10 text-indigo-400' :
                                        formula.complexity === 'Gamma' ? 'bg-violet-500/10 text-violet-400' : 'bg-blue-500/10 text-blue-400'
                                    }`}>
                                        <FlaskConical className="w-6 h-6" />
                                    </div>
                                    <span className="px-3 py-1 bg-white/5 rounded-full text-[9px] font-black uppercase tracking-widest text-slate-400">
                                        {formula.securityLevel}
                                    </span>
                                </div>

                                <h4 className="text-lg font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">{formula.title}</h4>
                                <div className="flex items-center gap-2 mb-4">
                                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{formula.category}</span>
                                    <span className="w-1 h-1 bg-slate-700 rounded-full"></span>
                                    <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest">{formula.complexity} Complexity</span>
                                </div>

                                <div className="flex items-center justify-between mt-6 pt-6 border-t border-white/5">
                                    <div className="flex items-center gap-2">
                                        {formula.ancestralPermission === 'Granted' ? (
                                            <div className="flex items-center gap-1.5 px-2 py-0.5 bg-emerald-500/10 rounded-md border border-emerald-500/20">
                                                <Ghost className="w-2.5 h-2.5 text-emerald-400" />
                                                <span className="text-[8px] font-black text-emerald-400 uppercase tracking-widest">Protected</span>
                                            </div>
                                        ) : formula.ancestralPermission === 'Pending' ? (
                                            <div className="flex items-center gap-1.5 px-2 py-0.5 bg-amber-500/10 rounded-md border border-amber-500/20">
                                                <Ghost className="w-2.5 h-2.5 text-amber-400" />
                                                <span className="text-[8px] font-black text-amber-400 uppercase tracking-widest">Ritual Required</span>
                                            </div>
                                        ) : null}
                                        <CheckCircle2 className="w-3 h-3 text-indigo-400" />
                                        <span className="text-[10px] font-bold text-white">{formula.aiVerificationScore}% AI Score</span>
                                    </div>
                                    <span className="text-[10px] text-emerald-500 font-black uppercase tracking-widest border border-emerald-500/30 px-2 py-0.5 rounded-md">Verified Node</span>
                                </div>

                                <button 
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleAction(formula);
                                    }}
                                    className={`mt-4 w-full py-2.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 ${
                                        formula.ancestralPermission === 'Granted' || formula.ancestralPermission === 'Not-Required'
                                        ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 hover:bg-indigo-600 hover:text-white'
                                        : 'bg-amber-600/20 text-amber-500 border border-amber-500/30 hover:bg-amber-600 hover:text-white'
                                    }`}
                                >
                                    {formula.ancestralPermission === 'Granted' || formula.ancestralPermission === 'Not-Required' ? 'Authorize Production' : 'Solicitar Permiso Ancestral'}
                                </button>

                                {selectedItem === formula.id && (
                                    <motion.div 
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        className="mt-6 pt-6 border-t border-white/5"
                                    >
                                        <div className="mb-4">
                                            <span className="block text-[8px] text-slate-500 font-bold uppercase tracking-widest mb-2">Legal Origin & Justification</span>
                                            <p className="text-[10px] text-indigo-300 font-medium leading-relaxed bg-indigo-500/5 p-3 rounded-xl border border-indigo-500/10">
                                                {formula.originJustification}
                                            </p>
                                        </div>
                                        <div className="mb-4">
                                            <span className="block text-[8px] text-slate-500 font-bold uppercase tracking-widest mb-2">Primary Components</span>
                                            <div className="flex flex-wrap gap-2">
                                                {formula.ingredients.map((ing, i) => (
                                                    <span key={i} className="px-2 py-1 bg-white/5 rounded-lg text-[9px] text-slate-300 font-medium">{ing}</span>
                                                ))}
                                            </div>
                                        </div>
                                        <div>
                                            <span className="block text-[8px] text-slate-500 font-bold uppercase tracking-widest mb-2">Neural Vector Apps</span>
                                            <div className="flex flex-wrap gap-2">
                                                {formula.potentialApplications.map((app, i) => (
                                                    <span key={i} className="px-2 py-1 bg-indigo-500/10 rounded-lg text-[9px] text-indigo-300 font-medium">{app}</span>
                                                ))}
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </motion.div>
                        ))
                    ) : (
                        reports.map((report) => (
                            <motion.div 
                                key={report.id}
                                layout
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="bg-slate-900/30 border border-white/5 rounded-3xl p-6 hover:border-indigo-500/30 transition-all group cursor-pointer"
                                onClick={() => setSelectedItem(selectedItem === report.id ? null : report.id)}
                            >
                                <div className="flex justify-between items-start mb-6">
                                    <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-400">
                                        <ScrollText className="w-6 h-6" />
                                    </div>
                                    <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                                        report.riskAssessment === 'Hazardous' ? 'bg-rose-500/20 text-rose-400' : 
                                        report.riskAssessment === 'Moderate' ? 'bg-amber-500/20 text-amber-400' : 'bg-emerald-500/20 text-emerald-400'
                                    }`}>
                                        {report.riskAssessment} Risk
                                    </span>
                                </div>

                                <h4 className="text-lg font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">{report.studyName}</h4>
                                <p className="text-xs text-slate-400 line-clamp-2 mb-4 italic">"{report.summary}"</p>

                                <div className="flex items-center justify-between mt-6 pt-6 border-t border-white/5">
                                    <div className="flex flex-col">
                                        <span className="text-[8px] text-slate-500 font-bold uppercase tracking-widest">Purity Matrix</span>
                                        <span className="text-sm font-bold text-white">{report.purityLevel}%</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-[10px] text-emerald-500 font-black uppercase tracking-widest border border-emerald-500/30 px-2 py-0.5 rounded-md">Ledger Match</span>
                                    </div>
                                </div>

                                {selectedItem === report.id && (
                                    <motion.div 
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        className="mt-6 pt-6 border-t border-white/5"
                                    >
                                        <div className="bg-black/20 p-4 rounded-xl border border-white/5 mb-4">
                                            <div className="flex items-center gap-2 mb-2">
                                                <ShieldAlert className="w-3 h-3 text-indigo-400" />
                                                <span className="text-[8px] text-slate-500 font-bold uppercase tracking-widest">Internal Verification Hash</span>
                                            </div>
                                            <p className="text-[9px] text-slate-500 font-mono break-all">{report.attachmentFingerprint}</p>
                                        </div>
                                        <button className="w-full bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-bold uppercase tracking-widest h-10 rounded-xl transition-all flex items-center justify-center gap-2">
                                            <Binary className="w-3 h-3" />
                                            View Full Lab Report
                                            <ChevronRight className="w-3 h-3" />
                                        </button>
                                    </motion.div>
                                )}
                            </motion.div>
                        ))
                    )}
                </AnimatePresence>
            </div>

            <div className="mt-12 p-8 bg-indigo-500/5 border border-indigo-500/20 rounded-[32px] flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
                        <FlaskConical className="text-white w-8 h-8" />
                    </div>
                    <div>
                        <h4 className="text-white font-bold text-lg">AI-Driven Recipe Predictor</h4>
                        <p className="text-xs text-slate-400 max-w-md">Our models automatically categorize incoming chemical reports and cross-reference them with existing formulas to prevent redundant research.</p>
                    </div>
                </div>
                <button className="px-8 py-4 bg-white text-slate-900 text-xs font-black uppercase tracking-widest rounded-2xl hover:bg-indigo-50 transition-all shadow-xl shadow-white/10">
                    Ingest New Formula
                </button>
            </div>

            <AncestralRitual 
                isOpen={ritualOpen}
                onClose={() => setRitualOpen(false)}
                onPermissionGranted={confirmRitual}
                assetName={ritualTarget?.title || ''}
            />
        </div>
    );
};

export default ScientificVaultDashboard;
