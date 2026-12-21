import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DueDiligenceFramework, Finding } from '../types';
import Icon from './Icon';
import { db, auth } from '../services/firebaseInit';
import { collection, addDoc, query, where, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { FirestoreErrorInfo, OperationType, handleFirestoreError } from '../services/firestoreErrorHandler';

const DueDiligenceDashboard: React.FC = () => {
    const [frameworks, setFrameworks] = useState<DueDiligenceFramework[]>([
        { jurisdiction: 'Saudi Arabia', status: 'In Progress', redFlags: 0, findings: [] },
        { jurisdiction: 'UK', status: 'In Progress', redFlags: 0, findings: [] },
        { jurisdiction: 'Asia', status: 'In Progress', redFlags: 0, findings: [] },
        { jurisdiction: 'Colombia (Nacional/Regional)', status: 'In Progress', redFlags: 0, findings: [] },
    ]);

    useEffect(() => {
        if (!auth.currentUser) return;
        
        const q = query(collection(db, 'findings'), where('userId', '==', auth.currentUser.uid));
        
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const findingsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Finding));
            setFrameworks(prev => prev.map(f => ({
                ...f,
                findings: findingsData.filter(finding => finding.jurisdiction === f.jurisdiction)
            })));
        }, (error) => {
            handleFirestoreError(error, OperationType.LIST, 'findings');
        });

        return () => unsubscribe();
    }, [auth.currentUser]);

    const addFinding = async (jurisdiction: string, description: string, category: Finding['category']) => {
        if (!auth.currentUser) return;

        const newFinding = {
            date: new Date().toISOString(),
            category,
            description,
            confidentialityLevel: 'Extremely High' as const,
            status: 'Unverified' as const,
            jurisdiction,
            userId: auth.currentUser.uid,
            createdAt: serverTimestamp()
        };

        try {
            await addDoc(collection(db, 'findings'), newFinding);
        } catch (error) {
            handleFirestoreError(error, OperationType.CREATE, 'findings');
        }
    };

    const getStatusClasses = (status: DueDiligenceFramework['status']) => {
        switch (status) {
            case 'Validado/Asegurado': return 'bg-emerald-500/20 text-emerald-400';
            case 'Bajo Observación': return 'bg-yellow-500/20 text-yellow-400';
            case 'Cuarentena Legal': return 'bg-purple-500/20 text-purple-400';
            case 'Flagged':
            case 'Riesgo Crítico': return 'bg-red-500/20 text-red-400';
            default: return 'bg-gray-500/20 text-gray-400';
        }
    };

    const updateStatus = (jurisdiction: string, newStatus: DueDiligenceFramework['status']) => {
         setFrameworks(prev => prev.map(f => f.jurisdiction === jurisdiction ? { ...f, status: newStatus } : f));
    };

    return (
        <div className="space-y-6">
            <div className="bg-black/40 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                        <Icon name="shield" className="text-red-500" />
                        Due Diligence & Vigilancia Forense
                    </h2>
                    <span className="bg-red-500/20 text-red-500 text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full border border-red-500/50">
                        Nivel de Seguridad: Máximo
                    </span>
                </div>
                <p className="text-gray-400 text-sm mt-1">Investigación estricta y confidencial de contratos y negocios internacionales. Basado en hechos, cero conjeturas.</p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {frameworks.map((f, i) => (
                    <div key={i} className="bg-black/40 border border-white/10 p-6 rounded-3xl space-y-4">
                        <div className="flex justify-between items-center">
                            <h3 className="text-xl font-bold text-white">{f.jurisdiction}</h3>
                            <select 
                                value={f.status}
                                onChange={(e) => updateStatus(f.jurisdiction, e.target.value as DueDiligenceFramework['status'])}
                                className={`px-2 py-1 rounded text-[10px] uppercase font-bold bg-black/50 border border-white/10 ${getStatusClasses(f.status)}`}
                            >
                                <option value="In Progress">In Progress</option>
                                <option value="Complete">Complete</option>
                                <option value="Flagged">Flagged</option>
                                <option value="Bajo Observación">Bajo Observación</option>
                                <option value="Validado/Asegurado">Validado/Asegurado</option>
                                <option value="Riesgo Crítico">Riesgo Crítico</option>
                                <option value="Cuarentena Legal">Cuarentena Legal</option>
                            </select>
                        </div>
                        
                        <div className="bg-black/50 rounded-2xl p-4 border border-white/5 space-y-2">
                             <p className="text-[10px] text-gray-500 uppercase">Hallazgos ({f.findings.length})</p>
                             <div className="max-h-[200px] overflow-y-auto space-y-2 custom-scrollbar">
                                 {f.findings.map(finding => (
                                     <div key={finding.id} className="text-[11px] text-gray-300 bg-white/5 p-2 rounded-lg border border-white/5">
                                         <p className="font-bold">{finding.description}</p>
                                         <p className="text-gray-500 italic mt-1">{finding.category} • {finding.status}</p>
                                     </div>
                                 ))}
                             </div>
                        </div>

                        <button 
                            onClick={() => addFinding(f.jurisdiction, 'Nuevo hallazgo bajo investigación...', 'Operational')}
                            className="w-full text-xs bg-white/5 hover:bg-white/10 text-white rounded-xl p-2 border border-white/10 transition-all font-mono"
                        >
                            + Log de Vigilancia
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DueDiligenceDashboard;
