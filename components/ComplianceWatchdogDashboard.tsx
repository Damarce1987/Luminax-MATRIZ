import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import Icon from './Icon';
import { db, auth } from '../services/firebaseInit';
import { collection, addDoc, query, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { ComplianceAlert } from '../types';
import { FirestoreErrorInfo, OperationType, handleFirestoreError } from '../services/firestoreErrorHandler';

const ComplianceWatchdogDashboard: React.FC = () => {
    const [alerts, setAlerts] = useState<ComplianceAlert[]>([]);

    useEffect(() => {
        if (!auth.currentUser) return;
        
        const q = query(collection(db, 'alerts'));
        
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const alertsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ComplianceAlert));
            setAlerts(alertsData);
        }, (error) => {
            handleFirestoreError(error, OperationType.LIST, 'alerts');
        });

        return () => unsubscribe();
    }, [auth.currentUser]);

    const triggerAlert = async (entityName: string, region: string, type: ComplianceAlert['type']) => {
        if (!auth.currentUser) return;
        
        const newAlert: Omit<ComplianceAlert, 'id'> = {
            entityName,
            region,
            type,
            severity: 'critical',
            detectedAt: new Date().toISOString(),
            status: 'pending-investigation'
        };

        try {
            await addDoc(collection(db, 'alerts'), newAlert);
        } catch (error) {
            handleFirestoreError(error, OperationType.CREATE, 'alerts');
        }
    };

    return (
        <div className="space-y-6">
            <div className="bg-black/40 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
                 <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                    <Icon name="server" className="text-red-500" />
                    Compliance Watchdog: Colombia
                </h2>
                <p className="text-gray-400 text-sm mt-1">Monitoreo automático de irregularidades administrativas. Alertas configuradas en tiempo real.</p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="bg-black/40 border border-white/10 p-6 rounded-3xl space-y-4">
                    <h3 className="text-lg font-bold text-white">Simulador de Vigilancia</h3>
                    <button 
                        onClick={() => triggerAlert('Entidad Regional de Energía', 'Bogotá', 'Financial')}
                        className="w-full text-sm bg-red-500/20 hover:bg-red-500/30 text-red-500 rounded-xl p-3 border border-red-500/30 transition-all font-mono"
                    >
                        Simular Detección de Irregularidad Financiera
                    </button>
                </div>
                
                <div className="bg-black/40 border border-white/10 p-6 rounded-3xl space-y-4">
                    <h3 className="text-lg font-bold text-white">Alertas Activas ({alerts.length})</h3>
                    <div className="max-h-[300px] overflow-y-auto space-y-2 custom-scrollbar">
                        {alerts.map(alert => (
                            <div key={alert.id} className="text-[11px] text-gray-300 bg-white/5 p-3 rounded-lg border border-white/10 space-y-1">
                                <p className="font-bold text-red-400">{alert.entityName} - {alert.region}</p>
                                <p>{alert.type} | {alert.severity} | {alert.status}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ComplianceWatchdogDashboard;
