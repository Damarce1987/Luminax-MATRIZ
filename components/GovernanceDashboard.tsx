
import React from 'react';
import { motion } from 'motion/react';
import { FileText, Shield, Archive, BrainCircuit } from 'lucide-react';

const GovernanceDashboard: React.FC = () => {
    return (
        <div className="bg-slate-950 border border-indigo-500/30 rounded-3xl p-8 backdrop-blur-xl">
            <h2 className="text-3xl font-black text-white flex items-center gap-4 mb-8">
                <Shield className="text-indigo-400 w-8 h-8" />
                Lumina Governance & Privacy
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-indigo-950/10 p-6 rounded-2xl border border-indigo-500/20">
                    <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                        <FileText className="w-5 h-5 text-indigo-400" />
                        Admin Procedures
                    </h3>
                    <p className="text-slate-400 text-sm">Monitor SIC/ANE filings.</p>
                </div>
                <div className="bg-indigo-950/10 p-6 rounded-2xl border border-indigo-500/20">
                    <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                        <Archive className="w-5 h-5 text-indigo-400" />
                        Evidence Vault
                    </h3>
                    <p className="text-slate-400 text-sm">Encrypted secure storage.</p>
                </div>
            </div>
        </div>
    );
};

export default GovernanceDashboard;
