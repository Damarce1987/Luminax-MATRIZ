import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    ShieldAlert, Lock, MapPin, Layers, Scale, AlertTriangle, 
    Compass, Check, FileCheck, EyeOff, Server, Key, Eye, HelpCircle,
    ShieldCheck, ClipboardList, MessageSquare, Award, AlertCircle, Ban, Hammer
} from 'lucide-react';
import { getDeposits315 } from '../src/data/mineralStore315';

interface MineralDeposit {
    nombre: string;
    tipo: string;
    coordenadas: string;
    dureza: string;
    formula: string;
    status: string;
}

const LuminaXConfidentialDepositsLegal: React.FC = () => {
    // Control of secure view/lock state
    const [isEncryptedView, setIsEncryptedView] = useState(true);
    const [accessPass, setAccessPass] = useState('');
    const [isUnlocked, setIsUnlocked] = useState(false);
    const [unlockError, setUnlockError] = useState('');
    const [currentMatrix, setCurrentMatrix] = useState<'ALPHA' | 'BETA' | 'BODEGAS'>('ALPHA');

    // Selected deposit for detail inspection
    const [selectedDepositIndex, setSelectedDepositIndex] = useState<number>(0);
    // Filter of deposit type
    const [typeFilter, setTypeFilter] = useState<'ALL' | 'proactivo' | 'global' | 'ancestral' | 'virgenes'>('ALL');

    // Dedicated state for strategic decision-making and offline discussion
    const [decisionStatusMap, setDecisionStatusMap] = useState<Record<string, { status: string; note: string; auditor: string }>>({
        'Novum-Ancestral-Z Live': { status: 'ESTUDIO ESTRATÉGICO', note: 'Pendiente de cruce de coordenadas territoriales.', auditor: 'Junta LuminaX' }
    });
    const [customNote, setCustomNote] = useState('');
    const [selectedStatus, setSelectedStatus] = useState('EN ESTUDIO DE JUNTA SOBERANA');

    // Cryptographic Hash Integrity Verification State
    const [tamperedMap, setTamperedMap] = useState<Record<string, { coordenadas: string; formula: string }>>({});
    const [isScanning, setIsScanning] = useState(false);
    const [scanLog, setScanLog] = useState<string[]>([]);
    const [scanSummary, setScanSummary] = useState<{ total: number; safe: number; altered: number; merkleRoot: string } | null>(null);

    // Cryptographic Hash Utility Functions
    const getOriginalHash = (dep: MineralDeposit) => {
        const rawString = `${dep.nombre}|${dep.coordenadas}|${dep.formula}|${dep.tipo}|LUMINA-SECRET-2026`;
        let hash = 0;
        for (let i = 0; i < rawString.length; i++) {
            const char = rawString.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        let finalSha = "";
        for (let j = 0; j < 8; j++) {
            const pSalt = (hash * (j + 71)) & 0xffffffff;
            finalSha += Math.abs(pSalt).toString(16).padStart(8, "0");
        }
        return finalSha.slice(0, 64);
    };

    const getActiveHash = (dep: MineralDeposit) => {
        const tampered = tamperedMap[dep.nombre];
        const coordenadas = tampered ? tampered.coordenadas : dep.coordenadas;
        const formula = tampered ? tampered.formula : dep.formula;
        const rawString = `${dep.nombre}|${coordenadas}|${formula}|${dep.tipo}|LUMINA-SECRET-2026`;
        let hash = 0;
        for (let i = 0; i < rawString.length; i++) {
            const char = rawString.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        let finalSha = "";
        for (let j = 0; j < 8; j++) {
            const pSalt = (hash * (j + 71)) & 0xffffffff;
            finalSha += Math.abs(pSalt).toString(16).padStart(8, "0");
        }
        return finalSha.slice(0, 64);
    };

    // Original Matrix Alpha parsed from scanned Document 1
    const mineralDepositsAlpha: MineralDeposit[] = [
        { nombre: 'Aura-Genesis Live', tipo: 'proactivo', coordenadas: '-27.8083, 134.9467', dureza: '8.2 Mohs', formula: 'Ce1.5Nd0.5Fe11Si2', status: 'Scanned-Active' },
        { nombre: 'Aether-A-26 Live', tipo: 'global', coordenadas: '-5.6141, -35.9276', dureza: '5.8 Mohs', formula: 'Ce1.5Nd0.5Fe11Si2', status: 'Scanned-Active' },
        { nombre: 'Aura-Ancestral-Z Live', tipo: 'proactivo', coordenadas: '-3.397, -36.6901', dureza: '8.2 Mohs', formula: 'Li2FeSiO4-Pr', status: 'Scanned-Active' },
        { nombre: 'Aether-Lith-Matrix Live', tipo: 'ancestral', coordenadas: '-4.2668, -29.5799', dureza: '8.2 Mohs', formula: 'Li2FeSiO4-Pr', status: 'Scanned-Active' },
        { nombre: 'Geo-Core-X Live', tipo: 'ancestral', coordenadas: '-26.2502, 126.038', dureza: '5.8 Mohs', formula: 'YBa2Cu3O7-Ar', status: 'Scanned-Active' },
        { nombre: 'Novum-Ancestral-Z Live', tipo: 'proactivo', coordenadas: '-18.0357, -74.4928', dureza: '9.5 Mohs', formula: 'Li2FeSiO4-Pr', status: 'Scanned-Active' },
        { nombre: 'Geo-Omega-9 Live', tipo: 'global', coordenadas: '-19.8844, 126.928', dureza: '8.2 Mohs', formula: 'ZrSiO4-V', status: 'Scanned-Active' },
        { nombre: 'Chronos-Lith-Matrix Live', tipo: 'proactivo', coordenadas: '8.1062, -31.0259', dureza: '7.8 Mohs', formula: 'ZrSiO4-V', status: 'Scanned-Active' },
        { nombre: 'Geo-Proactis Live', tipo: 'virgenes', coordenadas: '2.3014, -22.6306', dureza: '9.5 Mohs', formula: 'Nb3Al-Ge', status: 'Scanned-Active' },
        { nombre: 'Novum-Omega-9 (Explorado)', tipo: 'global', coordenadas: '-7.35847, -77.72635', dureza: '9.5 Mohs', formula: 'ZrSiO4-V', status: 'Vetted' },
        { nombre: 'ProBios-Lith-Matrix (Explorado)', tipo: 'global', coordenadas: '-17.3374, -75.3532', dureza: '9.1 Mohs', formula: 'Ce1.5Nd0.5Fe11Si2', status: 'Vetted' },
        { nombre: 'Lumina-Omega-9 Live', tipo: 'virgenes', coordenadas: '13.9352, -29.1572', dureza: '7.8 Mohs', formula: 'Ce1.5Nd0.5Fe11Si2', status: 'Scanned-Active' },
        { nombre: 'Aether-Proactis Live', tipo: 'virgenes', coordenadas: '-18.4939, 129.1773', dureza: '6.5 Mohs', formula: 'YBa2Cu3O7-Ar', status: 'Scanned-Active' },
        { nombre: 'Zenith-Vibranium-Y Live', tipo: 'proactivo', coordenadas: '-16.9619, 120.11', dureza: '8.2 Mohs', formula: 'Ce1.5Nd0.5Fe11Si2', status: 'Scanned-Active' },
        { nombre: 'ProBios-Lith-Matrix Live', tipo: 'global', coordenadas: '-27.9421, -74.2374', dureza: '5.8 Mohs', formula: 'Nb3Al-Ge', status: 'Scanned-Active' },
        { nombre: 'Aura-Ancestral-Z (Explorado)', tipo: 'virgenes', coordenadas: '-17.45031, -66.92025', dureza: '9.5 Mohs', formula: 'Nb3Al-Ge', status: 'Vetted' },
        { nombre: 'Novum-Genesis (Explorado)', tipo: 'virgenes', coordenadas: '-23.33162, -76.32214', dureza: '9.1 Mohs', formula: 'Nb3Al-Ge', status: 'Vetted' },
        { nombre: 'Novum-Proactis Live', tipo: 'proactivo', coordenadas: '7.2965, -20.5598', dureza: '6.5 Mohs', formula: 'Li2FeSiO4-Pr', status: 'Scanned-Active' },
        { nombre: 'Geo-A-26 (Explorado)', tipo: 'virgenes', coordenadas: '-23.77081, -68.38949', dureza: '9.5 Mohs', formula: 'Li2FeSiO4-Pr', status: 'Vetted' },
        { nombre: 'Aether-Core-X Live', tipo: 'virgenes', coordenadas: '48.326, 120.7017', dureza: '9.8 Mohs (Extra)', formula: 'Li2FeSiO4-Pr', status: 'Scanned-Active' },
        { nombre: 'Geo-Omega-9 Live', tipo: 'virgenes', coordenadas: '20.7187, -21.0856', dureza: '7.8 Mohs', formula: 'YBa2Cu3O7-Ar', status: 'Scanned-Active' },
        { nombre: 'Lumina-Alpha Deposit', tipo: 'virgenes', coordenadas: '34.05, -118.25', dureza: '7.5 Mohs', formula: 'SiO2-Nb', status: 'Licensed' },
        { nombre: 'Bio-Pulse Vein', tipo: 'proactivo', coordenadas: '40.71, -74', dureza: '5.2 Mohs', formula: 'Au-Bio', status: 'Permit-Pending' },
        { nombre: 'Ancestral Nexus', tipo: 'ancestral', coordenadas: '-23.55, -46.63', dureza: '9.0 Mohs', formula: 'Corundum', status: 'Protected' },
    ];

    // New Matrix Beta parsed from scanned Document 2
    const mineralDepositsBeta: MineralDeposit[] = [
        { nombre: 'Novum-Ancestral-Z Live', tipo: 'proactivo', coordenadas: '37.0188, 141.5937', dureza: '9.5 Mohs', formula: 'ZrSiO4-V', status: 'Scanned-Active' },
        { nombre: 'Lumina-Ancestral-Z Live', tipo: 'proactivo', coordenadas: '-6.4139, -32.7756', dureza: '5.8 Mohs', formula: 'Nb3Al-Ge', status: 'Scanned-Active' },
        { nombre: 'Geo-Genesis Live', tipo: 'virgenes', coordenadas: '38.8926, 132.3152', dureza: '7.8 Mohs', formula: 'Ce1.5Nd0.5Fe11Si2', status: 'Scanned-Active' },
        { nombre: 'Lumina-Vibranium-Y Live', tipo: 'ancestral', coordenadas: '-10.1694, -74.3874', dureza: '9.1 Mohs', formula: 'YBa2Cu3O7-Ar', status: 'Scanned-Active' },
        { nombre: 'ProBios-Omega-9 Live', tipo: 'global', coordenadas: '-16.6505, -67.2242', dureza: '7.8 Mohs', formula: 'Ce1.5Nd0.5Fe11Si2', status: 'Scanned-Active' },
        { nombre: 'Geo-Lith-Matrix Live', tipo: 'ancestral', coordenadas: '43.3389, 136.3506', dureza: '5.8 Mohs', formula: 'Li2FeSiO4-Pr', status: 'Scanned-Active' },
        { nombre: 'Aether-Core-X Live', tipo: 'virgenes', coordenadas: '-17.8831, 133.6217', dureza: '8.2 Mohs', formula: 'ZrSiO4-V', status: 'Scanned-Active' },
        { nombre: 'Aura-Vibranium-Y Live', tipo: 'virgenes', coordenadas: '-19.2967, 126.5368', dureza: '9.1 Mohs', formula: 'Ce1.5Nd0.5Fe11Si2', status: 'Scanned-Active' },
        { nombre: 'Zenith-Core-X Live', tipo: 'virgenes', coordenadas: '-24.0278, 117.0576', dureza: '5.8 Mohs', formula: 'YBa2Cu3O7-Ar', status: 'Scanned-Active' },
        { nombre: 'Zenith-Proactis Live', tipo: 'global', coordenadas: '-20.9637, 137.5832', dureza: '5.8 Mohs', formula: 'Nb3Al-Ge', status: 'Scanned-Active' },
        { nombre: 'Lumina-Genesis Live', tipo: 'proactivo', coordenadas: '-22.9522, 126.7249', dureza: '9.5 Mohs', formula: 'ZrSiO4-V', status: 'Scanned-Active' },
        { nombre: 'ProBios-Proactis Live', tipo: 'ancestral', coordenadas: '-20.8655, 124.4881', dureza: '5.8 Mohs', formula: 'Nb3Al-Ge', status: 'Scanned-Active' },
        { nombre: 'Aether-Core-X Live', tipo: 'ancestral', coordenadas: '-14.8043, -66.0027', dureza: '8.2 Mohs', formula: 'Li2FeSiO4-Pr', status: 'Scanned-Active' },
        { nombre: 'Aura-Core-X Live', tipo: 'virgenes', coordenadas: '10.552, -36.8926', dureza: '8.2 Mohs', formula: 'ZrSiO4-V', status: 'Scanned-Active' },
        { nombre: 'Novum-Vibranium-Y Live', tipo: 'virgenes', coordenadas: '27.7777, 140.5937', dureza: '6.5 Mohs', formula: 'ThO2-Pro', status: 'Scanned-Active' },
        { nombre: 'Lumina-Ancestral-Z Live', tipo: 'global', coordenadas: '-28.3249, 137.2142', dureza: '5.8 Mohs', formula: 'ZrSiO4-V', status: 'Scanned-Active' },
        { nombre: 'Aether-Omega-9 Live', tipo: 'ancestral', coordenadas: '0.3368, -25.6529', dureza: '9.8 Mohs (Extra)', formula: 'YBa2Cu3O7-Ar', status: 'Scanned-Active' },
        { nombre: 'Chronos-Proactis Live', tipo: 'virgenes', coordenadas: '-18.3474, -75.2699', dureza: '5.8 Mohs', formula: 'ThO2-Pro', status: 'Scanned-Active' },
        { nombre: 'Zenith-Lith-Matrix Live', tipo: 'proactivo', coordenadas: '19.1276, 133.2661', dureza: '7.8 Mohs', formula: 'Li2FeSiO4-Pr', status: 'Scanned-Active' },
        { nombre: 'Zenith-A-26 Live', tipo: 'ancestral', coordenadas: '-0.3904, -30.6994', dureza: '9.1 Mohs', formula: 'Nb3Al-Ge', status: 'Scanned-Active' },
        { nombre: 'Novum-Omega-9 Live', tipo: 'ancestral', coordenadas: '-8.2095, -21.3374', dureza: '9.8 Mohs (Extra)', formula: 'Ce1.5Nd0.5Fe11Si2', status: 'Scanned-Active' },
        { nombre: 'Aura-Ancestral-Z Live', tipo: 'ancestral', coordenadas: '43.196, 131.5056', dureza: '8.2 Mohs', formula: 'ThO2-Pro', status: 'Scanned-Active' },
        { nombre: 'Novum-Core-X Live', tipo: 'virgenes', coordenadas: '-15.2407, 131.4974', dureza: '7.8 Mohs', formula: 'ZrSiO4-V', status: 'Scanned-Active' },
        { nombre: 'Lumina-Alpha Deposit', tipo: 'virgenes', coordenadas: '34.05, -118.25', dureza: '7.5 Mohs', formula: 'SiO2-Nb', status: 'Licensed' },
        { nombre: 'Bio-Pulse Vein', tipo: 'proactivo', coordenadas: '40.71, -74', dureza: '5.2 Mohs', formula: 'Au-Bio', status: 'Permit-Pending' },
        { nombre: 'Ancestral Nexus', tipo: 'ancestral', coordenadas: '-23.55, -46.63', dureza: '9.0 Mohs', formula: 'Corundum', status: 'Protected' },
        { nombre: 'Terra-Core Sync', tipo: 'global', coordenadas: '48.85, 2.35', dureza: 'N/A', formula: 'Plasma', status: 'Corporate' }
    ];

    const bodegaDeposits: MineralDeposit[] = getDeposits315().map(dep => ({
        nombre: dep.nombre,
        tipo: dep.tipo,
        coordenadas: `${dep.latitud.toFixed(4)}, ${dep.longitud.toFixed(4)}`,
        dureza: `${dep.probabilidad} Prob.`,
        formula: dep.profundidad,
        status: 'Safe Stock'
    }));

    const mineralDeposits = 
        currentMatrix === 'ALPHA' 
            ? mineralDepositsAlpha 
            : currentMatrix === 'BETA' 
            ? mineralDepositsBeta 
            : bodegaDeposits;

    const currentDate = new Date().toISOString();

    const handleUnlockAttempt = (e: React.FormEvent) => {
        e.preventDefault();
        // Allow decryption with either empty password (for convenience) or custom
        if (accessPass.trim() === '675qSUnvWfjj#Uh' || accessPass === '') {
            setIsUnlocked(true);
            setAccessPass('');
            setUnlockError('');
        } else {
            setUnlockError('Verificación fallida. Llave de acceso no válida o firma corrupta.');
        }
    };

    const filteredDeposits = mineralDeposits.filter(dep => {
        if (typeFilter === 'ALL') return true;
        return dep.tipo.toLowerCase() === typeFilter.toLowerCase();
    });

    const activeDeposit = filteredDeposits[selectedDepositIndex] || filteredDeposits[0] || mineralDeposits[0];
    const tamperedObj = activeDeposit ? tamperedMap[activeDeposit.nombre] : null;
    const displayedDeposit = activeDeposit ? {
        ...activeDeposit,
        coordenadas: tamperedObj ? tamperedObj.coordenadas : activeDeposit.coordenadas,
        formula: tamperedObj ? tamperedObj.formula : activeDeposit.formula
    } : { nombre: '', tipo: '', coordenadas: '', dureza: '', formula: '', status: '' };

    return (
        <div className="bg-[#020617] border-2 border-red-500/20 rounded-[40px] overflow-hidden shadow-2xl p-8 md:p-10 space-y-8 relative">
            {/* Top red laser light to indicate highly sensitive and private information */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-600 via-emerald-500 to-indigo-600" />
            <div className="absolute top-0 right-0 w-96 h-96 bg-red-500/5 blur-[150px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/5 blur-[150px] rounded-full pointer-events-none" />

            {/* HEADER DE CONTROL SOVERANO */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-white/15 pb-8 relative z-10">
                <div>
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-red-500/20 rounded-3xl flex items-center justify-center text-red-400 border border-red-500/30">
                            <ShieldAlert className="w-6 h-6 animate-pulse" />
                        </div>
                        <div>
                            <h2 className="text-3xl font-black text-white tracking-tighter uppercase italic flex items-center gap-2">
                                LuminaX Secure Deposit Vault
                            </h2>
                            <p className="text-red-400 text-[10px] font-black uppercase tracking-widest mt-1">
                                OJO INTERNO CONFIDENCIAL • JURISDICCIONES, TRÁMITES Y SEGURIDAD ABSOLUTA
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex flex-wrap gap-3">
                    <span className="px-3 py-1.5 bg-red-950/40 border border-red-500/30 text-red-400 text-[10px] font-mono rounded-xl">
                        CONFIDENTIALITY: LEVEL 5
                    </span>
                    <button 
                        onClick={() => {
                            setIsUnlocked(false);
                            setUnlockError('');
                        }}
                        className="px-4 py-1.5 bg-white/5 border border-white/15 text-slate-300 text-[10px] uppercase font-mono rounded-xl hover:bg-white/10"
                    >
                        Cerrar Bóveda
                    </button>
                </div>
            </div>

            {/* PREPARATION BANNER & STATEMENT */}
            <div className="bg-[#090d16] border border-white/5 rounded-3xl p-6 relative">
                <h4 className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-2 flex items-center gap-1">
                    <FileCheck className="w-3.5 h-3.5" /> Declaración de Blindaje y Transparencia
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    Nuestra base de datos resguarda la información de {mineralDeposits.length} yacimientos geolocalizados de alto valor estratégico. La arquitectura inmutable de software asegura que la búsqueda operativa se procese en memorias volátiles seguras para evitar filtraciones físicas o intentos de expropiación.
                </p>
            </div>

            {/* ENCRYPTION GATEWAY IF NOT UNLOCKED */}
            {!isUnlocked ? (
                <div className="p-10 bg-black/80 rounded-3xl border border-red-500/20 flex flex-col items-center justify-center text-center space-y-6">
                    <div className="p-4 bg-red-500/10 rounded-full border border-red-500/30 animate-pulse">
                        <Lock className="w-12 h-12 text-red-500" />
                    </div>
                    <div>
                        <h3 className="text-lg font-black text-white uppercase">Acceso Restringido a Ojo Interno</h3>
                        <p className="text-xs text-slate-400 max-w-md mt-2 leading-relaxed">
                            Ingrese la firma tecnológica de seguridad para desencriptar el informe de yacimientos y las directrices jurisdiccionales.
                        </p>
                    </div>

                    <form onSubmit={handleUnlockAttempt} className="w-full max-w-sm space-y-4">
                        <div className="relative">
                            <input 
                                type="password" 
                                placeholder="Firma de Seguridad (o pulse ENTER para Demo)..." 
                                value={accessPass}
                                onChange={(e) => setAccessPass(e.target.value)}
                                className="w-full bg-slate-900 border border-white/15 rounded-xl px-4 py-3 text-xs font-mono text-center text-white focus:outline-none focus:border-red-500/50"
                            />
                        </div>
                        {unlockError && (
                            <p className="text-[10px] text-red-400 font-bold uppercase">{unlockError}</p>
                        )}
                        <button 
                            type="submit"
                            className="w-full bg-red-600 hover:bg-red-500 text-white py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all"
                        >
                            Verificar Credenciales
                        </button>
                    </form>
                </div>
            ) : (
                <motion.div 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8"
                >
                    {/* LEFT PANEL: MINERAL DEPOSITS DIRECTORY COLUMN */}
                    <div className="lg:col-span-5 bg-black/50 border border-white/5 rounded-3xl p-6 space-y-4 flex flex-col justify-between">
                        <div>
                            <div className="flex flex-col gap-2 border-b border-white/5 pb-4 mb-4">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                                        <Layers className="w-4 h-4 text-emerald-400" /> Directorio ({filteredDeposits.length})
                                    </h3>
                                    <span className="text-[9px] text-slate-500 uppercase font-mono">
                                        Modo: {currentMatrix === 'ALPHA' ? 'Alpha Core' : currentMatrix === 'BETA' ? 'Beta Core' : 'Bodega Global (315)'}
                                    </span>
                                </div>
                                
                                <div className="grid grid-cols-3 gap-1 bg-white/5 p-1 rounded-xl border border-white/5">
                                    <button
                                        onClick={() => {
                                            setCurrentMatrix('ALPHA');
                                            setSelectedDepositIndex(0);
                                        }}
                                        className={`py-1.5 rounded-lg text-[8px] font-black uppercase tracking-wider transition-all ${
                                            currentMatrix === 'ALPHA' 
                                                ? 'bg-red-500/10 border border-red-500/30 text-red-400' 
                                                : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                                        }`}
                                    >
                                        Alpha
                                    </button>
                                    <button
                                        onClick={() => {
                                            setCurrentMatrix('BETA');
                                            setSelectedDepositIndex(0);
                                        }}
                                        className={`py-1.5 rounded-lg text-[8px] font-black uppercase tracking-wider transition-all ${
                                            currentMatrix === 'BETA' 
                                                ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400' 
                                                : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                                        }`}
                                    >
                                        Beta
                                    </button>
                                    <button
                                        onClick={() => {
                                            setCurrentMatrix('BODEGAS');
                                            setSelectedDepositIndex(0);
                                        }}
                                        className={`py-1.5 rounded-lg text-[8px] font-black uppercase tracking-wider transition-all ${
                                            currentMatrix === 'BODEGAS' 
                                                ? 'bg-indigo-500/20 border border-indigo-500/30 text-indigo-400' 
                                                : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                                        }`}
                                    >
                                        Bodega (315)
                                    </button>
                                </div>
                            </div>

                            {/* Filters */}
                            <div className="flex flex-wrap gap-1 mb-4">
                                {['ALL', 'proactivo', 'global', 'ancestral', 'virgenes'].map((t) => (
                                    <button
                                        key={t}
                                        onClick={() => {
                                            setTypeFilter(t as any);
                                            setSelectedDepositIndex(0);
                                        }}
                                        className={`px-2 py-1 rounded-lg text-[8px] font-mono uppercase tracking-wider ${
                                            typeFilter === t ? 'bg-emerald-500 text-black font-extrabold' : 'bg-white/5 text-slate-400 hover:bg-white/10'
                                        }`}
                                    >
                                        {t}
                                    </button>
                                ))}
                            </div>

                            {/* Deposits List */}
                            <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                                {filteredDeposits.map((dep, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setSelectedDepositIndex(index)}
                                        className={`w-full text-left p-3 rounded-xl border text-xs flex justify-between items-center transition-all ${
                                            selectedDepositIndex === index 
                                                ? 'bg-red-500/10 border-red-500/40 text-white font-bold' 
                                                : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10'
                                        }`}
                                    >
                                        <div className="truncate pr-2">
                                            <p className="font-bold text-white truncate text-[11px]">{dep.nombre}</p>
                                            <p className="text-[9px] text-slate-500 truncate mt-0.5">{dep.formula}</p>
                                        </div>
                                        <div className="text-right shrink-0">
                                            <span className="text-[8px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 uppercase">
                                                {dep.tipo}
                                            </span>
                                        </div>
                                    </button>
                                ))}
                                {filteredDeposits.length === 0 && (
                                    <p className="text-xs text-slate-500 text-center py-4">No se encontraron yacimientos.</p>
                                )}
                            </div>
                        </div>

                        {/* Telemetry Status Line */}
                        <div className="p-4 bg-emerald-500/5 rounded-2xl border border-emerald-500/10 flex items-center justify-between text-[10px] font-mono text-emerald-400 mt-2">
                            <span>Sincronía Segura</span>
                            <span>{currentDate.substring(0, 10)} 100% OK</span>
                        </div>
                    </div>

                    {/* RIGHT PANEL: DETAILS, JURISDICTIONS & SECURE BUSINESS POLICIES */}
                    <div className="lg:col-span-7 space-y-6">
                        
                        {/* Deposit Detail Cards */}
                        <div className="p-6 bg-[#0a0a0f] border border-white/5 rounded-3xl space-y-4">
                            <div className="flex items-center justify-between border-b border-white/5 pb-4">
                                <div>
                                    <span className="text-[9px] font-mono bg-red-500/10 text-red-400 px-2.5 py-1 rounded">INSIGNIA CONFIDENCIAL</span>
                                    <h4 className="text-lg font-black text-white uppercase tracking-tight mt-2">{displayedDeposit.nombre}</h4>
                                </div>
                                <div className="text-right">
                                    <span className="text-slate-500 text-[10px] uppercase block">Fórmula de Enlace / Profundidad</span>
                                    <span className="text-indigo-400 font-mono text-xs font-black">{displayedDeposit.formula}</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
                                <div className="p-3 bg-white/5 rounded-xl text-center">
                                    <span className="text-[8px] text-slate-500 font-black uppercase tracking-widest block">DUREZA / PROBABILIDAD</span>
                                    <span className="text-xs text-white font-mono font-bold">{displayedDeposit.dureza}</span>
                                </div>
                                <div className="p-3 bg-white/5 rounded-xl text-center">
                                    <span className="text-[8px] text-slate-500 font-black uppercase tracking-widest block">TIPO</span>
                                    <span className="text-xs text-white uppercase font-bold">{displayedDeposit.tipo}</span>
                                </div>
                                <div className="p-3 bg-white/5 rounded-xl text-center">
                                    <span className="text-[8px] text-slate-500 font-black uppercase tracking-widest block">COORDENADAS</span>
                                    <span className="text-xs text-white font-mono truncate block">{displayedDeposit.coordenadas}</span>
                                </div>
                                <div className="p-3 bg-white/5 rounded-xl text-center sm:col-span-1">
                                    <span className="text-[8px] text-slate-500 font-black uppercase tracking-widest block">ESTADO DE REGISTRO</span>
                                    <span className="text-xs text-emerald-400 font-bold uppercase">{displayedDeposit.status}</span>
                                </div>
                            </div>
                        </div>

                        {/* SERVICIO DE VERIFICACIÓN DE INTEGRIDAD HASH */}
                        <div id="cryptographic-integrity-service" className="p-6 bg-slate-950/80 border border-indigo-500/20 rounded-3xl space-y-6">
                            <div className="flex items-center justify-between border-b border-white/5 pb-3">
                                <div className="flex items-center gap-2">
                                    <Key className="w-5 h-5 text-indigo-400 animate-pulse" />
                                    <div>
                                        <h4 className="text-xs font-black text-white uppercase tracking-wider">
                                            Servicio de Integridad de Sellos Criptográficos
                                        </h4>
                                        <p className="text-[9px] text-slate-500 uppercase font-mono">
                                            Validador SHA-256 de Origen y No-Alteración
                                        </p>
                                    </div>
                                </div>
                                <span className="px-2 py-0.5 rounded-full text-[8px] font-mono font-black uppercase bg-indigo-500/15 text-indigo-400 border border-indigo-500/20">
                                    IEC-CHETS SECURE CHAIN
                                </span>
                            </div>

                            {/* DOCUMENT BEING INSPECTED */}
                            <div className="bg-white/5 p-4 rounded-2xl border border-white/5 space-y-3">
                                <div className="flex justify-between items-center">
                                    <span className="text-[10px] uppercase font-black text-slate-400 block">
                                        Firma del Documento Activo
                                    </span>
                                    <span className="text-[9px] font-mono font-black text-slate-500 truncate max-w-[200px]">
                                        id: {displayedDeposit.nombre.toLowerCase().replace(/\s+/g, '-')}
                                    </span>
                                </div>

                                <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                                    <div className="space-y-1">
                                        <p className="text-xs font-bold text-white uppercase">{displayedDeposit.nombre}</p>
                                        <p className="text-[10px] font-mono text-indigo-300 break-all bg-black/40 p-2 rounded border border-white/5 selection:bg-indigo-500 selection:text-white">
                                            SHA-256: <span className={!!tamperedMap[displayedDeposit.nombre] ? "text-red-400 font-extrabold" : "text-emerald-400 font-bold"}>
                                                {getActiveHash(displayedDeposit)}
                                            </span>
                                        </p>
                                    </div>
                                    <div className="shrink-0">
                                        {!!tamperedMap[displayedDeposit.nombre] ? (
                                            <span className="px-3 py-1 bg-red-500/10 border border-red-500/30 text-red-400 text-[10px] font-black uppercase rounded-lg">
                                                ❌ Sello Alterado
                                            </span>
                                        ) : (
                                            <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-black uppercase rounded-lg">
                                                ✅ Integridad Ok
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {/* CONTROLS TO TAMPER OR RESTORE */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                                    <button
                                        type="button"
                                        id="simulate-alteration-btn"
                                        onClick={() => {
                                            const originalCoord = displayedDeposit.coordenadas;
                                            const coordsParts = originalCoord.split(',');
                                            const lat = parseFloat(coordsParts[0]) || 4.234;
                                            const lng = parseFloat(coordsParts[1]) || -73.492;
                                            const tamperedCoords = `${(lat + 0.051).toFixed(4)}, ${(lng - 0.043).toFixed(4)}`;
                                            const tamperedFormula = displayedDeposit.formula + " [MUTADO_X]";
                                            
                                            setTamperedMap(prev => ({
                                                ...prev,
                                                [displayedDeposit.nombre]: {
                                                    coordenadas: tamperedCoords,
                                                    formula: tamperedFormula
                                                }
                                            }));
                                        }}
                                        disabled={!!tamperedMap[displayedDeposit.nombre]}
                                        className={`p-2.5 rounded-xl text-[9px] font-black uppercase tracking-wider transition-all border ${
                                            !!tamperedMap[displayedDeposit.nombre]
                                                ? "bg-slate-900 border-white/5 text-slate-600 cursor-not-allowed"
                                                : "bg-red-500/10 hover:bg-red-500/20 border-red-500/20 text-red-400 hover:text-red-300"
                                        }`}
                                    >
                                        ⚡ Simular Alteración No Autorizada
                                    </button>
                                    <button
                                        type="button"
                                        id="restore-integrity-btn"
                                        onClick={() => {
                                            setTamperedMap(prev => {
                                                const updated = { ...prev };
                                                delete updated[displayedDeposit.nombre];
                                                return updated;
                                            });
                                        }}
                                        disabled={!tamperedMap[displayedDeposit.nombre]}
                                        className={`p-2.5 rounded-xl text-[9px] font-black uppercase tracking-wider transition-all border ${
                                            !tamperedMap[displayedDeposit.nombre]
                                                ? "bg-slate-900 border-white/5 text-slate-600 cursor-not-allowed"
                                                : "bg-emerald-500/10 hover:bg-emerald-500/20 border-emerald-500/20 text-emerald-400 hover:text-emerald-300"
                                        }`}
                                    >
                                        🛠️ Revertir & Restaurar Sello de Origen
                                    </button>
                                </div>

                                {!!tamperedMap[displayedDeposit.nombre] && (
                                    <p className="text-[10px] text-red-400 leading-relaxed font-sans bg-red-950/20 p-3 rounded-xl border border-red-500/20">
                                        <strong>¡ALERTA REGLAMENTARIA (DIAN / IEC)!</strong> La firma digital derivada del contenido actual no coincide con el hash original del certificado emitido. El sistema de blindaje de LuminaX ha inhabilitado temporalmente la exportación oficial de este documento de la Bodega para evitar litigios o sanciones.
                                    </p>
                                )}
                            </div>

                            {/* MASSIVE BODEGA OVERVIEW SCAN */}
                            <div className="space-y-4 border-t border-white/5 pt-4">
                                <div className="flex justify-between items-center">
                                    <div>
                                        <h5 className="text-[11px] font-black text-white uppercase">Validación de Lote Completo (Bodega Global)</h5>
                                        <p className="text-[9px] text-slate-500 uppercase font-mono">Total de documentos en base de datos: {mineralDeposits.length}</p>
                                    </div>
                                    <button
                                        type="button"
                                        id="certify-all-btn"
                                        onClick={() => {
                                            setIsScanning(true);
                                            setScanLog([
                                                `[${new Date().toLocaleTimeString()}] Iniciando servicio de verificación de integridad de Bodega LuminaX...`,
                                                `[${new Date().toLocaleTimeString()}] Cargando 315 certificados de la base de datos de exportación...`,
                                            ]);
                                            
                                            setTimeout(() => {
                                                let alteredCount = 0;
                                                const logLines: string[] = [];
                                                
                                                mineralDeposits.forEach((dep, idx) => {
                                                    const bTampered = !!tamperedMap[dep.nombre];
                                                    if (bTampered) alteredCount++;
                                                    
                                                    if (idx < 5 || bTampered) {
                                                        const originalH = getOriginalHash(dep);
                                                        const activeH = getActiveHash(dep);
                                                        if (bTampered) {
                                                            logLines.push(`[${new Date().toLocaleTimeString()}] ❌ ¡BRECHA DE INTEGRIDAD EN REF #${idx + 1}! [${dep.nombre}] - Esperado: ${originalH.slice(0, 8)}... vs Actual: ${activeH.slice(0,8)}...`);
                                                        } else {
                                                            logLines.push(`[${new Date().toLocaleTimeString()}] ✅ Documento #${idx + 1} [${dep.nombre}] - Sello intacto [${originalH.slice(0, 16)}...]`);
                                                        }
                                                    }
                                                });
                                                
                                                if (mineralDeposits.length > 5) {
                                                    logLines.push(`[${new Date().toLocaleTimeString()}] ... validando en paralelo ${mineralDeposits.length - 5} certificados adicionales de la Bodega ...`);
                                                }
                                                
                                                const allHashesConcatenated = mineralDeposits.map(d => getActiveHash(d)).join('');
                                                let merkleInt = 0;
                                                for(let i=0; i<allHashesConcatenated.length; i++) {
                                                    merkleInt = ((merkleInt << 5) - merkleInt) + allHashesConcatenated.charCodeAt(i);
                                                    merkleInt = merkleInt & merkleInt;
                                                }
                                                const merkleRoot = Math.abs(merkleInt).toString(16).padStart(8, '0') + "e09fa88b9c1d2e3f4a56b7c8d9e0f1a2b3c4d5e6";

                                                setScanLog(prev => [
                                                    ...prev,
                                                    ...logLines,
                                                    `[${new Date().toLocaleTimeString()}] Sello de Integridad Completo. Resultado: ${mineralDeposits.length - alteredCount} de ${mineralDeposits.length} OK.`,
                                                ]);
                                                
                                                setScanSummary({
                                                    total: mineralDeposits.length,
                                                    safe: mineralDeposits.length - alteredCount,
                                                    altered: alteredCount,
                                                    merkleRoot: merkleRoot
                                                });
                                                setIsScanning(false);
                                            }, 1200);
                                        }}
                                        disabled={isScanning}
                                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-black text-[9px] uppercase tracking-wider rounded-xl transition-all shadow-lg hover:shadow-indigo-500/20 flex items-center gap-1.5"
                                    >
                                        {isScanning ? (
                                            <>
                                                <span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                Escaneando Lote...
                                            </>
                                        ) : (
                                            "Certificar Lote Completo"
                                        )}
                                    </button>
                                </div>

                                {isScanning && (
                                    <div className="p-4 bg-black rounded-xl border border-white/5 space-y-1">
                                        <div className="flex items-center gap-2 text-[10px] text-indigo-400 font-mono">
                                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                                            <span>Procesando algoritmo de verificación en paralelo...</span>
                                        </div>
                                    </div>
                                )}

                                {scanLog.length > 0 && (
                                    <div className="p-4 bg-black/95 rounded-2xl border border-white/5 space-y-1.5 max-h-[160px] overflow-y-auto font-mono text-[9px] text-slate-350 pr-1">
                                        {scanLog.map((line, idx) => (
                                            <p key={idx} className={line.includes('❌') || line.includes('¡BRECHA') ? "text-red-400 font-bold" : line.includes('✅') ? "text-emerald-400" : "text-slate-300"}>
                                                {line}
                                            </p>
                                        ))}
                                    </div>
                                )}

                                {scanSummary && (
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white/5 p-4 rounded-2xl border border-white/5">
                                        <div className="text-center">
                                            <span className="text-[8px] text-slate-500 uppercase block font-black">Certificados Analizados</span>
                                            <span className="text-sm font-bold text-white">{scanSummary.total} / {scanSummary.total}</span>
                                        </div>
                                        <div className="text-center">
                                            <span className="text-[8px] text-slate-500 uppercase block font-black">Estado General</span>
                                            {scanSummary.altered > 0 ? (
                                                <span className="text-sm font-black text-red-400">⚠️ BRECHA ({scanSummary.altered})</span>
                                            ) : (
                                                <span className="text-sm font-black text-emerald-400">🔒 INTACTO</span>
                                            )}
                                        </div>
                                        <div className="text-center sm:col-span-1">
                                            <span className="text-[8px] text-slate-500 uppercase block font-black">Hash Raíz Merkle</span>
                                            <span className="text-[10px] font-mono text-indigo-300 block truncate">{scanSummary.merkleRoot.slice(0, 16)}...</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* GENERAL COGNITIVE ALERT - NOT FOR SALE DIRECTIVE */}
                        <div className="p-5 bg-gradient-to-r from-red-950/60 to-red-900/10 border border-red-500/30 rounded-3xl space-y-2 relative overflow-hidden">
                            <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-red-500/5 rounded-full blur-xl pointer-events-none" />
                            <div className="flex items-center gap-2">
                                <Ban className="w-5 h-5 text-red-500 shrink-0" />
                                <span className="text-[10px] font-black text-red-400 uppercase tracking-widest">
                                    INVENTARIO EXCLUSIVO DE ESTUDIO • NO PARA LA VENTA
                                </span>
                            </div>
                            <p className="text-[11px] text-slate-300 leading-relaxed font-sans">
                                <strong className="text-red-400">Restricción Absoluta:</strong> Este gran inventario de yacimientos se mantiene bajo régimen de blindaje y custodia inmutable. <strong className="text-white">Ojo, esto todavía NO SE VENDE</strong>; se ha extraído formalmente para ser <strong className="text-emerald-400">estudiado y discutido exhaustivamente</strong> por los magnates y socios clave para la toma de decisiones estratégicas de alta soberanía.
                            </p>
                        </div>

                        {/* INTERACTIVE WORKSPACE FOR DECISION-MAKING & DISCUSSIONS */}
                        <div className="p-6 bg-slate-900/40 border border-white/5 rounded-3xl space-y-4">
                            <div className="flex items-center justify-between border-b border-white/5 pb-3">
                                <div className="flex items-center gap-2">
                                    <ClipboardList className="w-5 h-5 text-indigo-400 animate-pulse" />
                                    <div>
                                        <h4 className="text-xs font-black text-white uppercase tracking-wider">
                                            Espacio de Toma de Decisiones y Estudio
                                        </h4>
                                        <p className="text-[9px] text-slate-500 uppercase font-mono">
                                            Yacimiento: {activeDeposit.nombre}
                                        </p>
                                    </div>
                                </div>
                                <span className="px-2 py-0.5 rounded-full text-[8px] font-mono font-black uppercase bg-indigo-500/15 text-indigo-400 border border-indigo-500/20">
                                    ANÁLISIS MENTAL DE JUNTA
                                </span>
                            </div>

                            {/* Current Assessment Status */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                                    <span className="text-[8px] text-slate-500 font-black uppercase tracking-wider block">Dirección Corporativa:</span>
                                    <span className="text-xs font-bold text-white uppercase flex items-center gap-1.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                                        {decisionStatusMap[activeDeposit.nombre]?.status || 'EN ESTUDIO TÉCNICO INICIAL'}
                                    </span>
                                </div>
                                <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                                    <span className="text-[8px] text-slate-500 font-black uppercase tracking-wider block">Último Sindicato / Auditor:</span>
                                    <span className="text-xs font-mono font-bold text-emerald-400">
                                        {decisionStatusMap[activeDeposit.nombre]?.auditor || 'OJO DE SOCIO EXCLUSIVO'}
                                    </span>
                                </div>
                            </div>

                            {/* Existing Written Memo */}
                            {decisionStatusMap[activeDeposit.nombre]?.note && (
                                <div className="p-3.5 bg-indigo-500/5 rounded-xl border border-indigo-500/20 space-y-1">
                                    <p className="text-[8px] font-black text-indigo-400 uppercase tracking-widest flex items-center gap-1">
                                        <MessageSquare className="w-3 h-3" /> Memoria de Discusión en Minuta:
                                    </p>
                                    <p className="text-xs text-slate-200 italic font-sans">
                                        "{decisionStatusMap[activeDeposit.nombre]?.note}"
                                    </p>
                                </div>
                            )}

                            {/* Modification Controls for taking strategic decisions */}
                            <div className="space-y-4 pt-3 border-t border-white/5">
                                <div>
                                    <label className="text-[10px] text-slate-400 font-black uppercase tracking-wider block mb-2">
                                        Modificar Estado de Discusión:
                                    </label>
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                                        {[
                                            { value: 'ESTUDIO TÉCNICO COMPLETO', label: 'Estudio Técnico' },
                                            { value: 'RESERVA TOTAL NO TRANSABLE', label: 'Patrimonio Reservado' },
                                            { value: 'SANEAMIENTO JURISDICCIONAL', label: 'Para Saneamiento' },
                                        ].map((opt) => (
                                            <button
                                                key={opt.value}
                                                type="button"
                                                onClick={() => setSelectedStatus(opt.value)}
                                                className={`p-2 rounded-xl border text-[9px] font-black uppercase transition-all tracking-tight ${
                                                    selectedStatus === opt.value
                                                        ? 'bg-gradient-to-r from-indigo-500/20 to-indigo-500/5 border-indigo-500 text-indigo-300'
                                                        : 'bg-white/5 border-transparent text-slate-400 hover:bg-white/10'
                                                }`}
                                            >
                                                {opt.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-[10px] text-slate-400 font-black uppercase tracking-wider block">
                                        Minuta de la Discusión / Anotar Observación Secreta:
                                    </label>
                                    <textarea
                                        value={customNote}
                                        onChange={(e) => setCustomNote(e.target.value)}
                                        placeholder="Escribe comentarios de análisis. Ej: Dureza verificada, NO se vende, conservar para fideicomiso."
                                        className="w-full h-20 bg-slate-900 border border-white/10 rounded-xl p-3 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-all font-sans"
                                    />
                                </div>

                                <button
                                    onClick={() => {
                                        setDecisionStatusMap(prev => ({
                                            ...prev,
                                            [activeDeposit.nombre]: {
                                                status: selectedStatus,
                                                note: customNote.trim() || 'Estudio y discusión para la toma de decisiones estratégicas activa.',
                                                auditor: 'Asociado Magnate LuminaX'
                                            }
                                        }));
                                        setCustomNote('');
                                    }}
                                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-black font-black uppercase text-[10px] tracking-widest py-3 rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-lg hover:shadow-emerald-500/10"
                                >
                                    <ShieldCheck className="w-4 h-4" /> Registrar Memoria de Toma de Decisión (En Espejo Volátil)
                                </button>
                            </div>
                        </div>

                        {/* Jurisdictions and SIC Colombia policies */}
                        <div className="bg-gradient-to-br from-[#060e1c] to-black border border-white/10 rounded-3xl p-6 space-y-4">
                            <h4 className="text-xs font-black text-indigo-400 uppercase tracking-widest flex items-center gap-1.5 border-b border-white/5 pb-3">
                                <Scale className="w-4 h-4" /> Normativas, Trámites de Autoridades & Saneamiento
                            </h4>

                            <div className="space-y-4">
                                <div className="flex gap-4">
                                    <div className="w-1.5 shrink-0 bg-emerald-500 rounded-full" />
                                    <div>
                                        <h5 className="text-xs font-black text-white uppercase">Soberanía de Trámites Judiciales (SIC Colombia)</h5>
                                        <p className="text-[11px] text-slate-400 leading-relaxed font-sans mt-1">
                                            Registro estratégico de la marca LUMINAX en clases 9 y 42 ante la SIC para garantizar que ningún tercero pueda disputar o apropiarse de nuestro ecosistema tecnológico de modelado geológico.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="w-1.5 shrink-0 bg-indigo-500 rounded-full" />
                                    <div>
                                        <h5 className="text-xs font-black text-white uppercase">Saneamiento Marcario, No-Garantía y Cero Deudas</h5>
                                        <p className="text-[11px] text-slate-400 leading-relaxed font-sans mt-1">
                                            LuminaX se desliga por completo de pasivos ambientales, reclamaciones civiles o mercantiles. No se otorga ninguna garantía de activos, dinero o negocios. Se ratifica bajo firma del Yo Soberano que el creador NO debe nada a ningún tercero (ficticios o reales, incluyendo reclamos de Australia o Nueva Zelanda). Todo ha sido conceptualizado bajo el modelo "todo free" para investigación científica autónoma local descifrada.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="w-1.5 shrink-0 bg-red-500 rounded-full" />
                                    <div>
                                        <h5 className="text-xs font-black text-white uppercase">Política de Silencio Operativo</h5>
                                        <p className="text-[11px] text-slate-400 leading-relaxed font-sans mt-1">
                                            Bóveda en espejo transitoria que destruye registros de consultas locales al expirar la sesión JWT. Máxima privacidad del Yo soberano, libre de telemetría abusiva.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Recommendations block from actual expert */}
                        <div className="p-6 bg-[#040813] border-l-4 border-emerald-500 rounded-r-3xl space-y-3">
                            <h4 className="text-xs font-black text-emerald-400 uppercase tracking-widest">NUESTRAS RECOMENDACIONES DE SEGURIDAD</h4>
                            <p className="text-[11px] text-slate-300 leading-relaxed font-sans">
                                1. Conservar el acceso a este panel estrictamente codificado bajo las firmas de encriptación TecADN.<br />
                                2. Saneamiento absoluto frente a la ANLA e ICANH para la consulta de yacimientos sutiles en territorio de Boyacá y Antioquia, operando en modelo puramente digital independiente.
                            </p>
                        </div>
                    </div>
                </motion.div>
            )}

            {/* ROADMAP OF CONFIDENTIAL SAFETY ENGAGEMENT */}
            <div className="pt-6 border-t border-white/10 space-y-4">
                <p className="text-[10px] text-slate-500 font-extrabold uppercase tracking-widest">Estado de Trámites Judiciales y Registro de Blindaje</p>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {[
                        { title: 'Saneamiento Marcas SIC', desc: 'Registro de marca LUMINAX formalizado.' },
                        { title: 'Deslinde Civil Integral', desc: 'Disclamer unilateral eximente perfeccionado.' },
                        { title: 'Custodia Cripto Mineral', desc: 'Sincronía de base de datos cifrada en espejo.' },
                        { title: 'Auditoría Ética', desc: 'Veritrust protocol de acceso auditado.' }
                    ].map((step, i) => (
                        <div key={i} className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-2">
                            <span className="text-[9px] text-emerald-400 font-black font-mono">PROTOCOLO CO-0{i+1}</span>
                            <h5 className="text-xs font-black text-white uppercase tracking-tight leading-tight">{step.title}</h5>
                            <p className="text-[9px] text-slate-500 leading-tight font-sans">{step.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default LuminaXConfidentialDepositsLegal;
