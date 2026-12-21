
import React, { useEffect, useState } from 'react';
import Icon from './Icon';
import { TradingPlatformStatus, CampaignTransaction, FoundationEntity, Collaborator, CampaignProcedure } from '../types';
import { getTradingStatus, getCampaignLedger, getFoundations, getCollaborators, getProcedures, payProcedure, confirmAppointment } from '../services/campaignService';

const SaveLivesCampaign: React.FC = () => {
    const [tradingStatus, setTradingStatus] = useState<TradingPlatformStatus | null>(null);
    const [transactions, setTransactions] = useState<CampaignTransaction[]>([]);
    const [foundations, setFoundations] = useState<FoundationEntity[]>([]);
    const [collaborators, setCollaborators] = useState<Collaborator[]>([]);
    const [procedures, setProcedures] = useState<CampaignProcedure[]>([]);
    const [isProcessing, setIsProcessing] = useState(false);

    const refreshData = async () => {
        setTradingStatus(await getTradingStatus());
        setTransactions(await getCampaignLedger());
        setFoundations(await getFoundations());
        setCollaborators(await getCollaborators());
        setProcedures(await getProcedures());
    };

    useEffect(() => {
        refreshData();
        const interval = setInterval(async () => {
            setTradingStatus(await getTradingStatus());
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    const totalIncome = transactions.filter(t => t.type === 'Income').reduce((sum, t) => sum + t.amount, 0);
    const totalExpenses = transactions.filter(t => t.type === 'Expense').reduce((sum, t) => sum + t.amount, 0);
    const availableFunds = totalIncome - totalExpenses;

    const handlePayment = async (id: string) => {
        setIsProcessing(true);
        try {
            const success = await payProcedure(id);
            if (success) await refreshData();
        } catch (error) {
            console.error("Payment failed", error);
        } finally {
            setIsProcessing(false);
        }
    };

    const handleAppointment = async (id: string) => {
        setIsProcessing(true);
        try {
            const success = await confirmAppointment(id);
            if (success) await refreshData();
        } catch (error) {
            console.error("Appointment failed", error);
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="space-y-6 mb-6">
            
            {/* MOTIVATIONAL MESSAGE */}
            <div className="bg-gradient-to-r from-blue-900 via-purple-900 to-pink-900 p-6 rounded-lg shadow-xl border border-pink-500/50 flex flex-col md:flex-row items-center justify-between relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30"></div>
                <div className="z-10 flex items-center">
                     <div className="p-3 bg-white/10 rounded-full mr-4 backdrop-blur-sm">
                        <Icon name="sparkles" className="w-8 h-8 text-yellow-300" />
                     </div>
                     <div>
                        <h3 className="text-xl font-bold text-white mb-1">Gracias por ser parte del cambio</h3>
                        <p className="text-blue-100 text-sm max-w-2xl leading-relaxed">
                            A todos los colaboradores oficiales y usuarios de <span className="font-bold text-yellow-300">LuminaOfSol</span>: 
                            Gracias por su inquebrantable apoyo. Juntos estamos transformando vidas en Colombia y Estados Unidos. 
                            Cada transacción, cada gestión, cuenta.
                        </p>
                     </div>
                </div>
                <div className="z-10 mt-4 md:mt-0">
                    <span className="px-4 py-2 bg-white/20 rounded-full text-white text-xs font-bold uppercase tracking-wider backdrop-blur-md border border-white/30">
                        Comunidad Unida
                    </span>
                </div>
            </div>

            {/* Header / Branding */}
            <div className="bg-gradient-to-r from-pink-900 to-gray-900 p-6 rounded-lg shadow-lg border-b-4 border-pink-500 relative overflow-hidden">
                <div className="absolute right-0 top-0 h-full w-64 bg-pink-500/10 transform skew-x-12"></div>
                <div className="flex items-center relative z-10">
                    <div className="bg-pink-600 p-3 rounded-full mr-4 shadow-lg shadow-pink-500/30">
                        <Icon name="heart" className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-white">BioLLM Hybrid: Save Lives Initiative</h2>
                        <p className="text-pink-200 text-sm">Empowering communities in Colombia & USA through Technology & Compassion.</p>
                    </div>
                </div>
            </div>

            {/* ADMIN & MANAGEMENT HUB */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Pending Procedures */}
                <div className="bg-gray-800/80 rounded-lg shadow-lg border border-gray-700">
                    <div className="bg-gray-900/50 p-3 border-b border-gray-700 flex justify-between items-center">
                        <h3 className="font-bold text-gray-200 flex items-center">
                            <Icon name="creditCard" className="w-5 h-5 mr-2 text-green-400" />
                            Gestión de Trámites Pendientes
                        </h3>
                        <span className="text-xs text-gray-400">Funds Available: <span className={availableFunds > 0 ? 'text-green-400' : 'text-red-400'}>${availableFunds.toLocaleString()}</span></span>
                    </div>
                    <div className="p-4 space-y-3">
                        {procedures.map(proc => (
                            <div key={proc.id} className="bg-gray-900 p-3 rounded flex justify-between items-center border border-gray-700">
                                <div>
                                    <p className="text-sm font-bold text-white">{proc.name}</p>
                                    <p className="text-xs text-gray-400">{proc.description}</p>
                                    <p className="text-xs text-yellow-500 mt-1">Cost: ${proc.cost}</p>
                                </div>
                                <div>
                                    {proc.status === 'Pending Payment' ? (
                                        <button 
                                            onClick={() => handlePayment(proc.id)}
                                            disabled={availableFunds < proc.cost || isProcessing}
                                            className={`px-3 py-1 rounded text-xs font-bold transition-colors flex items-center ${availableFunds < proc.cost ? 'bg-gray-700 text-gray-500 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 text-white'}`}
                                        >
                                            <Icon name="creditCard" className="w-3 h-3 mr-1" />
                                            Pay
                                        </button>
                                    ) : (
                                        <span className="px-3 py-1 bg-green-900/50 text-green-400 rounded text-xs font-bold border border-green-500/30">
                                            PAID
                                        </span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Official Appointments */}
                <div className="bg-gray-800/80 rounded-lg shadow-lg border border-gray-700">
                    <div className="bg-gray-900/50 p-3 border-b border-gray-700">
                        <h3 className="font-bold text-gray-200 flex items-center">
                            <Icon name="userCheck" className="w-5 h-5 mr-2 text-blue-400" />
                            Nombramientos Oficiales
                        </h3>
                    </div>
                    <div className="p-4 space-y-3">
                        {collaborators.filter(c => c.status === 'Nominated').length === 0 && (
                            <p className="text-xs text-gray-500 italic text-center py-4">No pending nominations.</p>
                        )}
                        {collaborators.filter(c => c.status === 'Nominated').map(collab => (
                            <div key={collab.id} className="bg-gray-900 p-3 rounded flex justify-between items-center border border-gray-700">
                                <div className="flex items-center space-x-3">
                                    <div className="w-8 h-8 rounded-full bg-blue-900/50 flex items-center justify-center text-xs font-bold text-blue-200 border border-blue-500/30">
                                        {collab.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-white">{collab.name}</p>
                                        <p className="text-xs text-gray-400">{collab.role}</p>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => handleAppointment(collab.id)}
                                    disabled={isProcessing}
                                    className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-bold transition-colors"
                                >
                                    Appoint
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* TRADING PLATFORM STATUS */}
                <div className="lg:col-span-2 bg-gray-800/80 rounded-lg shadow-lg border border-yellow-500/30 overflow-hidden">
                    <div className="bg-gray-900/50 p-3 border-b border-gray-700 flex justify-between items-center">
                        <div className="flex items-center text-yellow-400">
                            <Icon name="trendingUp" className="w-5 h-5 mr-2" />
                            <span className="font-bold">LuminaOfSol Trading Platform</span>
                        </div>
                        <span className="text-xs px-2 py-1 bg-green-500/20 text-green-400 rounded-full animate-pulse border border-green-500/30">
                            Market: {tradingStatus?.marketStatus}
                        </span>
                    </div>
                    <div className="p-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="p-3 bg-gray-900 rounded border border-gray-700">
                            <p className="text-xs text-gray-400 uppercase">24h Volume</p>
                            <p className="text-xl font-mono text-white">${tradingStatus?.dailyVolume.toLocaleString()}</p>
                        </div>
                        <div className="p-3 bg-gray-900 rounded border border-gray-700">
                            <p className="text-xs text-gray-400 uppercase">Active Traders</p>
                            <p className="text-xl font-mono text-blue-300">{tradingStatus?.activeTraders}</p>
                        </div>
                        <div className="p-3 bg-gray-900 rounded border border-yellow-500/50 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-1 opacity-20"><Icon name="dollar" className="w-12 h-12 text-yellow-500"/></div>
                            <p className="text-xs text-yellow-200 uppercase font-bold">Net Profit (Live)</p>
                            <p className="text-xl font-mono text-yellow-400">${tradingStatus?.netProfit.toLocaleString()}</p>
                            <p className="text-[10px] text-yellow-600 mt-1">
                                {tradingStatus?.charityAllocationPercentage}% allocated to Campaign
                            </p>
                        </div>
                    </div>
                </div>

                {/* FINANCIAL SNAPSHOT */}
                <div className="bg-gray-800/80 rounded-lg shadow-lg border border-gray-700">
                     <div className="bg-gray-900/50 p-3 border-b border-gray-700">
                        <h3 className="font-bold text-gray-200 flex items-center">
                            <Icon name="chart" className="w-5 h-5 mr-2 text-blue-400" />
                            Campaign Finance
                        </h3>
                    </div>
                    <div className="p-4 space-y-4">
                        <div className="flex justify-between items-end">
                            <span className="text-sm text-gray-400">Total Funds Raised</span>
                            <span className="text-lg font-bold text-green-400">+ ${totalIncome.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-end">
                            <span className="text-sm text-gray-400">Total Expenses</span>
                            <span className="text-lg font-bold text-red-400">- ${totalExpenses.toLocaleString()}</span>
                        </div>
                        <div className="border-t border-gray-700 pt-3 flex justify-between items-end">
                            <span className="text-sm font-bold text-white">Available Balance</span>
                            <span className="text-xl font-bold text-blue-400">$ {availableFunds.toLocaleString()}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {/* FOUNDATION STATUS */}
                 <div className="bg-gray-800/80 rounded-lg shadow-lg border border-gray-700">
                    <div className="bg-gray-900/50 p-3 border-b border-gray-700">
                        <h3 className="font-bold text-gray-200 flex items-center">
                            <Icon name="building" className="w-5 h-5 mr-2 text-indigo-400" />
                            Global Foundations
                        </h3>
                    </div>
                    <div className="p-4 space-y-4">
                        {foundations.map((foundation, idx) => (
                            <div key={`foundation-${foundation.country}-${idx}`} className="bg-gray-900 p-3 rounded border-l-4 border-indigo-500">
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <h4 className="font-bold text-white">{foundation.country} Chapter</h4>
                                        <p className="text-xs text-gray-400">Director: {foundation.director}</p>
                                    </div>
                                    <span className={`text-[10px] px-2 py-1 rounded uppercase font-bold ${foundation.status === 'Active' ? 'bg-green-900 text-green-400' : 'bg-yellow-900 text-yellow-400'}`}>
                                        {foundation.status}
                                    </span>
                                </div>
                                <div className="mb-2">
                                    <p className="text-[10px] text-indigo-300 uppercase font-semibold">Active Projects:</p>
                                    <ul className="list-disc list-inside text-xs text-gray-300 ml-1">
                                        {foundation.activeProjects.map((p, i) => <li key={`proj-${foundation.country}-${i}-${p.slice(0, 10)}`}>{p}</li>)}
                                    </ul>
                                </div>
                                <div className="text-right">
                                     <span className="text-xs text-gray-500 mr-2">Funds Allocated:</span>
                                     <span className="text-sm font-mono text-white">${foundation.fundsAllocated.toLocaleString()}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                 </div>

                 {/* FINANCIAL CONTROL LEDGER */}
                 <div className="bg-gray-800/80 rounded-lg shadow-lg border border-gray-700 flex flex-col">
                    <div className="bg-gray-900/50 p-3 border-b border-gray-700">
                        <h3 className="font-bold text-gray-200 flex items-center">
                            <Icon name="history" className="w-5 h-5 mr-2 text-gray-400" />
                            Recent Inventory (Income/Egress)
                        </h3>
                    </div>
                    <div className="p-0 overflow-y-auto max-h-[250px] flex-grow">
                        <table className="w-full text-left text-sm text-gray-400">
                            <thead className="bg-gray-700 text-xs uppercase text-gray-200 sticky top-0">
                                <tr>
                                    <th className="px-4 py-2">Date</th>
                                    <th className="px-4 py-2">Desc</th>
                                    <th className="px-4 py-2 text-right">Amount</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-700">
                                {transactions.map((t) => (
                                    <tr key={t.id} className="hover:bg-gray-700/50 transition-colors">
                                        <td className="px-4 py-2 text-xs">{t.date}</td>
                                        <td className="px-4 py-2">
                                            <div className="text-white truncate max-w-[120px] sm:max-w-[180px]">{t.description}</div>
                                            <div className="text-[10px] text-gray-500">{t.category} • {t.location}</div>
                                        </td>
                                        <td className={`px-4 py-2 text-right font-mono ${t.type === 'Income' ? 'text-green-400' : 'text-red-400'}`}>
                                            {t.type === 'Income' ? '+' : '-'}${t.amount.toLocaleString()}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                 </div>
            </div>
            
            {/* COLLABORATORS */}
            <div className="bg-gray-800/80 rounded-lg shadow-lg border border-gray-700 p-4">
                 <h3 className="font-bold text-gray-200 flex items-center mb-3">
                    <Icon name="handshake" className="w-5 h-5 mr-2 text-pink-400" />
                    Official Collaborators
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {collaborators.filter(c => c.status === 'Active').map(c => (
                        <div key={c.id} className="bg-gray-900 p-2 rounded flex items-center space-x-3 border border-gray-700">
                            <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-xs font-bold text-white">
                                {c.name.charAt(0)}
                            </div>
                            <div>
                                <div className="flex items-center">
                                    <p className="text-sm font-bold text-white mr-1">{c.name}</p>
                                    <Icon name="userCheck" className="w-3 h-3 text-blue-400" />
                                </div>
                                <p className="text-[10px] text-gray-400">{c.role} @ {c.organization}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SaveLivesCampaign;
