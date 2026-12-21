import React from 'react';
import { FileSearch, Zap } from 'lucide-react';
import { extractResearchData } from '../services/extractionService';

const ExtractionDashboard: React.FC = () => {
    const handleExtract = async () => {
        const res = await extractResearchData('Gmail-Sync');
        console.log("Extraction simulated:", res);
    };
    return (
        <div className="bg-slate-900 border border-emerald-500/30 rounded-3xl p-8 backdrop-blur-xl">
            <h2 className="text-2xl font-black text-white flex items-center gap-4 mb-4">
                <FileSearch className="text-emerald-400" /> Research Extraction Engine
            </h2>
            <button onClick={handleExtract} className="bg-emerald-600/20 text-emerald-300 p-4 rounded-xl">Simulate Sync</button>
        </div>
    );
};
export default ExtractionDashboard;
