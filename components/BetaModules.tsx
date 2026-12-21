
import React, { useEffect, useState } from 'react';
import Icon from './Icon';
import { BioMetric, GeoSpatialPoint, GenoCorrelation, QuantumState } from '../types';
import { getBioMetrics, getGeoData, getGenoLinks, getQuantumState } from '../services/betaService';

const BetaModules: React.FC = () => {
    const [bioData, setBioData] = useState<BioMetric[]>([]);
    const [geoData, setGeoData] = useState<GeoSpatialPoint[]>([]);
    const [genoData, setGenoData] = useState<GenoCorrelation[]>([]);
    const [quantumData, setQuantumData] = useState<QuantumState | null>(null);

    useEffect(() => {
        getBioMetrics().then(setBioData);
        getGeoData().then(setGeoData);
        getGenoLinks().then(setGenoData);
        getQuantumState().then(setQuantumData);
    }, []);

    const getStatusColor = (status: string) => {
        switch(status) {
            case 'Pending': return 'text-yellow-400';
            case 'In Progress': return 'text-blue-400';
            case 'Approved': case 'Granted': case 'Online': return 'text-green-400';
            default: return 'text-gray-400';
        }
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-6">
            {/* BioLLM Hybrid Module */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900/50 p-4 rounded-lg shadow-lg border border-teal-500/30 relative overflow-hidden max-h-[350px] overflow-y-auto group hover:border-teal-500/50 transition-colors">
                <div className="absolute top-0 right-0 p-2 opacity-10">
                    <Icon name="dna" className="w-24 h-24 text-teal-400" />
                </div>
                <div className="flex items-center mb-3 sticky top-0 bg-gray-900/50 backdrop-blur-sm p-1 z-20 rounded">
                    <Icon name="dna" className="w-6 h-6 text-teal-400 mr-2" />
                    <h3 className="text-lg font-bold text-teal-100">BioLLM Hybrid Core</h3>
                </div>
                <div className="space-y-4 relative z-10">
                    {bioData.map((item) => (
                        <div key={item.id} className="bg-gray-800/80 p-3 rounded border-l-4 border-teal-500">
                            <div className="flex justify-between items-center mb-2 border-b border-gray-700 pb-1">
                                <div>
                                    <span className="text-sm font-bold text-white block">{item.name}</span>
                                    <span className="text-[10px] text-gray-500 uppercase">{item.metric}</span>
                                </div>
                                <div className="text-right">
                                    <span className="text-sm font-mono text-teal-300 block">{item.value} {item.unit}</span>
                                    <span className={`text-[9px] px-1.5 rounded-full uppercase ${item.status === 'stable' ? 'bg-green-900/50 text-green-400' : 'bg-yellow-900/50 text-yellow-400'}`}>
                                        {item.status}
                                    </span>
                                </div>
                            </div>

                             {/* Trámites & Licencias */}
                             <div className="mb-2">
                                <p className="text-[10px] uppercase text-gray-400 font-semibold mb-1">Trámites & Licencias</p>
                                <div className="space-y-1">
                                    {[...item.procedures, ...item.licenses].length > 0 ? (
                                        [...item.procedures, ...item.licenses].slice(0, 3).map((proc: any, idx) => (
                                            <div key={`bio-proc-${item.id}-${idx}-${proc.name}`} className="flex justify-between items-center text-xs">
                                                <span className="text-teal-200 truncate max-w-[70%]">{proc.name}</span>
                                                <span className={`text-[10px] ${getStatusColor(proc.status || 'Active')}`}>
                                                    {proc.status || `Exp: ${proc.expiryDate.split('-')[0]}`}
                                                </span>
                                            </div>
                                        ))
                                    ) : (
                                        <span className="text-[10px] text-gray-600 italic">None active</span>
                                    )}
                                </div>
                             </div>

                             {/* Intellectual Property */}
                             {item.ipProjects && item.ipProjects.length > 0 && (
                                <div className="mt-2 bg-teal-900/20 p-2 rounded border border-teal-500/20">
                                    <div className="flex justify-between items-center mb-1">
                                        <p className="text-[10px] uppercase text-teal-300 font-bold">Propiedad Intelectual</p>
                                        <span className={`text-[9px] px-1.5 rounded bg-teal-500/20 ${getStatusColor(item.ipProjects[0].status)}`}>
                                            {item.ipProjects[0].status}
                                        </span>
                                    </div>
                                    <p className="text-xs text-white font-medium">{item.ipProjects[0].title}</p>
                                    <p className="text-[10px] text-gray-400 mt-0.5 leading-tight">{item.ipProjects[0].description}</p>
                                </div>
                             )}
                        </div>
                    ))}
                </div>
            </div>

            {/* GEO IA Module */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900/50 p-4 rounded-lg shadow-lg border border-indigo-500/30 relative overflow-hidden max-h-[350px] overflow-y-auto group hover:border-indigo-500/50 transition-colors">
                <div className="absolute top-0 right-0 p-2 opacity-10">
                    <Icon name="map" className="w-24 h-24 text-indigo-400" />
                </div>
                <div className="flex items-center mb-3 sticky top-0 bg-gray-900/50 backdrop-blur-sm p-1 z-20 rounded">
                    <Icon name="map" className="w-6 h-6 text-indigo-400 mr-2" />
                    <h3 className="text-lg font-bold text-indigo-100">GEO IA Compliance</h3>
                </div>
                <div className="space-y-4 relative z-10">
                    {geoData.map((item) => (
                        <div key={item.id} className="bg-gray-800/80 p-3 rounded border-l-4 border-indigo-500">
                             <div className="flex justify-between items-center mb-2 border-b border-gray-700 pb-1">
                                <span className="text-sm font-bold text-white">{item.region}</span>
                                <span className="text-[10px] text-gray-500">{item.coordinates[0].toFixed(1)}, {item.coordinates[1].toFixed(1)}</span>
                             </div>
                             
                             {/* Trámites & Licencias */}
                             <div className="mb-2">
                                <p className="text-[10px] uppercase text-gray-400 font-semibold mb-1">Trámites & Licencias</p>
                                <div className="space-y-1">
                                    {[...item.procedures, ...item.licenses].slice(0, 3).map((proc: any, idx) => (
                                        <div key={`geo-proc-${item.id}-${idx}-${proc.name}`} className="flex justify-between items-center text-xs">
                                            <span className="text-indigo-200 truncate max-w-[70%]">{proc.name}</span>
                                            <span className={`text-[10px] ${getStatusColor(proc.status || 'Active')}`}>
                                                {proc.status || `Exp: ${proc.expiryDate.split('-')[0]}`}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                             </div>

                             {/* Intellectual Property */}
                             {item.ipProjects && item.ipProjects.length > 0 && (
                                <div className="mt-2 bg-indigo-900/20 p-2 rounded border border-indigo-500/20">
                                    <div className="flex justify-between items-center mb-1">
                                        <p className="text-[10px] uppercase text-indigo-300 font-bold">Propiedad Intelectual</p>
                                        <span className={`text-[9px] px-1.5 rounded bg-indigo-500/20 ${getStatusColor(item.ipProjects[0].status)}`}>
                                            {item.ipProjects[0].status}
                                        </span>
                                    </div>
                                    <p className="text-xs text-white font-medium">{item.ipProjects[0].title}</p>
                                    <p className="text-[10px] text-gray-400 mt-0.5 leading-tight">{item.ipProjects[0].description}</p>
                                </div>
                             )}
                        </div>
                    ))}
                </div>
            </div>

            {/* GenoLink Module */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900/50 p-4 rounded-lg shadow-lg border border-pink-500/30 relative overflow-hidden flex flex-col group hover:border-pink-500/50 transition-colors">
                 <div className="absolute top-0 right-0 p-2 opacity-10">
                    <Icon name="network" className="w-24 h-24 text-pink-400" />
                </div>
                <div className="flex items-center mb-3">
                    <Icon name="network" className="w-6 h-6 text-pink-400 mr-2" />
                    <h3 className="text-lg font-bold text-pink-100">GenoLink Correlator</h3>
                </div>
                <div className="space-y-3 relative z-10 flex-grow">
                    {genoData.map((item) => (
                        <div key={item.id} className="bg-gray-800/80 p-2 rounded border-l-2 border-pink-500 text-xs">
                             <div className="flex items-center justify-between text-gray-300 mb-1">
                                <span>{item.sourceNode}</span>
                                <Icon name="network" className="w-3 h-3 text-pink-500" />
                                <span>{item.targetNode}</span>
                             </div>
                             <div className="flex justify-between items-center mt-2">
                                <span className="text-[10px] uppercase bg-gray-700 text-gray-300 px-1 rounded">{item.type}</span>
                                <span className="font-mono text-pink-400">{(item.strength * 100).toFixed(0)}% Link</span>
                             </div>
                        </div>
                    ))}
                </div>
                <div className="mt-4 pt-2 border-t border-pink-500/20 text-center">
                    <p className="text-[10px] text-pink-400 font-mono tracking-widest uppercase">IP Creation: Jhoana Cabana</p>
                </div>
            </div>

            {/* Quantum Hybrid Module (NEW) */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900/50 p-4 rounded-lg shadow-lg border border-cyan-500/30 relative overflow-hidden flex flex-col group hover:border-cyan-500/50 transition-colors">
                <div className="absolute top-0 right-0 p-2 opacity-10">
                    <Icon name="chip" className="w-24 h-24 text-cyan-400" />
                </div>
                <div className="flex items-center mb-3">
                    <Icon name="chip" className="w-6 h-6 text-cyan-400 mr-2" />
                    <h3 className="text-lg font-bold text-cyan-100">LuminaX Quantum</h3>
                </div>
                {quantumData ? (
                    <div className="space-y-4 relative z-10 flex-grow">
                        <div className="flex justify-between items-center bg-gray-800/80 p-2 rounded">
                            <span className="text-xs text-gray-400 uppercase">System Status</span>
                            <span className={`text-xs font-bold ${getStatusColor(quantumData.status)} flex items-center`}>
                                <span className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
                                {quantumData.status}
                            </span>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-2">
                             <div className="bg-gray-800/80 p-2 rounded border-l-2 border-cyan-500">
                                <span className="text-[10px] text-gray-400 block uppercase">Active Qubits</span>
                                <span className="text-lg font-mono text-cyan-300">{quantumData.activeQubits}</span>
                             </div>
                             <div className="bg-gray-800/80 p-2 rounded border-l-2 border-cyan-500">
                                <span className="text-[10px] text-gray-400 block uppercase">Coherence</span>
                                <span className="text-lg font-mono text-cyan-300">{quantumData.coherenceTime}</span>
                             </div>
                        </div>

                        <div className="bg-gray-800/80 p-3 rounded border border-cyan-500/20">
                            <span className="text-[10px] text-gray-400 block uppercase mb-1">Current Optimization Task</span>
                            <p className="text-xs text-white font-medium">{quantumData.currentTask}</p>
                            <div className="mt-2 w-full bg-gray-700 rounded-full h-1.5">
                                <div className="bg-cyan-500 h-1.5 rounded-full" style={{ width: `${quantumData.load}%` }}></div>
                            </div>
                            <div className="flex justify-end mt-1">
                                <span className="text-[9px] text-cyan-400">{quantumData.load}% Load</span>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="flex items-center justify-center flex-grow text-gray-500 text-xs">Initializing Quantum Core...</div>
                )}
                <div className="mt-4 pt-2 border-t border-cyan-500/20 text-center">
                    <p className="text-[10px] text-cyan-400 font-mono tracking-widest uppercase">IP Creation: Jhoana Cabana</p>
                </div>
            </div>
        </div>
    );
};

export default BetaModules;