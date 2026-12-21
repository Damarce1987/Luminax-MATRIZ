import React, { useState } from 'react';
import { QuantumShieldService } from '../services/health_review/QuantumShieldService';

const QuantumShieldDashboard: React.FC = () => {
    const [status] = useState(QuantumShieldService.getShieldStatus());
    const [purging, setPurging] = useState(false);

    const handlePurge = async () => {
        setPurging(true);
        await QuantumShieldService.purgeUserSession();
        window.location.reload(); // Hard reset
    };

    return (
        <div className="bg-purple-950/20 border border-purple-500/30 p-4 rounded-xl shadow-lg shadow-purple-900/10">
            <h3 className="text-purple-400 font-mono text-xs mb-3 uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                Quantum Shield Status
            </h3>
            <div className="flex justify-between items-center">
                <span className="text-white font-mono text-sm">{status.active ? 'ACTIVE' : 'INACTIVE'}</span>
                {status.active && (
                     <button 
                        onClick={handlePurge}
                        disabled={purging}
                        className="bg-red-900/40 text-red-300 text-[10px] px-4 py-1.5 rounded-full border border-red-500/50 hover:bg-red-800/50 transition-all font-bold tracking-widest"
                     >
                        {purging ? 'PURGING...' : 'PURGAR MATRIZ'}
                     </button>
                )}
            </div>
            <p className="text-[9px] text-purple-400/60 mt-3 font-mono">
                Integrity: {status.integrity}
            </p>
        </div>
    );
};

export default QuantumShieldDashboard;
