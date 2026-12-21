import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Shield, ShieldCheck, ShieldAlert, Fingerprint, Lock, CheckCircle2, 
    XCircle, AlertTriangle, FileText, UploadCloud, Users, Search, 
    RefreshCw, Filter, UserCheck, Trash2, Check, X, FileCheck, 
    Database, Activity, Cpu, Sliders, Globe, Terminal, UserPlus, Eye
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

// Verification types and interfaces
export interface BackgroundCheckCase {
    id: string;
    name: string;
    email: string;
    role: 'Empleado' | 'Cliente' | 'Colaborador';
    nationalId: string;
    status: 'Pendiente' | 'Verificando' | 'Aprobado' | 'Sospechoso';
    trustScore: number; // 0 to 100
    lastChecked: string;
    documentsUploaded: string[];
    judicialStatus: 'Limpio' | 'Advertencia' | 'Pendiente' | 'No Verificado';
    financialStatus: 'Verificado' | 'Riesgo' | 'Pendiente';
    mtlsVerified: boolean;
    quantumLedgerHash?: string;
    remarks: string;
}

export interface UploadedDocument {
    id: string;
    name: string;
    type: string;
    size: string;
    hash: string;
    status: 'Scanning' | 'Secured' | 'Rejected';
    timestamp: string;
}

export const IdentityVerificationDashboard: React.FC = () => {
    const { user, setShowProfileModal } = useAppStore();

    // 1. Core States
    const [cases, setCases] = useState<BackgroundCheckCase[]>([
        {
            id: 'CASE-701',
            name: 'Jhoana Cabana',
            email: 'jhoanacabana16@gmail.com',
            role: 'Colaborador',
            nationalId: 'CC-10203040',
            status: 'Aprobado',
            trustScore: 98,
            lastChecked: '2026-06-27 15:30',
            documentsUploaded: ['C.C._Jhoana.pdf', 'NDA_Firmado_Lumina.pdf'],
            judicialStatus: 'Limpio',
            financialStatus: 'Verificado',
            mtlsVerified: true,
            quantumLedgerHash: '0x8f4d9c72e11a3b59b9e8c72810f3c5b367d3e91147aefbc0214a1c5d72f10b3e',
            remarks: 'Linaje Cabana verificado en Medellín. mTLS y OIDC validados contra Keycloak con éxito.'
        },
        {
            id: 'CASE-702',
            name: 'Carlos Mendoza',
            email: 'carlos.mendoza@luminax.io',
            role: 'Empleado',
            nationalId: 'CC-79483721',
            status: 'Verificando',
            trustScore: 45,
            lastChecked: 'Hace unos momentos',
            documentsUploaded: ['ID_Mendoza.jpg'],
            judicialStatus: 'Pendiente',
            financialStatus: 'Pendiente',
            mtlsVerified: false,
            remarks: 'Escaneo de bases de datos de la DIAN y OFAC iniciado en segundo plano por AEGIS.'
        },
        {
            id: 'CASE-703',
            name: 'Inversiones Globales Sol S.A.',
            email: 'contacto@globalsol.com',
            role: 'Cliente',
            nationalId: 'NIT-901234567-8',
            status: 'Pendiente',
            trustScore: 10,
            lastChecked: 'N/A',
            documentsUploaded: [],
            judicialStatus: 'No Verificado',
            financialStatus: 'Pendiente',
            mtlsVerified: false,
            remarks: 'Pendiente de carga de RUT y Acuerdo de Confidencialidad (NDA).'
        },
        {
            id: 'CASE-704',
            name: 'Felipe Restrepo',
            email: 'felipe.rest@antioquia.co',
            role: 'Colaborador',
            nationalId: 'CC-98765432',
            status: 'Sospechoso',
            trustScore: 28,
            lastChecked: '2026-06-25 09:12',
            documentsUploaded: ['CC_Felipe_Pre-load.pdf'],
            judicialStatus: 'Advertencia',
            financialStatus: 'Riesgo',
            mtlsVerified: false,
            quantumLedgerHash: '0x3344ae55bc77df1122aefc8899de0011559988faecdb7711aa12bc443210ffff',
            remarks: 'Advertencia por origen de fondos dudosas en Medellín. mTLS fallido.'
        }
    ]);

    // 2. Search & Filter states
    const [searchQuery, setSearchQuery] = useState('');
    const [roleFilter, setRoleFilter] = useState<'All' | 'Empleado' | 'Cliente' | 'Colaborador'>('All');
    const [statusFilter, setStatusFilter] = useState<'All' | 'Pendiente' | 'Verificando' | 'Aprobado' | 'Sospechoso'>('All');
    const [selectedCase, setSelectedCase] = useState<BackgroundCheckCase | null>(null);

    // 3. Document Uploader states
    const [docType, setDocType] = useState<string>('DNI');
    const [isDragging, setIsDragging] = useState(false);
    const [uploadedDocs, setUploadedDocs] = useState<UploadedDocument[]>([
        {
            id: 'DOC-101',
            name: 'Cedula_Ciudadania_Digital.pdf',
            type: 'Documento de Identidad (C.C.)',
            size: '1.2 MB',
            hash: '0xfa39e44d82b122fbc78a101bcfdf3200ff8e6f156d98eeef110022fba512cd31',
            status: 'Secured',
            timestamp: '2026-06-28 02:44'
        },
        {
            id: 'DOC-102',
            name: 'NDA_Luminaofsol_Firmado.pdf',
            type: 'Acuerdo de Confidencialidad',
            size: '4.8 MB',
            hash: '0xea21d11ca728cbff01e89b271389de7251726aedba729cb115e19cb98f62fa11',
            status: 'Secured',
            timestamp: '2026-06-28 03:12'
        }
    ]);
    const [uploadProgress, setUploadProgress] = useState<number | null>(null);
    const [uploadFileName, setUploadFileName] = useState<string>('');

    // 4. Case creation states
    const [showAddForm, setShowAddForm] = useState(false);
    const [newName, setNewName] = useState('');
    const [newEmail, setNewEmail] = useState('');
    const [newRole, setNewRole] = useState<'Empleado' | 'Cliente' | 'Colaborador'>('Colaborador');
    const [newId, setNewId] = useState('');
    const [newRemarks, setNewRemarks] = useState('');

    // 5. Background Check scanning states
    const [scanningCaseId, setScanningCaseId] = useState<string | null>(null);
    const [scanProgress, setScanProgress] = useState(0);

    // 6. Aegis Interactive state (Soberano)
    const [freqFilter, setFreqFilter] = useState<'RealTime' | 'Hourly' | 'Daily' | 'Manual'>('RealTime');
    const [zeroIntentActive, setZeroIntentActive] = useState(true);
    const [aegisShieldActive, setAegisShieldActive] = useState(true);

    const fileInputRef = useRef<HTMLInputElement>(null);

    // Current Operator profile completion check
    const isOperatorComplete = user?.isProfileComplete || false;
    const operatorScore = isOperatorComplete ? 100 : 35;

    // Filtered cases
    const filteredCases = cases.filter(c => {
        const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              c.nationalId.includes(searchQuery);
        const matchesRole = roleFilter === 'All' || c.role === roleFilter;
        const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
        return matchesSearch && matchesRole && matchesStatus;
    });

    // Handle background check execution
    const runBackgroundCheck = (caseId: string) => {
        setScanningCaseId(caseId);
        setScanProgress(0);

        const interval = setInterval(() => {
            setScanProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    
                    // Complete scan and upgrade score / status
                    setCases(prevCases => prevCases.map(c => {
                        if (c.id === caseId) {
                            const isApproved = Math.random() > 0.15; // 85% success rate
                            return {
                                ...c,
                                status: isApproved ? 'Aprobado' : 'Sospechoso',
                                trustScore: isApproved ? Math.floor(Math.random() * 20) + 80 : Math.floor(Math.random() * 30) + 15,
                                judicialStatus: isApproved ? 'Limpio' : 'Advertencia',
                                financialStatus: isApproved ? 'Verificado' : 'Riesgo',
                                mtlsVerified: isApproved,
                                quantumLedgerHash: '0x' + Array.from({length: 64}, () => Math.floor(Math.random()*16).toString(16)).join(''),
                                lastChecked: 'Hace unos segundos',
                                remarks: isApproved 
                                    ? 'Cotejo heurístico completado. Sin antecedentes negativos en DIAN ni bases criminales. Quantum Ledger actualizado.'
                                    : 'Advertencia generada en auditoría de riesgo. Se detectaron discrepancias OIDC o listas de advertencia.'
                            };
                        }
                        return c;
                    }));

                    setTimeout(() => {
                        setScanningCaseId(null);
                    }, 800);
                    return 100;
                }
                return prev + 10;
            });
        }, 150);
    };

    // Simulate cryptographic hashing
    const generateHash = (filename: string) => {
        let hash = 0;
        for (let i = 0; i < filename.length; i++) {
            hash = (hash << 5) - hash + filename.charCodeAt(i);
            hash |= 0;
        }
        return '0x' + Math.abs(hash).toString(16).padStart(8, '0') + 'ae8d1bc' + Math.floor(Math.random() * 10000000) + 'df02';
    };

    // File Drag & Drop events
    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const processFile = (file: File) => {
        setUploadFileName(file.name);
        setUploadProgress(10);
        
        let progress = 10;
        const interval = setInterval(() => {
            progress += 15;
            if (progress >= 100) {
                clearInterval(interval);
                setUploadProgress(100);
                
                setTimeout(() => {
                    const docLabel = docType === 'DNI' ? 'Documento de Identidad' 
                                   : docType === 'NDA' ? 'Acuerdo de Confidencialidad'
                                   : docType === 'JUDICIAL' ? 'Antecedentes Judiciales'
                                   : 'Registro Tributario (RUT)';

                    const newDoc: UploadedDocument = {
                        id: `DOC-${Math.floor(Math.random() * 800) + 200}`,
                        name: file.name,
                        type: docLabel,
                        size: (file.size / (1024 * 1024)).toFixed(1) + ' MB',
                        hash: generateHash(file.name),
                        status: 'Secured',
                        timestamp: 'Hace unos momentos'
                    };
                    setUploadedDocs(prev => [newDoc, ...prev]);
                    setUploadProgress(null);
                    setUploadFileName('');
                }, 500);
            } else {
                setUploadProgress(progress);
            }
        }, 80);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            processFile(e.dataTransfer.files[0]);
        }
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            processFile(e.target.files[0]);
        }
    };

    const triggerFileSelect = () => {
        fileInputRef.current?.click();
    };

    // Remove document
    const removeDoc = (docId: string) => {
        setUploadedDocs(prev => prev.filter(d => d.id !== docId));
    };

    // Add new case handler
    const handleAddCase = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newName || !newEmail || !newId) return;

        const newCase: BackgroundCheckCase = {
            id: `CASE-${Math.floor(Math.random() * 200) + 710}`,
            name: newName,
            email: newEmail,
            role: newRole,
            nationalId: newId,
            status: 'Pendiente',
            trustScore: 10,
            lastChecked: 'Sin evaluar',
            documentsUploaded: [],
            judicialStatus: 'No Verificado',
            financialStatus: 'Pendiente',
            mtlsVerified: false,
            remarks: newRemarks || 'Expediente creado manualmente. Pendiente de verificación.'
        };

        setCases(prev => [newCase, ...prev]);
        setNewName('');
        setNewEmail('');
        setNewId('');
        setNewRemarks('');
        setShowAddForm(false);
    };

    return (
        <div id="identity-verification-container" className="space-y-8 font-sans">
            {/* Header / Banner Principal */}
            <div className="bg-gradient-to-br from-blue-950/40 via-slate-900 to-indigo-950/40 border border-blue-500/20 rounded-[40px] p-8 md:p-10 backdrop-blur-3xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative z-10">
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-2xl text-blue-400">
                                <Fingerprint className="w-8 h-8" />
                            </div>
                            <div>
                                <h2 className="text-3xl font-black text-white tracking-tight">IdentityVerification</h2>
                                <p className="text-[10px] text-blue-400 font-mono tracking-widest uppercase">
                                    Synapse Infinix Quantum AEGIS Matrix • Trust Control
                                </p>
                            </div>
                        </div>
                        <p className="text-slate-300 text-xs font-mono max-w-2xl leading-relaxed">
                            Módulo unificado de orquestación ética para auditoría, validación de antecedentes y custodia criptográfica de documentación soberana. Conectado al Quantum Ledger de LuminaX para inmutabilidad transaccional.
                        </p>
                    </div>

                    {/* Diales Rápidos */}
                    <div className="flex flex-wrap gap-4">
                        <div className="bg-black/40 border border-white/5 rounded-3xl p-4 min-w-[130px] flex flex-col justify-between">
                            <span className="text-[9px] text-slate-500 font-mono uppercase tracking-wider">AEGIS SHIELD</span>
                            <div className="flex items-center gap-2 mt-2">
                                <div className={`w-2.5 h-2.5 rounded-full ${aegisShieldActive ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`} />
                                <span className="text-xs text-white font-mono font-bold uppercase">{aegisShieldActive ? 'Activo' : 'Inactivo'}</span>
                            </div>
                        </div>
                        <div className="bg-black/40 border border-white/5 rounded-3xl p-4 min-w-[130px] flex flex-col justify-between">
                            <span className="text-[9px] text-slate-500 font-mono uppercase tracking-wider">Filtro Frecuencia</span>
                            <span className="text-xs text-blue-400 font-mono font-bold uppercase mt-2">
                                {freqFilter === 'RealTime' ? 'Tiempo Real' : freqFilter === 'Hourly' ? 'Cada Hora' : freqFilter === 'Daily' ? 'Diario' : 'Manual'}
                            </span>
                        </div>
                        <div className="bg-black/40 border border-white/5 rounded-3xl p-4 min-w-[130px] flex flex-col justify-between">
                            <span className="text-[9px] text-slate-500 font-mono uppercase tracking-wider">Privacidad Yo</span>
                            <span className="text-xs text-emerald-400 font-mono font-bold uppercase mt-2">
                                {zeroIntentActive ? 'Ephemeral' : 'Standard'}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* PANEL IZQUIERDO: Perfil Operador & Matriz Aegis */}
                <div className="lg:col-span-4 space-y-8">
                    {/* Tarjeta Perfil Operador Actual */}
                    <div className="bg-slate-900/60 border border-white/10 rounded-[32px] p-6 space-y-6">
                        <div className="flex items-center justify-between">
                            <h3 className="text-sm font-black text-white uppercase tracking-wider font-mono">
                                Operador del Sistema
                            </h3>
                            <span className={`text-[9px] font-mono font-bold uppercase px-2.5 py-1 rounded-full ${
                                isOperatorComplete ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20 animate-pulse'
                            }`}>
                                {isOperatorComplete ? 'Perfil Verificado' : 'Falta Validación'}
                            </span>
                        </div>

                        {/* Visual Trust Circle Meter */}
                        <div className="flex flex-col items-center py-4">
                            <div className="relative w-32 h-32 flex items-center justify-center">
                                {/* SVG progress circle */}
                                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                                    <circle 
                                        cx="50" cy="50" r="42" 
                                        className="stroke-slate-800 fill-none" 
                                        strokeWidth="6" 
                                    />
                                    <motion.circle 
                                        cx="50" cy="50" r="42" 
                                        className={`fill-none ${isOperatorComplete ? 'stroke-emerald-500' : 'stroke-rose-500'}`}
                                        strokeWidth="6" 
                                        strokeDasharray="263.8"
                                        initial={{ strokeDashoffset: 263.8 }}
                                        animate={{ strokeDashoffset: 263.8 - (263.8 * operatorScore) / 100 }}
                                        transition={{ duration: 1.2, ease: "easeOut" }}
                                        strokeLinecap="round"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center space-y-0.5">
                                    <span className="text-2xl font-black text-white font-mono">{operatorScore}%</span>
                                    <span className="text-[8px] text-slate-500 font-mono tracking-widest uppercase">Trust Score</span>
                                </div>
                            </div>
                        </div>

                        {/* Datos del Operador en Store */}
                        <div className="bg-black/30 border border-white/5 rounded-2xl p-4 space-y-3.5 text-xs font-mono">
                            <div className="flex justify-between items-center pb-2 border-b border-white/5">
                                <span className="text-slate-500">Nombre:</span>
                                <span className="text-white font-bold truncate max-w-[150px]">{user?.displayName || 'Jhoana Cabana'}</span>
                            </div>
                            <div className="flex justify-between items-center pb-2 border-b border-white/5">
                                <span className="text-slate-500">Identificación:</span>
                                <span className="text-white font-bold">{user?.nationalId || 'cc-10203040'}</span>
                            </div>
                            <div className="flex justify-between items-center pb-2 border-b border-white/5">
                                <span className="text-slate-500">Teléfono:</span>
                                <span className="text-white font-bold truncate max-w-[150px]">{user?.phone || '✗ No Registrado'}</span>
                            </div>
                            <div className="flex justify-between items-center pb-2 border-b border-white/5">
                                <span className="text-slate-500">Dirección:</span>
                                <span className="text-white font-bold truncate max-w-[150px]">{user?.address || '✗ No Registrado'}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-slate-500">CV/Resume Link:</span>
                                <span className="text-white font-bold truncate max-w-[150px]">
                                    {user?.resumeUrl ? (
                                        <a href={user.resumeUrl} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                                            Ver Enlace
                                        </a>
                                    ) : (
                                        '✗ No Registrado'
                                    )}
                                </span>
                            </div>
                        </div>

                        {/* Botón de Lanzamiento de Modal */}
                        <button 
                            onClick={() => setShowProfileModal(true)}
                            className="w-full py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold font-mono uppercase tracking-wider transition-all shadow-lg shadow-blue-600/10 hover:shadow-blue-500/20 active:scale-[0.98] flex items-center justify-center gap-2"
                        >
                            <UserCheck className="w-4 h-4" />
                            <span>Validar Perfil Actual (Modal)</span>
                        </button>
                    </div>

                    {/* Matriz de Privacidad Aegis */}
                    <div className="bg-slate-900/60 border border-white/10 rounded-[32px] p-6 space-y-6">
                        <div className="flex items-center justify-between">
                            <h3 className="text-sm font-black text-white uppercase tracking-wider font-mono flex items-center gap-2">
                                <Sliders className="w-4 h-4 text-emerald-400" />
                                <span>Matriz de Confianza</span>
                            </h3>
                            <span className="text-[8px] font-mono text-slate-500">AEGIS CONTROL V2</span>
                        </div>

                        <div className="space-y-5">
                            {/* Control de Escudo */}
                            <div className="flex items-center justify-between p-3.5 bg-black/40 border border-white/5 rounded-2xl">
                                <div className="space-y-1">
                                    <span className="text-xs text-white font-bold font-mono">Filtro de Aegis</span>
                                    <p className="text-[9.5px] text-slate-400 leading-normal">Defensa heurística de troyanos e intrusión de datos</p>
                                </div>
                                <button
                                    onClick={() => setAegisShieldActive(!aegisShieldActive)}
                                    className={`w-12 h-6 rounded-full p-1 transition-colors ${aegisShieldActive ? 'bg-emerald-500' : 'bg-slate-700'}`}
                                >
                                    <div className={`w-4 h-4 rounded-full bg-white transition-transform transform ${aegisShieldActive ? 'translate-x-6' : 'translate-x-0'}`} />
                                </button>
                            </div>

                            {/* Control de Privacidad de Yo */}
                            <div className="flex items-center justify-between p-3.5 bg-black/40 border border-white/5 rounded-2xl">
                                <div className="space-y-1">
                                    <span className="text-xs text-white font-bold font-mono">Privacidad del "Yo"</span>
                                    <p className="text-[9.5px] text-slate-400 leading-normal">Procesamiento efímero de intenciones y ecos de mente</p>
                                </div>
                                <button
                                    onClick={() => setZeroIntentActive(!zeroIntentActive)}
                                    className={`w-12 h-6 rounded-full p-1 transition-colors ${zeroIntentActive ? 'bg-emerald-500' : 'bg-slate-700'}`}
                                >
                                    <div className={`w-4 h-4 rounded-full bg-white transition-transform transform ${zeroIntentActive ? 'translate-x-6' : 'translate-x-0'}`} />
                                </button>
                            </div>

                            {/* Control de Filtro de Frecuencia */}
                            <div className="space-y-3 p-3.5 bg-black/40 border border-white/5 rounded-2xl">
                                <div className="flex justify-between">
                                    <span className="text-xs text-white font-bold font-mono">Filtro de Frecuencia</span>
                                    <span className="text-[10px] text-blue-400 font-mono uppercase font-bold">
                                        {freqFilter === 'RealTime' ? 'Inmediato' : freqFilter === 'Hourly' ? 'Cada Hora' : freqFilter === 'Daily' ? 'Diario' : 'Manual'}
                                    </span>
                                </div>
                                <p className="text-[9.5px] text-slate-400 leading-normal">Frecuencia de sincronización de ledger y auditorías</p>
                                <div className="grid grid-cols-4 gap-2 pt-1">
                                    {(['RealTime', 'Hourly', 'Daily', 'Manual'] as const).map(mode => (
                                        <button
                                            key={mode}
                                            onClick={() => setFreqFilter(mode)}
                                            className={`py-1 text-[8.5px] font-mono font-bold rounded-lg transition-all ${
                                                freqFilter === mode 
                                                    ? 'bg-blue-600 text-white' 
                                                    : 'bg-slate-800 text-slate-400 hover:text-white'
                                            }`}
                                        >
                                            {mode === 'RealTime' ? 'RT' : mode === 'Hourly' ? '1H' : mode === 'Daily' ? '24H' : 'MAN'}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Telemetry Status Bars */}
                            <div className="space-y-3.5 pt-2">
                                <div className="space-y-1">
                                    <div className="flex justify-between text-[10px] font-mono">
                                        <span className="text-slate-400">Entropía Criptográfica</span>
                                        <span className="text-emerald-400">99.8% SECURE</span>
                                    </div>
                                    <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                                        <div className="h-full bg-emerald-500 w-[99%] rounded-full" />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <div className="flex justify-between text-[10px] font-mono">
                                        <span className="text-slate-400">Nodos de Red mTLS</span>
                                        <span className="text-blue-400">12 Activos</span>
                                    </div>
                                    <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                                        <div className="h-full bg-blue-500 w-[80%] rounded-full" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* PANEL DERECHO: Documentos & Background Checks */}
                <div className="lg:col-span-8 space-y-8">
                    {/* Sección 1: Gestor y Registrador de Documentos */}
                    <div className="bg-slate-900/60 border border-white/10 rounded-[32px] p-6 space-y-6">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                                <h3 className="text-base font-bold text-white font-sans flex items-center gap-2">
                                    <Database className="w-5 h-5 text-blue-400" />
                                    <span>Custodia de Documentos Soberanos</span>
                                </h3>
                                <p className="text-[10px] text-slate-400 font-mono mt-0.5 uppercase tracking-wide">
                                    Registro de Pruebas Kriptográficas Inmutables
                                </p>
                            </div>

                            {/* Select Document Type */}
                            <div className="flex items-center gap-2 bg-black/40 border border-white/5 rounded-2xl p-1.5">
                                <span className="text-[9px] font-mono font-bold text-slate-500 uppercase px-2">Tipo:</span>
                                <select 
                                    value={docType} 
                                    onChange={(e) => setDocType(e.target.value)}
                                    className="bg-transparent text-xs text-white font-mono focus:outline-none pr-4 cursor-pointer"
                                >
                                    <option value="DNI" className="bg-slate-950 text-white">Identificación (C.C.)</option>
                                    <option value="NDA" className="bg-slate-950 text-white">Acuerdo de Confidencialidad</option>
                                    <option value="JUDICIAL" className="bg-slate-950 text-white">Certificado Judicial</option>
                                    <option value="RUT" className="bg-slate-950 text-white">Registro Tributario (RUT)</option>
                                </select>
                            </div>
                        </div>

                        {/* Drag and Drop Area */}
                        <div 
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                            onClick={triggerFileSelect}
                            className={`border-2 border-dashed rounded-3xl p-8 text-center cursor-pointer transition-all ${
                                isDragging 
                                    ? 'border-blue-500 bg-blue-500/5' 
                                    : 'border-white/10 hover:border-blue-500/50 hover:bg-white/5'
                            }`}
                        >
                            <input 
                                type="file" 
                                ref={fileInputRef} 
                                onChange={handleFileSelect} 
                                className="hidden" 
                                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                            />

                            <div className="flex flex-col items-center space-y-4">
                                <div className="p-4 bg-blue-500/10 rounded-2xl text-blue-400">
                                    <UploadCloud className="w-10 h-10" />
                                </div>
                                <div className="space-y-1">
                                    <h4 className="text-sm font-bold text-white font-sans">
                                        Arrastra y suelta tu archivo legal aquí
                                    </h4>
                                    <p className="text-[10.5px] text-slate-500 font-mono">
                                        O haz clic para seleccionar desde tu almacenamiento (PDF, JPG, PNG de hasta 15MB)
                                    </p>
                                </div>
                            </div>

                            {/* Upload progress state */}
                            {uploadProgress !== null && (
                                <motion.div 
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="mt-6 max-w-xs mx-auto space-y-2 bg-black/40 border border-white/5 rounded-2xl p-4"
                                >
                                    <div className="flex justify-between items-center text-[10px] font-mono text-slate-400">
                                        <span className="truncate max-w-[150px]">{uploadFileName}</span>
                                        <span>{uploadProgress}%</span>
                                    </div>
                                    <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                                        <div className="h-full bg-blue-500 rounded-full" style={{ width: `${uploadProgress}%` }} />
                                    </div>
                                    <span className="block text-[8px] text-blue-400 font-mono uppercase tracking-widest animate-pulse">
                                        Analizando con AEGIS...
                                    </span>
                                </motion.div>
                            )}
                        </div>

                        {/* Document List */}
                        <div className="space-y-3.5">
                            <span className="text-[10px] font-bold text-slate-500 font-mono uppercase tracking-widest block pl-1">
                                Documentos Custodiados ({uploadedDocs.length})
                            </span>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <AnimatePresence mode="popLayout">
                                    {uploadedDocs.map(doc => (
                                        <motion.div 
                                            key={doc.id}
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            className="bg-black/40 border border-white/5 rounded-2xl p-4 flex items-start gap-3.5 relative group"
                                        >
                                            <div className="p-2.5 bg-blue-500/10 border border-blue-500/20 rounded-xl text-blue-400 shrink-0">
                                                <FileText className="w-5 h-5" />
                                            </div>
                                            <div className="space-y-1 min-w-0 flex-1">
                                                <h4 className="text-xs font-bold text-white font-mono truncate">{doc.name}</h4>
                                                <span className="block text-[9px] text-slate-400 font-mono uppercase">{doc.type} • {doc.size}</span>
                                                <span className="block text-[8px] text-slate-600 font-mono truncate mt-1">Hash: {doc.hash}</span>
                                                
                                                <div className="flex items-center gap-1.5 pt-1.5">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                                    <span className="text-[8px] text-emerald-400 font-mono uppercase tracking-wider">Cifrado Ledger</span>
                                                </div>
                                            </div>
                                            
                                            <button 
                                                onClick={() => removeDoc(doc.id)}
                                                className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-all opacity-0 group-hover:opacity-100"
                                            >
                                                <Trash2 className="w-3.5 h-3.5" />
                                            </button>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>

                    {/* Sección 2: Monitor de Antecedentes y Casos */}
                    <div className="bg-slate-900/60 border border-white/10 rounded-[32px] p-6 space-y-6">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-2">
                            <div>
                                <h3 className="text-base font-bold text-white font-sans flex items-center gap-2">
                                    <Users className="w-5 h-5 text-emerald-400" />
                                    <span>Monitor de Antecedentes (Background Checks)</span>
                                </h3>
                                <p className="text-[10px] text-slate-400 font-mono mt-0.5 uppercase tracking-wide">
                                    Auditoría de Cumplimiento Legal y Confianza Neural
                                </p>
                            </div>

                            <button
                                onClick={() => setShowAddForm(!showAddForm)}
                                className="px-5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold font-mono uppercase tracking-wider transition-all shadow-lg shadow-emerald-600/10 hover:shadow-emerald-500/20 active:scale-[0.98] flex items-center gap-2 self-start md:self-auto"
                            >
                                <UserPlus className="w-4 h-4" />
                                <span>Nuevo Expediente</span>
                            </button>
                        </div>

                        {/* Add Case Form */}
                        <AnimatePresence>
                            {showAddForm && (
                                <motion.form 
                                    onSubmit={handleAddCase}
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="bg-black/40 border border-emerald-500/20 rounded-3xl p-6 space-y-4 overflow-hidden"
                                >
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <div className="space-y-1">
                                            <label className="text-[9px] text-slate-500 font-mono uppercase">Nombre Completo</label>
                                            <input 
                                                type="text" 
                                                required 
                                                value={newName}
                                                onChange={(e) => setNewName(e.target.value)}
                                                placeholder="Ej. Andrés Restrepo"
                                                className="w-full bg-slate-950 border border-white/5 rounded-xl py-2 px-3 text-xs text-white font-mono focus:outline-none focus:ring-1 focus:ring-emerald-500"
                                            />
                                        </div>

                                        <div className="space-y-1">
                                            <label className="text-[9px] text-slate-500 font-mono uppercase">Email</label>
                                            <input 
                                                type="email" 
                                                required 
                                                value={newEmail}
                                                onChange={(e) => setNewEmail(e.target.value)}
                                                placeholder="andres@restrepo.com"
                                                className="w-full bg-slate-950 border border-white/5 rounded-xl py-2 px-3 text-xs text-white font-mono focus:outline-none focus:ring-1 focus:ring-emerald-500"
                                            />
                                        </div>

                                        <div className="space-y-1">
                                            <label className="text-[9px] text-slate-500 font-mono uppercase">Rol del Sujeto</label>
                                            <select 
                                                value={newRole}
                                                onChange={(e) => setNewRole(e.target.value as any)}
                                                className="w-full bg-slate-950 border border-white/5 rounded-xl py-2.5 px-3 text-xs text-white font-mono focus:outline-none cursor-pointer"
                                            >
                                                <option value="Colaborador">Colaborador</option>
                                                <option value="Empleado">Empleado</option>
                                                <option value="Cliente">Cliente</option>
                                            </select>
                                        </div>

                                        <div className="space-y-1">
                                            <label className="text-[9px] text-slate-500 font-mono uppercase">ID Legal (NIT / C.C.)</label>
                                            <input 
                                                type="text" 
                                                required 
                                                value={newId}
                                                onChange={(e) => setNewId(e.target.value)}
                                                placeholder="C.C. o NIT"
                                                className="w-full bg-slate-950 border border-white/5 rounded-xl py-2 px-3 text-xs text-white font-mono focus:outline-none focus:ring-1 focus:ring-emerald-500"
                                            />
                                        </div>

                                        <div className="md:col-span-2 space-y-1">
                                            <label className="text-[9px] text-slate-500 font-mono uppercase">Notas / Observaciones Iniciales</label>
                                            <input 
                                                type="text" 
                                                value={newRemarks}
                                                onChange={(e) => setNewRemarks(e.target.value)}
                                                placeholder="Especifica el propósito de la validación"
                                                className="w-full bg-slate-950 border border-white/5 rounded-xl py-2 px-3 text-xs text-white font-mono focus:outline-none focus:ring-1 focus:ring-emerald-500"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex justify-end gap-3 pt-2">
                                        <button 
                                            type="button" 
                                            onClick={() => setShowAddForm(false)}
                                            className="px-4 py-2 text-xs font-mono font-bold text-slate-400 hover:text-white"
                                        >
                                            Cancelar
                                        </button>
                                        <button 
                                            type="submit"
                                            className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-mono font-bold transition-all shadow-md active:scale-95"
                                        >
                                            Registrar Expediente
                                        </button>
                                    </div>
                                </motion.form>
                            )}
                        </AnimatePresence>

                        {/* Search and Filters Controls */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-black/30 border border-white/5 rounded-2xl p-4">
                            {/* Search bar */}
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                <input 
                                    type="text" 
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Buscar por nombre, correo..."
                                    className="w-full bg-slate-950 border border-white/5 rounded-xl py-2 pl-9 pr-4 text-xs text-white font-mono focus:outline-none placeholder:text-slate-600"
                                />
                            </div>

                            {/* Role select */}
                            <div className="flex items-center gap-2 bg-slate-950 border border-white/5 rounded-xl px-3 py-2">
                                <Filter className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                                <span className="text-[9.5px] font-mono text-slate-500 uppercase">Rol:</span>
                                <select 
                                    value={roleFilter} 
                                    onChange={(e) => setRoleFilter(e.target.value as any)}
                                    className="bg-transparent text-xs text-white font-mono focus:outline-none pr-4 cursor-pointer flex-1"
                                >
                                    <option value="All">Todos</option>
                                    <option value="Empleado">Empleado</option>
                                    <option value="Cliente">Cliente</option>
                                    <option value="Colaborador">Colaborador</option>
                                </select>
                            </div>

                            {/* Status select */}
                            <div className="flex items-center gap-2 bg-slate-950 border border-white/5 rounded-xl px-3 py-2">
                                <Activity className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                                <span className="text-[9.5px] font-mono text-slate-500 uppercase">Estado:</span>
                                <select 
                                    value={statusFilter} 
                                    onChange={(e) => setStatusFilter(e.target.value as any)}
                                    className="bg-transparent text-xs text-white font-mono focus:outline-none pr-4 cursor-pointer flex-1"
                                >
                                    <option value="All">Todos</option>
                                    <option value="Pendiente">Pendientes</option>
                                    <option value="Verificando">En Curso</option>
                                    <option value="Aprobado">Aprobados</option>
                                    <option value="Sospechoso">Alertados</option>
                                </select>
                            </div>
                        </div>

                        {/* Cases List */}
                        <div className="space-y-4">
                            {filteredCases.length === 0 ? (
                                <div className="text-center py-12 bg-black/20 rounded-2xl border border-white/5 font-mono text-xs text-slate-500">
                                    Ningún expediente de antecedentes coincide con los criterios de búsqueda.
                                </div>
                            ) : (
                                filteredCases.map(c => (
                                    <div 
                                        key={c.id}
                                        className="bg-black/30 border border-white/5 hover:border-white/10 rounded-2xl p-4 transition-all space-y-4"
                                    >
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                            {/* Person info */}
                                            <div className="flex items-start gap-3.5">
                                                <div className={`p-2.5 rounded-xl shrink-0 mt-0.5 ${
                                                    c.status === 'Aprobado' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                                                    c.status === 'Sospechoso' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' :
                                                    c.status === 'Verificando' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20 animate-pulse' :
                                                    'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                                }`}>
                                                    <Shield className="w-5 h-5" />
                                                </div>
                                                <div className="space-y-1">
                                                    <div className="flex items-center gap-2 flex-wrap">
                                                        <h4 className="text-xs font-black text-white font-sans">{c.name}</h4>
                                                        <span className="text-[9px] font-mono font-bold text-slate-500 bg-white/5 border border-white/5 rounded px-1.5 uppercase">
                                                            {c.role}
                                                        </span>
                                                        <span className={`text-[8px] font-mono font-bold uppercase px-2 py-0.5 rounded-full ${
                                                            c.status === 'Aprobado' ? 'bg-emerald-500/10 text-emerald-400' :
                                                            c.status === 'Sospechoso' ? 'bg-rose-500/10 text-rose-400' :
                                                            c.status === 'Verificando' ? 'bg-blue-500/10 text-blue-400 animate-pulse' :
                                                            'bg-amber-500/10 text-amber-400'
                                                        }`}>
                                                            {c.status}
                                                        </span>
                                                    </div>
                                                    <p className="text-[10px] text-slate-400 font-mono">{c.email} • ID: {c.nationalId}</p>
                                                </div>
                                            </div>

                                            {/* Action triggers */}
                                            <div className="flex items-center gap-3">
                                                {scanningCaseId === c.id ? (
                                                    <div className="flex items-center gap-3 bg-blue-500/5 border border-blue-500/20 rounded-xl px-4 py-2 min-w-[150px]">
                                                        <RefreshCw className="w-4 h-4 text-blue-400 animate-spin shrink-0" />
                                                        <div className="space-y-1 flex-1">
                                                            <span className="block text-[9px] font-mono text-blue-400 uppercase tracking-widest animate-pulse">Cotejando...</span>
                                                            <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                                                                <div className="h-full bg-blue-500" style={{ width: `${scanProgress}%` }} />
                                                            </div>
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <button
                                                        onClick={() => runBackgroundCheck(c.id)}
                                                        className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-[10.5px] font-bold font-mono rounded-xl transition-all flex items-center gap-1.5 border border-white/5 hover:border-white/10"
                                                    >
                                                        <Cpu className="w-3.5 h-3.5" />
                                                        <span>Auditar Antecedentes</span>
                                                    </button>
                                                )}

                                                <button
                                                    onClick={() => setSelectedCase(selectedCase?.id === c.id ? null : c)}
                                                    className="p-2 bg-slate-900 border border-white/5 rounded-xl text-slate-400 hover:text-white transition-all"
                                                >
                                                    <Eye className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>

                                        {/* Row Trust Meter info */}
                                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-3.5 border-t border-white/5">
                                            <div>
                                                <span className="block text-[8px] text-slate-500 font-mono uppercase">Aegis Trust Level</span>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <span className="text-xs font-black text-white font-mono">{c.trustScore}%</span>
                                                    <div className="h-1.5 bg-slate-800 rounded-full flex-1 overflow-hidden">
                                                        <div className={`h-full rounded-full ${
                                                            c.trustScore >= 80 ? 'bg-emerald-500' :
                                                            c.trustScore >= 40 ? 'bg-blue-500' : 'bg-rose-500'
                                                        }`} style={{ width: `${c.trustScore}%` }} />
                                                    </div>
                                                </div>
                                            </div>

                                            <div>
                                                <span className="block text-[8px] text-slate-500 font-mono uppercase">Check Judicial</span>
                                                <div className="flex items-center gap-1.5 mt-1">
                                                    <div className={`w-1.5 h-1.5 rounded-full ${
                                                        c.judicialStatus === 'Limpio' ? 'bg-emerald-500' :
                                                        c.judicialStatus === 'Advertencia' ? 'bg-rose-500' : 'bg-slate-600'
                                                    }`} />
                                                    <span className="text-[10px] text-white font-mono">{c.judicialStatus}</span>
                                                </div>
                                            </div>

                                            <div>
                                                <span className="block text-[8px] text-slate-500 font-mono uppercase">Check Financiero</span>
                                                <div className="flex items-center gap-1.5 mt-1">
                                                    <div className={`w-1.5 h-1.5 rounded-full ${
                                                        c.financialStatus === 'Verificado' ? 'bg-emerald-500' :
                                                        c.financialStatus === 'Riesgo' ? 'bg-rose-500' : 'bg-slate-600'
                                                    }`} />
                                                    <span className="text-[10px] text-white font-mono">{c.financialStatus}</span>
                                                </div>
                                            </div>

                                            <div>
                                                <span className="block text-[8px] text-slate-500 font-mono uppercase">Autenticación mTLS</span>
                                                <span className={`text-[10px] font-mono block mt-1 ${c.mtlsVerified ? 'text-emerald-400' : 'text-slate-500'}`}>
                                                    {c.mtlsVerified ? '✓ Validado' : '✗ Sin Validar'}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Expanded Details Panel */}
                                        {selectedCase?.id === c.id && (
                                            <motion.div 
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                className="bg-black/50 border border-white/5 rounded-xl p-4 mt-2 space-y-3 font-mono text-[11px] leading-relaxed overflow-hidden text-slate-300"
                                            >
                                                <div className="flex items-center justify-between">
                                                    <span className="text-white font-black text-xs">REPORTE DETALLADO</span>
                                                    <span className="text-[9px] text-slate-500">EXP: {c.id}</span>
                                                </div>
                                                <p><strong className="text-white">Último Análisis:</strong> {c.lastChecked}</p>
                                                <p><strong className="text-white">Diagnóstico de Seguridad:</strong> {c.remarks}</p>
                                                {c.quantumLedgerHash && (
                                                    <div className="bg-slate-950 p-2 rounded border border-white/5 flex items-center justify-between text-[10px]">
                                                        <span className="text-slate-500 font-mono truncate">LEdger Hash: {c.quantumLedgerHash}</span>
                                                        <span className="text-[8px] text-emerald-400 border border-emerald-500/20 bg-emerald-500/5 px-1.5 rounded uppercase">Inmutable</span>
                                                    </div>
                                                )}
                                                <div>
                                                    <strong className="text-white">Documentos Asociados:</strong>
                                                    <div className="flex flex-wrap gap-2 mt-1.5">
                                                        {c.documentsUploaded.length > 0 ? c.documentsUploaded.map((doc, idx) => (
                                                            <span key={idx} className="bg-slate-900 border border-white/5 text-[9.5px] px-2.5 py-1 rounded text-slate-400 flex items-center gap-1">
                                                                <FileText className="w-3 h-3" /> {doc}
                                                            </span>
                                                        )) : (
                                                            <span className="text-slate-500 text-[10px] italic">Ningún documento registrado</span>
                                                        )}
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default IdentityVerificationDashboard;
