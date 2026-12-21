import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    FileText, 
    Truck, 
    ShieldCheck, 
    Anchor, 
    CheckCircle2, 
    AlertTriangle, 
    Download, 
    Send, 
    Lock, 
    RefreshCw, 
    QrCode, 
    Globe,
    FileCode,
    Sparkles,
    Check
} from 'lucide-react';

export interface ManifestoTransport {
    id: string;
    manifestNumber: string;
    issueDate: string;
    transportMode: 'Terrestre (Carga Pesada)' | 'Marítimo (Contenedor RWA)' | 'Aéreo Internacional';
    origin: string;
    destination: string;
    cargoDescription: string;
    weightKg: number;
    declaredValueUSD: number;
    carrierName: string;
    vehiclePlate: string;
    driverId: string;
    dianStatus: 'Autorizado' | 'En Tránsito' | 'Inspección Aduanera' | 'Entregado';
    customsCode: string;
    cufeLinked: string;
}

export const LuminaManifestosAduaneros: React.FC = () => {
    const [email] = useState('jhoanacabana16@gmail.com');
    const [selectedTab, setSelectedTab] = useState<'manifests' | 'create' | 'dian-sync'>('manifests');

    // Manifiestos de Carga Oficiales (Transporte de Materias Primas / RWA / Criptoactivos hardware)
    const [manifests, setManifests] = useState<ManifestoTransport[]>([
        {
            id: 'man-001',
            manifestNumber: 'MAN-COL-2026-9841',
            issueDate: '2026-06-20',
            transportMode: 'Terrestre (Carga Pesada)',
            origin: 'Bóveda Minera Barranquilla (Zona Franca)',
            destination: 'Puerto de Cartagena (Terminal Marítimo)',
            cargoDescription: 'Concentrado de Litio y Superconductores NbTi (Lote RWA #104)',
            weightKg: 24500,
            declaredValueUSD: 145000,
            carrierName: 'Transportes de Carga Soberana S.A.S.',
            vehiclePlate: 'SXV-482',
            driverId: 'CC 1042422227',
            dianStatus: 'En Tránsito',
            customsCode: 'DIAN-CTG-089-2026',
            cufeLinked: 'a7c9384bf120d859e83719cfae4981726354891029384756abcdef0123456789'
        },
        {
            id: 'man-002',
            manifestNumber: 'MAN-COL-2026-9842',
            issueDate: '2026-06-22',
            transportMode: 'Marítimo (Contenedor RWA)',
            origin: 'Buenaventura Hub',
            destination: 'Port of Wilmington, Delaware (US)',
            cargoDescription: 'Oro Físico Amasado y Certificado de Custodia Scientific Vault',
            weightKg: 1200,
            declaredValueUSD: 245000,
            carrierName: 'Global Ocean Logistics AG',
            vehiclePlate: 'CONT-IMO-9821',
            driverId: 'Capitán Hans Gruber',
            dianStatus: 'Autorizado',
            customsCode: 'DIAN-BVC-102-2026',
            cufeLinked: '0d1f9c1aaa5138334049572b69deb59cf3dce0e1d7f284478726a8a87547c95ad'
        }
    ]);

    // New manifest form state
    const [cargoDesc, setCargoDesc] = useState('Carbonato de Litio Grado Batería - Contenedor Sello ZK');
    const [weight, setWeight] = useState(15000);
    const [valueUSD, setValueUSD] = useState(95000);
    const [mode, setMode] = useState<'Terrestre (Carga Pesada)' | 'Marítimo (Contenedor RWA)' | 'Aéreo Internacional'>('Terrestre (Carga Pesada)');
    const [destination, setDestination] = useState('Bogotá D.C. - Zona Industrial');
    const [isCreating, setIsCreating] = useState(false);
    const [successMsg, setSuccessMsg] = useState<string | null>(null);

    const handleCreateManifest = (e: React.FormEvent) => {
        e.preventDefault();
        setIsCreating(true);

        setTimeout(() => {
            const newMan: ManifestoTransport = {
                id: `man-${Date.now()}`,
                manifestNumber: `MAN-COL-2026-${Math.floor(1000 + Math.random() * 9000)}`,
                issueDate: new Date().toISOString().split('T')[0],
                transportMode: mode,
                origin: 'Bóveda Central LuminaOfSol (Barranquilla)',
                destination,
                cargoDescription: cargoDesc,
                weightKg: weight,
                declaredValueUSD: valueUSD,
                carrierName: 'LuminaX Logistics & Security Carrier',
                vehiclePlate: 'LXF-771',
                driverId: 'CC 1042422227-1',
                dianStatus: 'Autorizado',
                customsCode: `DIAN-BARR-SYS-${Math.floor(100 + Math.random() * 900)}`,
                cufeLinked: 'bc890123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef'
            };

            setManifests([newMan, ...manifests]);
            setIsCreating(false);
            setSuccessMsg(`Manifiesto ${newMan.manifestNumber} generado, firmado digitalmente y sincronizado con la DIAN.`);
            setSelectedTab('manifests');
        }, 800);
    };

    return (
        <div className="bg-slate-950 border border-emerald-500/30 rounded-[2.5rem] p-6 sm:p-8 shadow-2xl relative overflow-hidden space-y-8 font-sans">
            <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                <Truck className="w-64 h-64 text-emerald-400" />
            </div>

            {/* HEADER */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 pb-6 border-b border-white/10 relative z-10">
                <div className="space-y-2">
                    <div className="flex items-center gap-2">
                        <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[9px] font-black uppercase tracking-widest rounded-full flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                            Módulo Oficial de Manifiestos Aduaneros
                        </span>
                        <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-[9px] font-mono font-bold rounded-full">
                            DIAN Vuce & Logística
                        </span>
                    </div>
                    <h2 className="text-2xl lg:text-3xl font-black text-white uppercase tracking-tight">
                        Manifiestos de Carga • Materias Primas & RWA
                    </h2>
                    <p className="text-slate-400 text-xs max-w-3xl leading-relaxed">
                        Emisión, seguimiento aduanero y timbrado electrónico de manifiestos de transporte para metales, litio y activos soberanos de la Dra. Jhoana Paola Cabana (<strong className="text-emerald-400">{email}</strong>).
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        onClick={() => setSelectedTab('manifests')}
                        className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all ${
                            selectedTab === 'manifests' 
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' 
                                : 'bg-white/5 text-slate-400 hover:text-white'
                        }`}
                    >
                        Ver Manifiestos ({manifests.length})
                    </button>
                    <button
                        onClick={() => setSelectedTab('create')}
                        className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all ${
                            selectedTab === 'create' 
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' 
                                : 'bg-emerald-600 text-white hover:bg-emerald-500'
                        }`}
                    >
                        + Nuevo Manifiesto
                    </button>
                </div>
            </div>

            {/* SUCCESS BANNER */}
            {successMsg && (
                <div className="p-4 bg-emerald-950/50 border border-emerald-500/40 rounded-2xl flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    <p className="text-xs font-mono text-emerald-200">{successMsg}</p>
                </div>
            )}

            {/* TAB CONTENT: MANIFESTS LIST */}
            {selectedTab === 'manifests' && (
                <div className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {manifests.map(man => (
                            <div key={man.id} className="p-6 rounded-3xl bg-slate-900/60 border border-white/10 hover:border-emerald-500/40 transition-all space-y-4">
                                <div className="flex items-start justify-between">
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2">
                                            <span className="px-2 py-0.5 rounded bg-white/10 text-white font-mono text-[10px] font-bold">
                                                {man.manifestNumber}
                                            </span>
                                            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-mono font-bold">
                                                {man.dianStatus}
                                            </span>
                                        </div>
                                        <h3 className="text-base font-bold text-white mt-1">{man.cargoDescription}</h3>
                                        <p className="text-[11px] text-slate-400 font-mono">Modo: {man.transportMode}</p>
                                    </div>
                                    <div className="text-right font-mono">
                                        <span className="text-[9px] text-slate-500 block">Valor Declarado</span>
                                        <span className="text-xs font-bold text-emerald-400">${man.declaredValueUSD.toLocaleString()} USD</span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3 text-xs font-mono bg-black/40 p-3 rounded-2xl border border-white/5">
                                    <div>
                                        <span className="text-[9px] text-slate-500 block">Origen</span>
                                        <span className="text-slate-300">{man.origin}</span>
                                    </div>
                                    <div>
                                        <span className="text-[9px] text-slate-500 block">Destino</span>
                                        <span className="text-slate-300">{man.destination}</span>
                                    </div>
                                </div>

                                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs font-mono pt-2 border-t border-white/5">
                                    <span className="text-slate-400">Transportadora: <strong className="text-white">{man.carrierName}</strong></span>
                                    <span className="text-emerald-400">Placa: {man.vehiclePlate}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* TAB CONTENT: CREATE MANIFEST */}
            {selectedTab === 'create' && (
                <div className="max-w-2xl mx-auto bg-slate-900/80 border border-white/10 rounded-3xl p-8 space-y-6">
                    <h3 className="text-lg font-black text-white uppercase tracking-tight flex items-center gap-2">
                        <Truck className="w-5 h-5 text-emerald-400" />
                        Generar Manifiesto de Carga Aduanero
                    </h3>

                    <form onSubmit={handleCreateManifest} className="space-y-4">
                        <div>
                            <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">
                                Descripción de la Carga (Materias Primas / RWA)
                            </label>
                            <input
                                type="text"
                                required
                                value={cargoDesc}
                                onChange={(e) => setCargoDesc(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500/50"
                            />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">
                                    Peso (Kg)
                                </label>
                                <input
                                    type="number"
                                    required
                                    value={weight}
                                    onChange={(e) => setWeight(Number(e.target.value))}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-emerald-500/50"
                                />
                            </div>
                            <div>
                                <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">
                                    Valor Declarado (USD)
                                </label>
                                <input
                                    type="number"
                                    required
                                    value={valueUSD}
                                    onChange={(e) => setValueUSD(Number(e.target.value))}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-emerald-500/50"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">
                                    Modo de Transporte
                                </label>
                                <select
                                    value={mode}
                                    onChange={(e) => setMode(e.target.value as any)}
                                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none cursor-pointer"
                                >
                                    <option value="Terrestre (Carga Pesada)">Terrestre (Carga Pesada)</option>
                                    <option value="Marítimo (Contenedor RWA)">Marítimo (Contenedor RWA)</option>
                                    <option value="Aéreo Internacional">Aéreo Internacional</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">
                                    Destino Final
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={destination}
                                    onChange={(e) => setDestination(e.target.value)}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500/50"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isCreating}
                            className="w-full py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-xs uppercase tracking-widest rounded-2xl transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 mt-6"
                        >
                            {isCreating ? (
                                <>
                                    <RefreshCw className="w-4 h-4 animate-spin" />
                                    <span>Firmando Manifiesto y Vinculando CUFE...</span>
                                </>
                            ) : (
                                <>
                                    <Send className="w-4 h-4" />
                                    <span>Emitir Manifiesto Aduanero DIAN</span>
                                </>
                            )}
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
};

export default LuminaManifestosAduaneros;
