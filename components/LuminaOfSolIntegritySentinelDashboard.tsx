import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import Icon from './Icon';

const LuminaOfSolIntegritySentinelDashboard: React.FC = () => {
    const [auditDepth, setAuditDepth] = useState(50);
    const [isProtectionActive, setIsProtectionActive] = useState(true);
    const [status, setStatus] = useState<'Monitoring' | 'Alerting'>('Monitoring');
    const [emergencyNotice, setEmergencyNotice] = useState<string | null>(null);

    const triggerEmergency = () => {
        setStatus('Alerting');
        setEmergencyNotice("¡Protocolo de Emergencia Activado! Telemetría encriptada transmitida a nodos de resguardo.");
        setTimeout(() => {
            setStatus('Monitoring');
            setTimeout(() => setEmergencyNotice(null), 3000);
        }, 4000);
    };

    return (
        <div className="space-y-6">
            <div className="bg-black/60 border border-indigo-900/50 rounded-3xl p-8 backdrop-blur-2xl">
                 <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                    <Icon name="shield-check" className="text-indigo-400" />
                    LuminaOfSol Integrity Sentinel
                </h2>
                <div className="flex justify-between items-center mt-2">
                    <p className="text-gray-300 text-sm max-w-2xl">Inteligencia Forense Global. Mapeo de relaciones y detección de anomalías en tiempo real. Sistema de confidencialidad total habilitado.</p>
                    <div className={`px-4 py-2 rounded-full border text-xs font-bold ${isProtectionActive ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-red-500/10 border-red-500/20 text-red-400'}`}>
                        {isProtectionActive ? 'PROTECCIÓN ACTIVA' : 'SISTEMA INACTIVO'}
                    </div>
                </div>
                {emergencyNotice && (
                    <div className="mt-4 p-3 bg-red-500/20 border border-red-500/40 rounded-xl text-red-200 text-xs font-mono flex items-center gap-2">
                        <Icon name="alert" className="w-4 h-4 text-red-400 animate-pulse" />
                        <span>{emergencyNotice}</span>
                    </div>
                )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-black/40 border border-white/5 p-6 rounded-3xl col-span-2">
                    <h3 className="text-lg font-bold text-white mb-4">Motor de Inferencia de Grafos (Neo4j)</h3>
                    <div className="h-64 bg-gray-900/50 rounded-2xl flex items-center justify-center border border-indigo-900/20 text-gray-500 text-sm italic">
                        [ Visualización de Colusiones en Tiempo Real ]
                    </div>
                </div>
                <div className="bg-black/40 border border-white/5 p-6 rounded-3xl space-y-4 flex flex-col items-center">
                    <h3 className="text-lg font-bold text-white text-center">Protocolo de Emergencia</h3>
                    <button 
                        onClick={triggerEmergency}
                        className={`w-full py-4 rounded-2xl font-bold transition-all ${status === 'Monitoring' ? 'bg-red-900/30 text-red-400 hover:bg-red-900/50' : 'bg-red-600 text-white animate-pulse'}`}
                    >
                        {status === 'Monitoring' ? 'EMERGENCIA (Pulsar en peligro)' : 'ENVIANDO ALERTA A AUTORIDADES'}
                    </button>
                    <div className="text-center font-mono text-xs text-emerald-500">Módulos de seguridad operacional: ONLINE</div>
                </div>
            </div>
        </div>
    );
};

export default LuminaOfSolIntegritySentinelDashboard;
