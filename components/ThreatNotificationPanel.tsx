import React, { useState } from 'react';
import { ShieldAlert, AlertTriangle, X } from 'lucide-react';

interface Threat {
  id: string;
  timestamp: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  source: string;
}

export const ThreatNotificationPanel: React.FC = () => {
  const [threats, setThreats] = useState<Threat[]>([
    { id: '1', timestamp: '23:18:45', severity: 'critical', message: 'Inyección SQL Detectada en Nodo de Barranquilla', source: 'Sentinel-Nexus' },
    { id: '2', timestamp: '23:15:10', severity: 'medium', message: 'Escaneo de Puertos no Autorizado', source: 'Cloud-Grid' }
  ]);

  const dismissThreat = (id: string) => {
    setThreats(prev => prev.filter(t => t.id !== id));
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-red-500 border-red-500/50 bg-red-950/20';
      case 'high': return 'text-orange-500 border-orange-500/50 bg-orange-950/20';
      case 'medium': return 'text-yellow-500 border-yellow-500/50 bg-yellow-950/20';
      default: return 'text-blue-500 border-blue-500/50 bg-blue-950/20';
    }
  };

  return (
    <div className="bg-[#0d1117] border border-slate-800 rounded-lg p-6 font-mono shadow-xl">
      <div className="flex items-center gap-3 mb-4">
        <ShieldAlert className="text-red-500 w-6 h-6 animate-pulse" />
        <h2 className="text-xl font-bold text-white uppercase tracking-wider">Monitor de Amenazas Activas</h2>
      </div>
      <div className="space-y-3">
        {threats.length === 0 ? (
          <div className="text-green-500 text-sm italic">Sistema limpio. No se detectan amenazas activas.</div>
        ) : (
          threats.map(threat => (
            <div key={threat.id} className={`p-4 border rounded-md flex justify-between items-start gap-4 ${getSeverityColor(threat.severity)}`}>
              <div>
                <div className="text-xs font-bold uppercase">{threat.severity} Severity</div>
                <div className="font-bold">{threat.message}</div>
                <div className="text-xs opacity-70">Source: {threat.source} | {threat.timestamp}</div>
              </div>
              <button onClick={() => dismissThreat(threat.id)} className="hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
