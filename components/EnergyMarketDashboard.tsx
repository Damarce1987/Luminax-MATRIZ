import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Icon from './Icon';

interface MarketData {
    region: string;
    focus: string;
    keyRegulation: string;
    investmentPriority: string;
}

const marketResearch: MarketData[] = [
    { region: 'Arabia Saudita', focus: 'Hidrógeno Verde, Solar', keyRegulation: 'Vision 2030 / PIF', investmentPriority: 'Mega-Proyectos' },
    { region: 'Reino Unido', focus: 'Offshore Wind, Net Zero', keyRegulation: 'Contracts for Difference', investmentPriority: 'Infraestructura madura' },
    { region: 'Asia (Sudeste/Indo)', focus: 'Solar flotante, Grid', keyRegulation: 'Regulaciones locales variables', investmentPriority: 'Rápido crecimiento' }
];

const EnergyMarketDashboard: React.FC = () => {
    return (
        <div className="space-y-6">
            <div className="bg-black/40 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
                <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                    <Icon name="database" className="text-emerald-400" />
                    Inteligencia de Mercado: Energía Renovable 2026
                </h2>
                <p className="text-gray-400 text-sm mt-1">Análisis estratégico de los mercados clave para LuminaX.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {marketResearch.map((m, i) => (
                    <motion.div key={i} className="bg-black/40 border border-white/10 p-6 rounded-3xl" whileHover={{ scale: 1.02 }}>
                        <h3 className="text-xl font-bold text-white mb-4">{m.region}</h3>
                        <div className="space-y-3 text-xs">
                            <p><span className="text-gray-500 uppercase">Enfoque:</span> {m.focus}</p>
                            <p><span className="text-gray-500 uppercase">Regulación:</span> {m.keyRegulation}</p>
                            <p><span className="text-gray-500 uppercase">Prioridad:</span> <span className="text-emerald-400">{m.investmentPriority}</span></p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default EnergyMarketDashboard;
