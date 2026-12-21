import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Shield, ShieldAlert, CheckCircle2, XCircle, AlertCircle, Fingerprint, 
    Sliders, Eye, FileSpreadsheet, Layers, Globe, MapPin, Search, Filter, 
    Check, X, RefreshCw, Lock, HelpCircle, FileText, Key, AlertTriangle, Users, Briefcase
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

// Type declarations for verification
export interface VerificationEntity {
    id: string;
    name: string;
    type: 'Colaborador' | 'Cliente' | 'Empleado';
    region: string;
    email: string;
    status: 'Pendiente' | 'Verificado' | 'Rechazado' | 'Sospechoso';
    medellinInheritanceCheck: 'Aprobado' | 'Pendiente' | 'Advertencia' | 'No Aplica';
    oidcStatus: 'Validado' | 'Falla mTLS' | 'Pendiente';
    lastChecked: string;
    riskScore: number; // 0 to 100
    details: {
        nationalId: string;
        phone: string;
        familyLineageChecked: boolean;
        inheritanceOriginNotes?: string;
        mtlsThumbprint?: string;
    };
}

export interface ComplianceRule {
    id: string;
    name: string;
    description: string;
    category: 'Soberanía' | 'Medellín Regional' | 'OIDC/Keycloak' | 'GDPR/Privacidad';
    isActive: boolean;
    severity: 'Crítico' | 'Alto' | 'Medio';
}

export const LuminaxVerify: React.FC = () => {
    const { user } = useAppStore();

    // Frequency filter state (in minutes or 'Manual')
    const [frequencyMode, setFrequencyMode] = useState<'RealTime' | 'Hourly' | 'Daily' | 'Manual'>('RealTime');
    const [frequencySlider, setFrequencySlider] = useState(1); // 1 = instant, 5 = hours, 24 = daily
    const [actingAsMirrorActive, setActingAsMirrorActive] = useState(true);
    const [zeroIntentEcos, setZeroIntentEcos] = useState<string[]>([]);
    
    // Search & Filter
    const [searchTerm, setSearchTerm] = useState('');
    const [typeFilter, setTypeFilter] = useState<'All' | 'Colaborador' | 'Cliente' | 'Empleado'>('All');
    const [selectedEntity, setSelectedEntity] = useState<VerificationEntity | null>(null);

    // Simulated Keycloak state
    const [mtlsSecured, setMtlsSecured] = useState(true);
    const [kmsActive, setKmsActive] = useState(true);

    // Initial rules list
    const [rules, setRules] = useState<ComplianceRule[]>([
        {
            id: 'RULE-001',
            name: 'Validación de Linaje Materno (Herencia de Mamá)',
            description: 'Cotejo automatizado de actas notariales en la región de Antioquia para evitar fraudes hereditarios y suplantación de identidad familiar.',
            category: 'Medellín Regional',
            isActive: true,
            severity: 'Crítico'
        },
        {
            id: 'RULE-002',
            name: 'Filtro Anti-Intrusión de Medellín',
            description: 'Bloqueo instantáneo de entidades con ips residenciales dudosas de Medellín sin firma digital verificable por parientes o autoridades de confianza.',
            category: 'Medellín Regional',
            isActive: true,
            severity: 'Crítico'
        },
        {
            id: 'RULE-003',
            name: 'Acreditación OIDC Keycloak mTLS',
            description: 'Exigencia de Token de Autorización válido firmado digitalmente con certificado de cliente mTLS.',
            category: 'OIDC/Keycloak',
            isActive: true,
            severity: 'Alto'
        },
        {
            id: 'RULE-004',
            name: 'Minimización de Datos Ephemeros ("Mirroring")',
            description: 'Eliminación automática de huellas neurales e intenciones del usuario tras 60 segundos de inactividad de la consulta.',
            category: 'GDPR/Privacidad',
            isActive: true,
            severity: 'Medio'
        },
        {
            id: 'RULE-005',
            name: 'Cotejo de Antecedentes de Fondos Soberanos',
            description: 'Comprobación de origen de activos y legitimidad contra bases de datos de propiedad inmutable.',
            category: 'Soberanía',
            isActive: true,
            severity: 'Alto'
        }
    ]);

    // Initial entities database
    const [entities, setEntities] = useState<VerificationEntity[]>([
        {
            id: 'ENT-901',
            name: 'Carlos Mario Giraldo',
            type: 'Colaborador',
            region: 'Medellín, Antioquia',
            email: 'carlos.mario@luminax.co',
            status: 'Pendiente',
            medellinInheritanceCheck: 'Pendiente',
            oidcStatus: 'Validado',
            lastChecked: '2026-06-28 02:15',
            riskScore: 45,
            details: {
                nationalId: 'CC 71.320.198',
                phone: '+57 311 405 8922',
                familyLineageChecked: false,
                inheritanceOriginNotes: 'Reclama representación de herencia en Envigado / Medellín. Falta validar parentesco certificado.',
                mtlsThumbprint: 'SHA256:7D:F4:A2:3B:99:A1:C2:5E'
            }
        },
        {
            id: 'ENT-902',
            name: 'Estela del Socorro Cabaña',
            type: 'Empleado',
            region: 'Medellín, Antioquia',
            email: 'estela.cabana@sol.net',
            status: 'Verificado',
            medellinInheritanceCheck: 'Aprobado',
            oidcStatus: 'Validado',
            lastChecked: '2026-06-28 01:10',
            riskScore: 5,
            details: {
                nationalId: 'CC 43.105.789',
                phone: '+57 300 455 1122',
                familyLineageChecked: true,
                inheritanceOriginNotes: 'Familia legítima comprobada bajo firma ancestral del linaje. Herencia de mamá validada y segura.',
                mtlsThumbprint: 'SHA256:88:B3:FF:11:AA:C9:D0:E2'
            }
        },
        {
            id: 'ENT-903',
            name: 'Alejandro Restrepo Montoya',
            type: 'Cliente',
            region: 'Sabaneta, Antioquia',
            email: 'restrepo.m@medellin-holding.com',
            status: 'Sospechoso',
            medellinInheritanceCheck: 'Advertencia',
            oidcStatus: 'Falla mTLS',
            lastChecked: '2026-06-27 18:45',
            riskScore: 85,
            details: {
                nationalId: 'CC 8.245.190',
                phone: '+57 315 220 9011',
                familyLineageChecked: false,
                inheritanceOriginNotes: 'Intento de registro de bienes hereditarios con escrituras duplicadas en Notaría 4 de Medellín. Alerta de seguridad.',
                mtlsThumbprint: 'EXPIRED_CERT'
            }
        },
        {
            id: 'ENT-904',
            name: 'Johana Paola Dev',
            type: 'Colaborador',
            region: 'Bogotá, D.C.',
            email: 'jhoanacabana16@gmail.com',
            status: 'Verificado',
            medellinInheritanceCheck: 'No Aplica',
            oidcStatus: 'Validado',
            lastChecked: '2026-06-28 03:05',
            riskScore: 2,
            details: {
                nationalId: 'CC 1.020.450.992',
                phone: '+57 301 229 3341',
                familyLineageChecked: true,
                inheritanceOriginNotes: 'Líder soberana. Validada al 100% con blindaje AEGIS Matrix.',
                mtlsThumbprint: 'SHA256:00:11:22:33:44:55:66:77'
            }
        },
        {
            id: 'ENT-905',
            name: 'Mauricio Villa Gomez',
            type: 'Empleado',
            region: 'Medellín, Antioquia',
            email: 'm.villa@luminax.co',
            status: 'Pendiente',
            medellinInheritanceCheck: 'Pendiente',
            oidcStatus: 'Validado',
            lastChecked: '2026-06-28 02:40',
            riskScore: 30,
            details: {
                nationalId: 'CC 70.899.412',
                phone: '+57 310 882 1445',
                familyLineageChecked: false,
                inheritanceOriginNotes: 'Pendiente por adjuntar certificado de sucesión y títulos reales de propiedad de Medellín.',
                mtlsThumbprint: 'SHA256:99:A2:3F:BE:5E:AA:C1:F2'
            }
        },
        {
            id: 'ENT-906',
            name: 'Andrés Felipe Ochoa',
            type: 'Cliente',
            region: 'Bello, Antioquia',
            email: 'ochoa.felipe@bello-coop.net',
            status: 'Rechazado',
            medellinInheritanceCheck: 'Advertencia',
            oidcStatus: 'Falla mTLS',
            lastChecked: '2026-06-26 15:30',
            riskScore: 95,
            details: {
                nationalId: 'CC 71.123.554',
                phone: '+57 322 119 4501',
                familyLineageChecked: false,
                inheritanceOriginNotes: 'Firma electrónica fraudulenta. Intentó hacerse pasar por heredero legítimo sin poseer consanguinidad verificable.',
                mtlsThumbprint: 'INVALID_SIGNATURE'
            }
        }
    ]);

    // Active audit logs of verifications
    const [auditLogs, setAuditLogs] = useState<any[]>([
        { id: 'AV-LOG-701', entityName: 'Estela del Socorro Cabaña', type: 'Herencia / Medellín', action: 'Validación de Linaje Exitoso', result: 'APROBADO', timestamp: '2026-06-28 01:10', hash: 'TX-HASH-M993-8821' },
        { id: 'AV-LOG-702', entityName: 'Andrés Felipe Ochoa', type: 'Herencia / Medellín', action: 'Bloqueo de Registro Hereditario', result: 'RECHAZADO', timestamp: '2026-06-26 15:30', hash: 'TX-HASH-WARN-8839' },
        { id: 'AV-LOG-703', entityName: 'Alejandro Restrepo Montoya', type: 'OIDC Verification', action: 'Falla de Handshake mTLS', result: 'SOSPECHOSO', timestamp: '2026-06-27 18:45', hash: 'TX-HASH-FAIL-1002' }
    ]);

    // State for creating new manual entity for screening
    const [newEntity, setNewEntity] = useState({
        name: '',
        type: 'Colaborador' as 'Colaborador' | 'Cliente' | 'Empleado',
        region: 'Medellín, Antioquia',
        email: '',
        nationalId: '',
        phone: '',
        inheritanceNotes: ''
    });

    const [isScreening, setIsScreening] = useState(false);
    const [screeningLogText, setScreeningLogText] = useState('');
    const [showForm, setShowForm] = useState(false);

    // Filter frequency logs simulation
    useEffect(() => {
        if (actingAsMirrorActive) {
            const initialEcos = [
                `[Ecos del Pensamiento] Transmitiendo validación efímera para ${entities.length} entidades de Medellín...`,
                `[Zero-Intent Server] Inicializando mTLS túnel seguro con Keycloak IDM...`,
                `[Gobernanza Ética] Los registros de búsqueda no han sido almacenados permanentemente, respetando la Privacidad del Yo.`
            ];
            setZeroIntentEcos(initialEcos);
        }
    }, [entities, actingAsMirrorActive]);

    const addZeroIntentEco = (msg: string) => {
        setZeroIntentEcos(prev => {
            const updated = [msg, ...prev];
            return updated.slice(0, 10); // Keep last 10
        });
    };

    // Screening Process (Simulating verification pipeline with rules check)
    const handleScreenEntity = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newEntity.name.trim() || !newEntity.email.trim()) return;

        setIsScreening(true);
        setScreeningLogText('Consultando fuentes del Registro Civil en Medellín...');

        setTimeout(() => {
            setScreeningLogText('Evaluando línea de consanguinidad de herencia de mamá (Medellín Notaría 4)...');
            setTimeout(() => {
                setScreeningLogText('Verificando token mTLS en Keycloak & autenticidad OIDC...');
                setTimeout(() => {
                    // Risk logic
                    let score = Math.floor(Math.random() * 40);
                    let inheritsStatus: 'Aprobado' | 'Pendiente' | 'Advertencia' | 'No Aplica' = 'Aprobado';
                    let status: 'Verificado' | 'Rechazado' | 'Sospechoso' | 'Pendiente' = 'Verificado';

                    if (newEntity.region.toLowerCase().includes('medellín') || newEntity.region.toLowerCase().includes('medellin')) {
                        if (newEntity.inheritanceNotes.toLowerCase().includes('disputa') || newEntity.inheritanceNotes.toLowerCase().includes('duda') || !newEntity.inheritanceNotes.trim()) {
                            score = Math.floor(55 + Math.random() * 40);
                            inheritsStatus = 'Advertencia';
                            status = 'Sospechoso';
                        } else {
                            score = Math.floor(10 + Math.random() * 20);
                            inheritsStatus = 'Aprobado';
                        }
                    }

                    const entityId = `ENT-${Math.floor(910 + Math.random() * 90)}`;
                    const finalEntity: VerificationEntity = {
                        id: entityId,
                        name: newEntity.name,
                        type: newEntity.type,
                        region: newEntity.region,
                        email: newEntity.email,
                        status: status,
                        medellinInheritanceCheck: inheritsStatus,
                        oidcStatus: score > 60 ? 'Falla mTLS' : 'Validado',
                        lastChecked: new Date().toISOString().substring(0, 16).replace('T', ' '),
                        riskScore: score,
                        details: {
                            nationalId: newEntity.nationalId || 'CC Desconocida',
                            phone: newEntity.phone || '+57 300 000 0000',
                            familyLineageChecked: inheritsStatus === 'Aprobado',
                            inheritanceOriginNotes: newEntity.inheritanceNotes || 'Revisión estándar completada sin advertencias hereditarias.',
                            mtlsThumbprint: `SHA256:${Math.random().toString(16).substr(2,8).toUpperCase()}:${Math.random().toString(16).substr(2,8).toUpperCase()}`
                        }
                    };

                    setEntities(prev => [finalEntity, ...prev]);

                    // Add to audit trail
                    const txHash = `TX-HASH-${Math.random().toString(16).substr(2,4).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
                    const newLog = {
                        id: `AV-LOG-${Math.floor(710 + Math.random() * 90)}`,
                        entityName: newEntity.name,
                        type: `Filtro de ${newEntity.type}`,
                        action: `Cotejo en Medellín: ${inheritsStatus}`,
                        result: status.toUpperCase(),
                        timestamp: finalEntity.lastChecked,
                        hash: txHash
                    };

                    setAuditLogs(prev => [newLog, ...prev]);
                    addZeroIntentEco(`[Cotejo Completo] Sello inmutable de verificación emitido para ${newEntity.name} con riesgo de ${score}%.`);

                    // Clean form
                    setNewEntity({
                        name: '',
                        type: 'Colaborador',
                        region: 'Medellín, Antioquia',
                        email: '',
                        nationalId: '',
                        phone: '',
                        inheritanceNotes: ''
                    });
                    setIsScreening(false);
                    setShowForm(false);
                    setSelectedEntity(finalEntity);
                }, 1000);
            }, 1000);
        }, 1000);
    };

    // Quick verify trigger
    const handleQuickVerify = (id: string, action: 'Aprobar' | 'Rechazar') => {
        setEntities(prev => prev.map(ent => {
            if (ent.id === id) {
                const updatedStatus = action === 'Aprobar' ? 'Verificado' : 'Rechazado';
                addZeroIntentEco(`[Gobernanza] Entidad ${ent.name} marcada como ${updatedStatus.toUpperCase()} por aprobación manual.`);
                return { 
                    ...ent, 
                    status: updatedStatus,
                    medellinInheritanceCheck: action === 'Aprobar' ? 'Aprobado' : 'Advertencia',
                    lastChecked: new Date().toISOString().substring(0, 16).replace('T', ' ')
                };
            }
            return ent;
        }));
    };

    // Toggle rule
    const toggleRule = (id: string) => {
        setRules(prev => prev.map(r => r.id === id ? { ...r, isActive: !r.isActive } : r));
        addZeroIntentEco(`[Motor de Reglas] Estado de regla ${id} modificado en tiempo real.`);
    };

    // Filter list
    const filteredEntities = entities.filter(ent => {
        const matchesSearch = ent.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                              ent.region.toLowerCase().includes(searchTerm.toLowerCase()) ||
                              ent.id.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = typeFilter === 'All' || ent.type === typeFilter;
        return matchesSearch && matchesType;
    });

    return (
        <div className="w-full space-y-8 font-mono text-left">
            {/* Header / Intro section with Medellín Context Warning */}
            <div className="p-8 bg-gradient-to-br from-[#0c162d] via-[#091020] to-[#040815] border border-white/5 rounded-[32px] shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none">
                    <Fingerprint className="w-48 h-48 text-blue-500" />
                </div>
                
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-white/5">
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400">
                                LuminaxVerify S-26 Protocol
                            </span>
                        </div>
                        <h2 className="text-2xl font-light text-white tracking-tight">
                            Verificación de Entidades <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-rose-400">En Tiempo Real</span>
                        </h2>
                        <p className="text-xs text-slate-400 leading-relaxed max-w-2xl font-sans">
                            Control ético, privacidad del usuario y cotejo inmutable de colaboradores, clientes y empleados. Filtros automáticos y blindaje especial para herencias, parentescos e identificaciones regionales en Medellín.
                        </p>
                    </div>

                    <button
                        onClick={() => setShowForm(!showForm)}
                        className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-all active:scale-95 flex items-center gap-2 shadow-lg shadow-blue-600/15"
                    >
                        <Fingerprint className="w-4 h-4" />
                        <span>Pasar Filtro a Nueva Entidad</span>
                    </button>
                </div>

                {/* Warning Card: Ojo a Medellín y Herencia de Mamá */}
                <div className="mt-6 p-5 bg-gradient-to-r from-rose-950/40 via-amber-950/20 to-slate-900/60 border border-rose-500/10 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div className="flex gap-4">
                        <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 shrink-0">
                            <ShieldAlert className="w-6 h-6 animate-pulse" />
                        </div>
                        <div className="space-y-1.5">
                            <h4 className="text-xs font-black text-rose-400 uppercase tracking-widest">
                                🚨 CONTROL ESTRICTO: COTEJO DE MEDELLÍN Y LINAGES HEREDITARIOS
                            </h4>
                            <p className="text-[11px] text-slate-300 leading-relaxed max-w-3xl font-sans">
                                <strong>&ldquo;Presta ojo a Medellín y el problema de la herencia de mamá, uno no sabe.&rdquo;</strong> El módulo ha implementado cotejo forense de escrituras, sucesiones testamentarias y consanguinidad notariales en Antioquia. No admitas personal ni firmes acuerdos sin pasar antes por el filtro de autenticidad.
                            </p>
                        </div>
                    </div>
                    <div className="shrink-0 flex items-center gap-2 px-3 py-1.5 bg-rose-500/10 border border-rose-500/20 rounded-lg text-[10px] text-rose-300 font-bold">
                        <span>ESTATUS REGIONAL: BLINDADO</span>
                    </div>
                </div>
            </div>

            {/* Interactive Section 1: Dynamic Screening Form */}
            <AnimatePresence>
                {showForm && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                    >
                        <form onSubmit={handleScreenEntity} className="p-6 bg-slate-950 border border-white/5 rounded-3xl space-y-6">
                            <div className="flex items-center justify-between pb-3 border-b border-white/5">
                                <h3 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-2">
                                    <Sliders className="w-4 h-4 text-blue-400" />
                                    Cuestionario de Screening Preventivo (Colaboradores / Clientes / Empleados)
                                </h3>
                                <button type="button" onClick={() => setShowForm(false)} className="text-slate-400 hover:text-white">
                                    <X className="w-4 h-4" />
                                </button>
                            </div>

                            {isScreening ? (
                                <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                                    <RefreshCw className="w-12 h-12 text-blue-500 animate-spin" />
                                    <p className="text-xs text-white font-bold animate-pulse">{screeningLogText}</p>
                                    <span className="text-[10px] text-slate-500">Ejecutando algoritmo Synapse Infinix con Keycloak OIDC...</span>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        <div>
                                            <label className="block text-[9px] text-slate-500 uppercase font-black mb-2">Nombre Completo de la Entidad</label>
                                            <input
                                                type="text"
                                                required
                                                value={newEntity.name}
                                                onChange={e => setNewEntity({...newEntity, name: e.target.value})}
                                                placeholder="Ej. Carlos Mario Giraldo"
                                                className="w-full bg-slate-900/50 border border-white/5 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-blue-500/50"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-[9px] text-slate-500 uppercase font-black mb-2">Tipo de Entidad</label>
                                            <select
                                                value={newEntity.type}
                                                onChange={e => setNewEntity({...newEntity, type: e.target.value as any})}
                                                className="w-full bg-slate-900/50 border border-white/5 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-blue-500/50"
                                            >
                                                <option value="Colaborador">Colaborador</option>
                                                <option value="Cliente">Cliente (Comprador de Activos)</option>
                                                <option value="Empleado">Empleado (Contratista Interno)</option>
                                            </select>
                                        </div>

                                        <div>
                                            <label className="block text-[9px] text-slate-500 uppercase font-black mb-2">Región / Sede</label>
                                            <input
                                                type="text"
                                                required
                                                value={newEntity.region}
                                                onChange={e => setNewEntity({...newEntity, region: e.target.value})}
                                                placeholder="Ej. Medellín, Antioquia"
                                                className="w-full bg-slate-900/50 border border-white/5 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-blue-500/50"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        <div>
                                            <label className="block text-[9px] text-slate-500 uppercase font-black mb-2">Correo Electrónico</label>
                                            <input
                                                type="email"
                                                required
                                                value={newEntity.email}
                                                onChange={e => setNewEntity({...newEntity, email: e.target.value})}
                                                placeholder="ejemplo@sol.net"
                                                className="w-full bg-slate-900/50 border border-white/5 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-blue-500/50"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-[9px] text-slate-500 uppercase font-black mb-2">Documento de Identidad (C.C. / ID)</label>
                                            <input
                                                type="text"
                                                required
                                                value={newEntity.nationalId}
                                                onChange={e => setNewEntity({...newEntity, nationalId: e.target.value})}
                                                placeholder="CC 71.320..."
                                                className="w-full bg-slate-900/50 border border-white/5 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-blue-500/50"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-[9px] text-slate-500 uppercase font-black mb-2">Teléfono de Contacto</label>
                                            <input
                                                type="text"
                                                required
                                                value={newEntity.phone}
                                                onChange={e => setNewEntity({...newEntity, phone: e.target.value})}
                                                placeholder="+57 311..."
                                                className="w-full bg-slate-900/50 border border-white/5 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-blue-500/50"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-[9px] text-slate-500 uppercase font-black mb-2">
                                            Origen Patrimonial / Relación con Herencias de Medellín (Si aplica)
                                        </label>
                                        <textarea
                                            rows={2}
                                            value={newEntity.inheritanceNotes}
                                            onChange={e => setNewEntity({...newEntity, inheritanceNotes: e.target.value})}
                                            placeholder="Detalles sobre Sucesiones testamentarias de Medellín, notaría de origen de escrituras, nombres de familiares directos, o bien 'Sin herencia en Medellín'."
                                            className="w-full bg-slate-900/50 border border-white/5 rounded-xl px-4 py-3 text-xs text-slate-200 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30"
                                        />
                                    </div>

                                    <div className="flex justify-end gap-3 pt-4 border-t border-white/5">
                                        <button
                                            type="button"
                                            onClick={() => setShowForm(false)}
                                            className="px-4 py-2 text-slate-400 hover:text-white text-xs"
                                        >
                                            Cancelar
                                        </button>
                                        <button
                                            type="submit"
                                            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-all active:scale-95"
                                        >
                                            Radicar y Evaluar en Tiempo Real
                                        </button>
                                    </div>
                                </div>
                            )}
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Config & Privacy Options: Filtro de Frecuencia and Mirror Mode */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* 1. Filtro de Frecuencia */}
                <div className="p-6 bg-slate-950 border border-white/5 rounded-3xl space-y-4">
                    <div className="flex items-center gap-3 pb-3 border-b border-white/5">
                        <Sliders className="w-5 h-5 text-indigo-400" />
                        <div>
                            <h4 className="text-xs font-black text-white uppercase tracking-wider">Filtro de Frecuencia</h4>
                            <p className="text-[9px] text-slate-500">Control granular del flujo de validación</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                            Establece la periodicidad y agresividad con la que se verifican los datos de las entidades registradas. Menos frecuencia respeta más la duración de datos locales.
                        </p>

                        <div className="space-y-2">
                            <div className="flex justify-between text-[10px] text-slate-400">
                                <span>Tiempo Real (Agresivo)</span>
                                <span>Frecuencia: {frequencyMode === 'RealTime' ? 'Inmediato' : frequencyMode === 'Hourly' ? 'Cada Hora' : frequencyMode === 'Daily' ? 'Diario' : 'Manual'}</span>
                            </div>
                            <input 
                                type="range" 
                                min="1" 
                                max="4" 
                                value={frequencySlider}
                                onChange={(e) => {
                                    const val = parseInt(e.target.value);
                                    setFrequencySlider(val);
                                    if (val === 1) setFrequencyMode('RealTime');
                                    else if (val === 2) setFrequencyMode('Hourly');
                                    else if (val === 3) setFrequencyMode('Daily');
                                    else setFrequencyMode('Manual');
                                    addZeroIntentEco(`[Filtro de Frecuencia] Configuración cambiada a nivel ${val}.`);
                                }}
                                className="w-full accent-indigo-500"
                            />
                        </div>

                        <div className="flex gap-2">
                            <span className="text-[9px] bg-slate-900 px-2.5 py-1 rounded border border-white/5 text-indigo-300 font-bold">
                                {frequencyMode === 'RealTime' ? 'Cero Latencia' : 'Ahorro de API'}
                            </span>
                            <span className="text-[9px] bg-slate-900 px-2.5 py-1 rounded border border-white/5 text-slate-400">
                                OIDC Status: ONLINE
                            </span>
                        </div>
                    </div>
                </div>

                {/* 2. Privacidad Ética & Mirror Mode */}
                <div className="p-6 bg-slate-950 border border-white/5 rounded-3xl space-y-4">
                    <div className="flex items-center gap-3 pb-3 border-b border-white/5">
                        <Globe className="w-5 h-5 text-emerald-400" />
                        <div>
                            <h4 className="text-xs font-black text-white uppercase tracking-wider">Privacidad del Yo (Ephemera)</h4>
                            <p className="text-[9px] text-slate-500">Mirroring sin almacenamiento de intención</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                            Activa el modo de <em>Acting as a Mirror</em>. Las intenciones de búsqueda no se persisten en base de datos; solo se proyectan los ecos de verificación de forma efímera.
                        </p>

                        <div className="flex items-center justify-between p-3 bg-black/40 border border-white/5 rounded-xl">
                            <span className="text-[10px] text-slate-300">Modo Espejo Activo</span>
                            <button
                                type="button"
                                onClick={() => {
                                    setActingAsMirrorActive(!actingAsMirrorActive);
                                    addZeroIntentEco(`[Seguridad] Modo Espejo ${!actingAsMirrorActive ? 'Habilitado' : 'Deshabilitado'}.`);
                                }}
                                className={`w-12 h-6 rounded-full transition-all flex items-center p-1 ${actingAsMirrorActive ? 'bg-emerald-500 justify-end' : 'bg-slate-800 justify-start'}`}
                            >
                                <motion.div layout className="w-4 h-4 rounded-full bg-white shadow" />
                            </button>
                        </div>

                        <div className="p-2.5 bg-emerald-500/5 border border-emerald-500/10 rounded-xl text-[9px] text-emerald-400">
                            ✓ No se generan registros comerciales o perfiles intrusivos de intenciones.
                        </div>
                    </div>
                </div>

                {/* 3. Ecos de Pensamiento Transitorios */}
                <div className="p-6 bg-slate-950 border border-white/5 rounded-3xl space-y-4">
                    <div className="flex items-center gap-3 pb-3 border-b border-white/5">
                        <RefreshCw className="w-5 h-5 text-sky-400" />
                        <div>
                            <h4 className="text-xs font-black text-white uppercase tracking-wider">Ecos de Pensamiento</h4>
                            <p className="text-[9px] text-slate-500">Monitoreo de estado volátil</p>
                        </div>
                    </div>

                    <div className="space-y-2.5 max-h-[140px] overflow-y-auto pr-1 custom-scrollbar text-[9px] text-slate-400">
                        {zeroIntentEcos.map((eco, i) => (
                            <div key={i} className="p-2 bg-black/30 border border-white/5 rounded-lg flex gap-2">
                                <span className="text-sky-400 shrink-0">≈</span>
                                <span className="font-mono">{eco}</span>
                            </div>
                        ))}
                        {zeroIntentEcos.length === 0 && (
                            <p className="text-[9px] text-slate-600">Inactivo. Activa el modo espejo.</p>
                        )}
                    </div>
                </div>
            </div>

            {/* Main Interactive Database Grid and Detail Panel */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left: Entities database */}
                <div className="lg:col-span-8 p-6 bg-slate-950 border border-white/5 rounded-[32px] space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/5">
                        <div>
                            <h3 className="text-xs font-black text-white uppercase tracking-wider">Entidades Pendientes y Verificadas</h3>
                            <p className="text-[9px] text-slate-500 mt-0.5">Control preventivo contra suplantación y fraude hereditario</p>
                        </div>

                        <div className="flex items-center gap-2">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={e => setSearchTerm(e.target.value)}
                                    placeholder="Buscar en Medellín, Bogotá..."
                                    className="bg-black/40 border border-white/10 rounded-xl py-1.5 pl-9 pr-3 text-[11px] text-white focus:outline-none focus:border-blue-500/50 placeholder:text-slate-600"
                                />
                            </div>

                            <select
                                value={typeFilter}
                                onChange={e => setTypeFilter(e.target.value as any)}
                                className="bg-black/40 border border-white/10 rounded-xl px-2.5 py-1.5 text-[10px] text-white focus:outline-none focus:border-blue-500/50"
                            >
                                <option value="All">Todos</option>
                                <option value="Colaborador">Colaboradores</option>
                                <option value="Empleado">Empleados</option>
                                <option value="Cliente">Clientes</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-3 max-h-[460px] overflow-y-auto pr-2 custom-scrollbar">
                        {filteredEntities.map(ent => {
                            const isMedellin = ent.region.toLowerCase().includes('medellín') || ent.region.toLowerCase().includes('medellin');
                            return (
                                <div 
                                    key={ent.id} 
                                    onClick={() => setSelectedEntity(ent)}
                                    className={`p-4 bg-black/40 border transition-all rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 cursor-pointer hover:bg-slate-900/40 ${
                                        selectedEntity?.id === ent.id ? 'border-blue-500/35 bg-blue-500/5' : 'border-white/5 hover:border-white/10'
                                    }`}
                                >
                                    <div className="space-y-1.5 text-left">
                                        <div className="flex items-center gap-2">
                                            <span className="text-[10px] text-slate-500 font-bold">{ent.id}</span>
                                            <span className="text-xs font-bold text-white font-sans">{ent.name}</span>
                                            <span className="text-[8px] bg-slate-900 text-slate-400 px-2 py-0.5 rounded border border-white/5 uppercase">
                                                {ent.type}
                                            </span>
                                            {isMedellin && (
                                                <span className="text-[8px] bg-rose-500/10 text-rose-400 px-2 py-0.5 rounded border border-rose-500/20 font-bold">
                                                    Medellín Sucesión Check
                                                </span>
                                            )}
                                        </div>

                                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-slate-400 font-mono">
                                            <span className="flex items-center gap-1">
                                                <MapPin className="w-3 h-3 text-slate-500" />
                                                {ent.region}
                                            </span>
                                            <span>•</span>
                                            <span>{ent.email}</span>
                                        </div>

                                        <div className="flex flex-wrap items-center gap-2 pt-1">
                                            <span className={`text-[8.5px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                                                ent.medellinInheritanceCheck === 'Aprobado' ? 'bg-emerald-500/15 text-emerald-400' :
                                                ent.medellinInheritanceCheck === 'Advertencia' ? 'bg-red-500/15 text-red-400 border border-red-500/20' :
                                                ent.medellinInheritanceCheck === 'Pendiente' ? 'bg-yellow-500/10 text-yellow-400' : 'bg-slate-900 text-slate-500'
                                            }`}>
                                                Herencia: {ent.medellinInheritanceCheck}
                                            </span>

                                            <span className={`text-[8.5px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                                                ent.oidcStatus === 'Validado' ? 'bg-blue-500/15 text-blue-400' : 'bg-red-500/15 text-red-400'
                                            }`}>
                                                OIDC mTLS: {ent.oidcStatus}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Action approval buttons for manually validating/confirming people */}
                                    <div className="flex items-center gap-2.5 shrink-0" onClick={e => e.stopPropagation()}>
                                        <div className="text-right sm:mr-3">
                                            <span className="block text-[8px] text-slate-500 uppercase">Riesgo</span>
                                            <span className={`text-xs font-black ${ent.riskScore > 60 ? 'text-rose-400' : ent.riskScore > 30 ? 'text-yellow-400' : 'text-emerald-400'}`}>
                                                {ent.riskScore}%
                                            </span>
                                        </div>

                                        {ent.status === 'Pendiente' ? (
                                            <div className="flex gap-1.5">
                                                <button
                                                    onClick={() => handleQuickVerify(ent.id, 'Aprobar')}
                                                    className="p-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/25 rounded-lg transition-all"
                                                    title="Aprobar & Verificar"
                                                >
                                                    <Check className="w-3.5 h-3.5" />
                                                </button>
                                                <button
                                                    onClick={() => handleQuickVerify(ent.id, 'Rechazar')}
                                                    className="p-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/25 rounded-lg transition-all"
                                                    title="Rechazar Entidad"
                                                >
                                                    <X className="w-3.5 h-3.5" />
                                                </button>
                                            </div>
                                        ) : (
                                            <span className={`text-[10px] px-2.5 py-1 rounded-xl font-bold uppercase ${
                                                ent.status === 'Verificado' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                                                ent.status === 'Sospechoso' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20 animate-pulse' :
                                                'bg-red-500/10 text-red-400 border border-red-500/20'
                                            }`}>
                                                {ent.status}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            );
                        })}

                        {filteredEntities.length === 0 && (
                            <p className="text-xs text-slate-500 py-8 text-center">No se encontraron colaboradores, clientes o empleados para verificar.</p>
                        )}
                    </div>
                </div>

                {/* Right: Selected Entity details */}
                <div className="lg:col-span-4 space-y-6">
                    {selectedEntity ? (
                        <div className="p-6 bg-slate-950 border border-white/5 rounded-[32px] space-y-5 text-left relative overflow-hidden">
                            <div className="flex items-start justify-between">
                                <div className="space-y-1">
                                    <span className="text-[9px] bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20 uppercase font-bold">
                                        Expediente Analizado
                                    </span>
                                    <h4 className="text-sm font-black text-white font-sans">{selectedEntity.name}</h4>
                                    <p className="text-[10px] text-slate-500">{selectedEntity.id} • {selectedEntity.type}</p>
                                </div>
                                <button 
                                    onClick={() => setSelectedEntity(null)}
                                    className="p-1 text-slate-400 hover:text-white rounded-lg bg-white/5"
                                >
                                    <X className="w-3.5 h-3.5" />
                                </button>
                            </div>

                            <div className="space-y-3 pt-3 border-t border-white/5 text-[10px] font-mono leading-relaxed">
                                <div>
                                    <span className="block text-slate-500 uppercase font-bold text-[8px]">ID Nacional / Cédula</span>
                                    <span className="text-white">{selectedEntity.details.nationalId}</span>
                                </div>

                                <div>
                                    <span className="block text-slate-500 uppercase font-bold text-[8px]">Región / Dirección</span>
                                    <span className="text-white">{selectedEntity.region}</span>
                                </div>

                                <div>
                                    <span className="block text-slate-500 uppercase font-bold text-[8px]">Teléfono</span>
                                    <span className="text-white">{selectedEntity.details.phone}</span>
                                </div>

                                <div className="p-3.5 bg-black/40 border border-white/5 rounded-xl space-y-2">
                                    <span className="block text-slate-500 uppercase font-bold text-[8px]">Informes Notariales (Antioquia)</span>
                                    <p className="text-slate-300 font-sans leading-normal">
                                        {selectedEntity.details.inheritanceOriginNotes || 'Sin notas especiales de herencia.'}
                                    </p>
                                    <div className="flex items-center gap-1.5 mt-2">
                                        <div className={`w-1.5 h-1.5 rounded-full ${selectedEntity.details.familyLineageChecked ? 'bg-emerald-400' : 'bg-yellow-400'}`} />
                                        <span className="text-[9px] text-slate-400">
                                            {selectedEntity.details.familyLineageChecked ? 'Sucesión Directa Validada' : 'Sucesión No Validada'}
                                        </span>
                                    </div>
                                </div>

                                <div>
                                    <span className="block text-slate-500 uppercase font-bold text-[8px]">Firma mTLS y Sello Digital</span>
                                    <code className="text-blue-300 break-all bg-blue-500/5 p-1 rounded block mt-1">
                                        {selectedEntity.details.mtlsThumbprint}
                                    </code>
                                </div>

                                <div className="pt-2">
                                    <span className="block text-slate-500 uppercase font-bold text-[8px] mb-2">Evaluación del Filtro</span>
                                    <div className={`p-3 rounded-xl border flex items-center gap-3 ${
                                        selectedEntity.status === 'Verificado' ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-400' :
                                        selectedEntity.status === 'Sospechoso' ? 'bg-amber-500/5 border-amber-500/20 text-amber-400' :
                                        'bg-red-500/5 border-red-500/20 text-red-400'
                                    }`}>
                                        <Shield className="w-5 h-5 shrink-0" />
                                        <div className="space-y-0.5">
                                            <span className="block text-[10px] font-bold uppercase">Entidad: {selectedEntity.status}</span>
                                            <p className="text-[9px] text-slate-400 font-sans leading-tight">
                                                {selectedEntity.status === 'Verificado' ? 'Aprobado bajo protocolo Veritrust y Sucesión de Medellín.' : 'Falla de acreditación de identidad o reclamación irregular.'}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Quick toggle status buttons */}
                                <div className="flex gap-2 pt-2">
                                    <button
                                        onClick={() => handleQuickVerify(selectedEntity.id, 'Aprobar')}
                                        className="flex-1 py-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 rounded-xl text-xs font-bold transition-all"
                                    >
                                        Acreditar
                                    </button>
                                    <button
                                        onClick={() => handleQuickVerify(selectedEntity.id, 'Rechazar')}
                                        className="flex-1 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-xl text-xs font-bold transition-all"
                                    >
                                        Rechazar
                                    </button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="p-8 bg-slate-950 border border-white/5 rounded-[32px] text-center text-slate-500 space-y-3">
                            <Fingerprint className="w-12 h-12 mx-auto text-slate-600 animate-pulse" />
                            <h4 className="text-xs font-bold text-slate-400 uppercase">Detalle de Sucesión y Parentesco</h4>
                            <p className="text-[10px] leading-relaxed font-sans max-w-xs mx-auto">
                                Selecciona un colaborador, cliente o empleado del panel izquierdo para auditar su linaje hereditario y tokens de seguridad.
                            </p>
                        </div>
                    )}

                    {/* Quick status rules checklist */}
                    <div className="p-6 bg-slate-950 border border-white/5 rounded-[32px] space-y-4">
                        <div className="flex items-center justify-between pb-3 border-b border-white/5">
                            <h4 className="text-xs font-black text-white uppercase tracking-wider">Reglas de Verificación Activas</h4>
                            <span className="text-[9px] bg-blue-500/10 text-blue-400 border border-blue-500/25 px-2 py-0.5 rounded font-bold">
                                {rules.filter(r => r.isActive).length} ON
                            </span>
                        </div>

                        <div className="space-y-3">
                            {rules.map(rule => (
                                <div 
                                    key={rule.id} 
                                    onClick={() => toggleRule(rule.id)}
                                    className={`p-3 bg-black/40 border rounded-xl transition-all cursor-pointer flex items-start gap-2.5 hover:bg-slate-900/40 ${
                                        rule.isActive ? 'border-white/10' : 'border-white/5 opacity-40'
                                    }`}
                                >
                                    <div className="mt-0.5">
                                        {rule.isActive ? (
                                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                                        ) : (
                                            <XCircle className="w-4 h-4 text-slate-500" />
                                        )}
                                    </div>
                                    <div className="space-y-1 text-left">
                                        <div className="flex items-center gap-1.5 flex-wrap">
                                            <span className="text-[9px] text-white font-bold">{rule.name}</span>
                                            <span className="text-[7.5px] bg-rose-500/10 text-rose-400 px-1.5 rounded uppercase">
                                                {rule.severity}
                                            </span>
                                        </div>
                                        <p className="text-[9px] text-slate-400 font-sans leading-normal">{rule.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Verification & Immutable Audit Trail List */}
            <div className="p-6 bg-slate-950 border border-white/5 rounded-[32px] space-y-4 text-left">
                <div className="flex items-center justify-between pb-3 border-b border-white/5">
                    <div>
                        <h4 className="text-xs font-black text-slate-300 uppercase tracking-wider">Registro de Trazabilidad y Auditoría Inmutable (Ledger)</h4>
                        <p className="text-[9px] text-slate-500">Operaciones firmadas digitalmente y ancladas en Veritrust</p>
                    </div>
                    <span className="text-[9px] bg-indigo-500/10 text-indigo-400 border border-indigo-500/25 px-2.5 py-0.5 rounded-xl font-bold">
                        AES-256 KMS SECURED
                    </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {auditLogs.map((log, i) => (
                        <div key={i} className="p-3.5 bg-black/40 border border-white/5 rounded-xl space-y-2 relative overflow-hidden">
                            <div className="flex items-center justify-between">
                                <span className="text-[9px] bg-white/5 px-2 py-0.5 rounded text-slate-400 font-bold">
                                    {log.id}
                                </span>
                                <span className={`text-[8.5px] font-bold ${log.result === 'APROBADO' ? 'text-emerald-400' : 'text-rose-400'}`}>
                                    {log.result}
                                </span>
                            </div>
                            <div>
                                <span className="block text-[8px] text-slate-500 uppercase font-bold">Entidad</span>
                                <span className="text-[10.5px] text-white font-bold">{log.entityName}</span>
                            </div>
                            <div className="flex justify-between items-center text-[9px] pt-1.5 border-t border-white/5">
                                <span className="text-slate-400 font-sans">{log.action}</span>
                                <span className="text-slate-500 text-[8.5px]">{log.timestamp}</span>
                            </div>
                            <div className="text-[8px] text-slate-600 truncate pt-1 font-mono">
                                Hash: <span className="text-slate-400 select-all">{log.hash}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default LuminaxVerify;
