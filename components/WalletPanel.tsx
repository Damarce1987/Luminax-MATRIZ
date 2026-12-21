import React, { useState } from 'react';
import { motion } from 'motion/react';
import Icon from './Icon';

const WalletPanel: React.FC = () => {
    const [balance] = useState(12450.78);
    const [transactions] = useState([
        { id: 1, type: 'Royalties', amount: 3200, date: '2026-05-20', status: 'Confirmed' },
        { id: 2, type: 'Minería', amount: 890, date: '2026-05-19', status: 'Pending' },
        { id: 3, type: 'SaaS Licencia', amount: 1500, date: '2026-05-18', status: 'Confirmed' },
    ]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
        >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Balance & Security */}
                <div className="lg:col-span-2 p-8 bg-gradient-to-br from-indigo-950/40 via-black to-blue-950/40 border border-indigo-500/20 rounded-3xl overflow-hidden relative">
                    <div className="absolute right-0 top-0 w-1/2 h-full opacity-10 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,rgba(99,102,241,0.3),transparent_70%)]"></div>
                    <div className="relative z-10">
                        <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-widest block mb-2">LMX Billetera Virtual (Cifrado ZKP)</span>
                        <h3 className="text-4xl font-black text-white">$ {balance.toLocaleString()} LMX</h3>
                        <p className="text-xs text-gray-400 mt-2">Equivalencia en regalías transnacionales (Minería). Ledger Biológico Cuántico activo.</p>
                        
                        <div className="flex gap-4 mt-8">
                            <button className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl text-xs uppercase tracking-wider hover:bg-indigo-500 transition-all">Cobrar Regalias</button>
                            <button className="px-6 py-3 bg-white/10 text-white font-bold rounded-xl text-xs uppercase tracking-wider hover:bg-white/20 transition-all">Reporte de Auditoría</button>
                        </div>
                    </div>
                </div>

                {/* Security Card */}
                <div className="p-6 bg-white/5 border border-white/5 rounded-3xl flex flex-col justify-between">
                    <div>
                        <span className="text-[10px] font-mono text-gray-500 uppercase">Perímetro de Seguridad (SSI)</span>
                        <h4 className="text-lg font-bold text-white mt-1">Identidad Autosoberana</h4>
                        <div className="flex items-center gap-2 mt-4 text-emerald-400">
                           <Icon name="shield" className="w-10 h-10" />
                           <span className="text-[10px] font-bold uppercase tracking-widest">Biometría/ZKP: ACTIVO</span>
                        </div>
                    </div>
                    <p className="text-[10px] text-gray-500 mt-4 leading-relaxed">
                        Tus credenciales están protegidas mediante pruebas de conocimiento cero (ZKP), asegurando que tu identidad legal nunca esté expuesta directamente en los nodos de transacción.
                    </p>
                </div>
            </div>

            {/* Transactions */}
            <div className="p-6 bg-white/5 rounded-3xl border border-white/5">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6">Últimos movimientos de la Billetera</h3>
                <div className="space-y-4">
                    {transactions.map(tx => (
                        <div key={tx.id} className="flex justify-between items-center p-4 bg-black/30 rounded-2xl border border-white/5">
                            <div className="flex items-center gap-4">
                                <div className={`p-2 rounded-lg ${tx.status === 'Confirmed' ? 'bg-emerald-500/10' : 'bg-amber-500/10'}`}>
                                    <Icon name={tx.status === 'Confirmed' ? 'check' : 'alert'} className={`w-4 h-4 ${tx.status === 'Confirmed' ? 'text-emerald-400' : 'text-amber-400'}`} />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-white">{tx.type}</p>
                                    <p className="text-[9px] text-gray-500 font-mono">{tx.date}</p>
                                </div>
                            </div>
                            <div className="text-sm font-bold text-white font-mono">$ {tx.amount.toLocaleString()}</div>
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

export default WalletPanel;
