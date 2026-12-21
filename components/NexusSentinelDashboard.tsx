import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import Icon from './Icon';
import { db, auth } from '../services/firebaseInit';
import { collection, addDoc, query, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { AssetTracking, InvestigationEntry } from '../types';
import { OperationType, handleFirestoreError } from '../services/firestoreErrorHandler';

const NexusSentinelDashboard: React.FC = () => {
    const [assets, setAssets] = useState<AssetTracking[]>([]);
    
    useEffect(() => {
        if (!auth.currentUser) return;
        
        const q = query(collection(db, 'strategic_assets_2025'));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const assetsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as AssetTracking));
            setAssets(assetsData);
        }, (error) => {
            handleFirestoreError(error, OperationType.LIST, 'strategic_assets_2025');
        });

        return () => unsubscribe();
    }, [auth.currentUser]);

    return (
        <div className="space-y-6">
            <div className="bg-gradient-to-r from-emerald-950/50 to-indigo-950/50 border border-emerald-500/30 rounded-3xl p-8 backdrop-blur-xl">
                 <h2 className="text-3xl font-black text-white flex items-center gap-4">
                    <Icon name="shield-check" className="text-emerald-400 w-8 h-8" />
                    Nexus Vanguard: 2025+ Strategic IP & Mineral Assets
                </h2>
                <p className="text-emerald-200/70 text-base mt-2 font-mono">Protocolo de Gestión: Activos Cuánticos, Patentes Registradas y Minerales Predicitivos.</p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-black/60 border border-white/5 p-6 rounded-3xl space-y-4 shadow-2xl">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <Icon name="database" className="text-indigo-400 w-5 h-5" />
                        Cartera Estratégica (Activos Validados)
                    </h3>
                    <div className="max-h-[350px] overflow-y-auto space-y-3 custom-scrollbar">
                        {assets.map(asset => (
                            <div key={asset.id} className="text-xs text-gray-200 bg-white/5 p-4 rounded-xl border border-white/10 flex justify-between items-center hover:border-emerald-500/30 transition-all">
                                <div>
                                    <p className="font-bold text-emerald-400 text-sm tracking-wide">{asset.assetName}</p>
                                    <p className="text-gray-500 text-[10px] uppercase font-mono mt-1">{asset.type} | {asset.location}</p>
                                </div>
                                <span className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase ${asset.status === 'Secure' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>{asset.status}</span>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="bg-gradient-to-br from-slate-900 to-black p-8 rounded-3xl border border-white/5 flex flex-col justify-center items-center text-center space-y-4">
                     <Icon name="sparkles" className="w-16 h-16 text-emerald-500 animate-pulse" />
                     <h3 className="text-2xl font-bold text-white">Búsqueda de Alianzas Reales</h3>
                     <p className="text-slate-400 text-sm max-w-sm">El protocolo Nexus ahora prioriza la integración de alianzas para la explotación inteligente de registros minerales y patentes energéticas bajo estándar 2025.</p>
                     <button className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-8 rounded-full text-sm transition-all shadow-lg shadow-emerald-900/20 uppercase tracking-widest mt-4">Protocolo de Alianza</button>
                </div>
            </div>
        </div>
    );
};

export default NexusSentinelDashboard;
