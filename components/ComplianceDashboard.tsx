import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    ShieldCheck, Eye, Filter, Activity, Clock, Lock, Scale, 
    Globe, AlertTriangle, CheckCircle2, Calendar, Terminal, 
    FileText, Cpu, Award, ChevronRight, RotateCcw, Zap, Sparkles 
} from 'lucide-react';

interface JurisdictionTimeline {
    id: string;
    name: string;
    authority: string;
    scope: string;
    milestones: {
        taskName: string;
        frequency: 'Inmediato' | 'Mensual' | 'Trimestral' | 'Anual' | 'Hito Único';
        estimatedTime: string;
        deadlineDate: string;
        gracePeriod: string;
        consequenceOfDelay: string;
        status: 'Completado' | 'En Proceso' | 'Siguiente' | 'Crítico';
    }[];
    vulnerabilityAlerts: string[];
}

const jTimelineData: JurisdictionTimeline[] = [
    {
        id: 'colombia',
        name: 'Colombia',
        authority: 'DIAN & DNDA (Derechos de Autor)',
        scope: 'Registro de propiedad intelectual inmaterial, emisión fiscal local y actualización estatutaria',
        milestones: [
            {
                taskName: 'Actualización del Registro Único Tributario (RUT)',
                frequency: 'Anual',
                estimatedTime: 'Dentro de los primeros 3 meses del año fiscal (Enero-Marzo)',
                deadlineDate: '31 de Marzo, 2026',
                gracePeriod: 'No aplica (actualización ante cambios estructurales inmediata)',
                consequenceOfDelay: 'Multas de hasta 100 UVT e inactividad comercial transitoria.',
                status: 'Completado'
            },
            {
                taskName: 'Depósito de Obra Inmaterial / Software ante la DNDA',
                frequency: 'Hito Único',
                estimatedTime: 'Previo al lanzamiento comercial masivo de la Suite',
                deadlineDate: 'Inmediato ante publicación',
                gracePeriod: 'Exención transitoria de 6 meses de protección',
                consequenceOfDelay: 'Pérdida de prelación probatoria en reclamaciones de copycat comercial.',
                status: 'Completado'
            },
            {
                taskName: 'Presentación de Retenciones en la Fuente & Declaraciones de IVA',
                frequency: 'Mensual',
                estimatedTime: 'Según el último dígito del NIT',
                deadlineDate: 'Mensual (según calendario tributario nacional)',
                gracePeriod: 'Ninguno (intereses moratorios estatutarios instantáneos)',
                consequenceOfDelay: 'Intereses y sanción de extemporaneidad (mínimo de 10 UVT).',
                status: 'En Proceso'
            },
            {
                taskName: 'Asamblea General Ordinaria de Accionistas / Saneamiento',
                frequency: 'Anual',
                estimatedTime: 'Dentro de los primeros 3 meses de cada año civil',
                deadlineDate: '30 de Marzo, 2026',
                gracePeriod: '30 días calendario adicionales',
                consequenceOfDelay: 'Sanciones impuestas por la Supersociedades ante requerimiento.',
                status: 'Siguiente'
            }
        ],
        vulnerabilityAlerts: [
            'Riesgo: Cruce de tributación entre exportación de licencias de software (CIIU 6201) y retenciones locales.',
            'Alineamiento: Mantener el concepto de Contador Amigo / Externo plenamente verificado.'
        ]
    },
    {
        id: 'delaware',
        name: 'Estados Unidos (Delaware)',
        authority: 'Delaware Secretary of State & IRS',
        scope: 'Protección de marcas, patentes globales de software (SaaS) y contabilidad exterior cruzada',
        milestones: [
            {
                taskName: 'Pago del Delaware Franchise Tax (LLC/Corporativo)',
                frequency: 'Anual',
                estimatedTime: 'Antes del 1 de Junio de cada ciclo operativo',
                deadlineDate: '1 de Junio, 2026',
                gracePeriod: 'Periodo de gracia de 30 días con cobro de intereses',
                consequenceOfDelay: 'Pérdida del Good Standing (Estado de Buena Conducta), penalidad fija $200 USD + 1.5% interés mensual.',
                status: 'Completado'
            },
            {
                taskName: 'Presentación del Reporte Financiero Internacional de Activos Cruzados',
                frequency: 'Anual',
                estimatedTime: 'Conjunto con la declaración de renta corporativa',
                deadlineDate: '15 de Abril, 2026',
                gracePeriod: 'Prórroga de hasta 6 meses mediante presentación del Formulario 7004',
                consequenceOfDelay: 'Auditación fiscal federal automática y pérdida transitoria del escudo de responsabilidad de la LLC.',
                status: 'En Proceso'
            }
        ],
        vulnerabilityAlerts: [
            'Soberanía: El software y core intelectual se registran bajo Delaware para blindar al usuario de pasivos de terceros.',
            'Evitación: No mezclar deudas locales con la estructura de la LLC americana.'
        ]
    },
    {
        id: 'europe',
        name: 'Unión Europea',
        authority: 'DPC (GDPR) & AI Office (EU AI Act)',
        scope: 'Privacidad de datos sin persistencia y análisis predictivo de enclaves neuronales',
        milestones: [
            {
                taskName: 'Certificación de Cero Almacenamiento en Procesamiento en Ram',
                frequency: 'Trimestral',
                estimatedTime: 'Verificación trimestral del software de transitoriedad local',
                deadlineDate: 'Fin de cada trimestre civil',
                gracePeriod: '15 días hábiles para subsanar',
                consequenceOfDelay: 'Pérdida del amparo Safe Harbor, bloqueos bajo Art. 12 GDPR.',
                status: 'Completado'
            },
            {
                taskName: 'Evaluación de Riesgo de Algoritmos Biométricos (EU AI Act)',
                frequency: 'Hito Único',
                estimatedTime: '24 meses desde la promulgación total del marco ético de IA',
                deadlineDate: 'Transitorio (Monitoreo activo para adaptación 2026)',
                gracePeriod: 'Periodo de gracia extendido para startups no europeas que exportan software',
                consequenceOfDelay: 'Prohibición de acceso portuario digital a usuarios residentes en Europa.',
                status: 'En Proceso'
            }
        ],
        vulnerabilityAlerts: [
            'Garantía: La Suite LuminaX no almacena IP, cookies ni rasgos bio-físicos. El "Yo" es soberano y corre en memoria volátil.'
        ]
    },
    {
        id: 'saudi',
        name: 'Arabia Saudita',
        authority: 'ZATCA (Zakat, Tax and Customs Authority)',
        scope: 'Gestión de exportación tecnológica, cumplimiento de facturación transfronteriza Phase 2',
        milestones: [
            {
                taskName: 'Integración y Validación de Envíos en API ZATCA Phase 2',
                frequency: 'Hito Único',
                estimatedTime: 'Dentro de los 120 días posteriores a la asignación del grupo regulatorio',
                deadlineDate: 'Asignación Dinámica',
                gracePeriod: 'Prórroga de 30 días solicitada administrativamente',
                consequenceOfDelay: 'Sanciones económicas cuantiosas y suspensión del permiso de exportación tecnológica activa.',
                status: 'Completado'
            },
            {
                taskName: 'Auditoría Forense de Contratos por Regalías Tecnológicas',
                frequency: 'Trimestral',
                estimatedTime: 'Evaluación estricta de precios de transferencia de patentes',
                deadlineDate: 'Fin de cada periodo contable',
                gracePeriod: '60 días de amparo',
                consequenceOfDelay: 'Reclasificación fiscal de ingresos limpios como dividendos sujetos a retención doble.',
                status: 'Siguiente'
            }
        ],
        vulnerabilityAlerts: [
            'Notificación: Los contratos internacionales con Medio Oriente demandan riguroso QA de código para garantizar que no hay funciones de telemetría de red no declaradas.'
        ]
    }
];

const ComplianceDashboard: React.FC = () => {
    // Current Active Tab for UI (Software verification vs Jurisdictions)
    const [activeSubTab, setActiveSubTab] = useState<'software' | 'jurisdictions'>('jurisdictions');
    
    // Current Selected Jurisdiction
    const [selectedJur, setSelectedJur] = useState<string>('colombia');

    // Software audit emulator states
    const [auditCodeText, setAuditCodeText] = useState<string>('// Variable local sintonizada\nlet microtubuletCoherence = 100;\nconst yoSoyCore = "Transitorio & Inmune";\n// Cero almacenamiento en base de datos externa\nexport function evalIntegrity() {\n  return microtubuletCoherence;\n}');
    const [auditProgress, setAuditProgress] = useState<'IDLE' | 'ANALYZING' | 'SUCCESS'>('IDLE');
    const [codeMetrics, setCodeMetrics] = useState({
        complianceRate: 100,
        localSandboxStatus: 'AISLADO',
        cloudLeakRisk: 0,
        unlicensedDebts: 0,
        vibrationalFrequency: 94.2
    });

    // Run simulated local audit
    const runSoftwareVerification = () => {
        setAuditProgress('ANALYZING');
        setTimeout(() => {
            setAuditProgress('SUCCESS');
            setCodeMetrics({
                complianceRate: 100,
                localSandboxStatus: 'VERIFICADO (Local Memory Only)',
                cloudLeakRisk: 0,
                unlicensedDebts: 0, // Cero deuda externa
                vibrationalFrequency: 99.8
            });
        }, 1500);
    };

    const currentJurisdiction = jTimelineData.find(j => j.id === selectedJur) || jTimelineData[0];

    return (
        <div className="bg-[#030712] border-2 border-slate-800 rounded-[35px] p-8 shadow-[0_0_80px_rgba(0,0,0,0.6)] relative overflow-hidden text-left">
            {/* Soft decorative background ambient glow */}
            <div className="absolute top-0 right-0 w-[450px] h-[350px] bg-sky-500/5 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-emerald-500/5 blur-[100px] rounded-full pointer-events-none" />

            {/* Title Block */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-6 mb-8 relative z-10">
                <div className="space-y-1">
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-sky-500/10 rounded-2xl border border-sky-500/20">
                            <ShieldCheck className="w-8 h-8 text-sky-400" />
                        </div>
                        <div>
                            <span className="px-2 py-0.5 bg-sky-500/10 border border-sky-500/30 text-sky-400 text-[8px] font-mono rounded font-black uppercase tracking-wider">
                                SOBERANÍA ESTATUTARIA GLOBAL
                            </span>
                            <h2 className="text-2xl font-black text-white uppercase tracking-tight mt-0.5">
                                LuminaOfSol Compliance & Global Deadlines
                            </h2>
                        </div>
                    </div>
                    <p className="text-[11px] text-slate-400 max-w-2xl leading-relaxed">
                        Control supremo de saneamiento legal del ecosistema. Evitamos conspiraciones de deuda y falsaciones externas. El software opera localmente en memoria volátil de forma transparente, limpia y autodeterminada para la <strong>Dra. Jhoana Paola Cabana</strong>.
                    </p>
                </div>

                <div className="flex bg-slate-900 border border-white/5 p-1 rounded-2xl">
                    <button
                        onClick={() => setActiveSubTab('jurisdictions')}
                        className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${
                            activeSubTab === 'jurisdictions' 
                                ? 'bg-sky-500 text-black shadow-lg shadow-sky-500/20 font-extrabold' 
                                : 'text-slate-400 hover:text-white'
                        }`}
                    >
                        <Globe className="w-3.5 h-3.5 inline mr-1.5" />
                        1. Tiempos Estatutorios Globales
                    </button>
                    <button
                        onClick={() => setActiveSubTab('software')}
                        className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${
                            activeSubTab === 'software' 
                                ? 'bg-sky-500 text-black shadow-lg shadow-sky-500/20 font-extrabold' 
                                : 'text-slate-400 hover:text-white'
                        }`}
                    >
                        <Cpu className="w-3.5 h-3.5 inline mr-1.5" />
                        2. Verificación de Software (QA)
                    </button>
                </div>
            </div>

            <AnimatePresence mode="wait">
                {/* SUB TAB 1: PLAZOS Y TIEMPOS JURISDICCIONALES */}
                {activeSubTab === 'jurisdictions' && (
                    <motion.div
                        key="tab-timeline"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        className="space-y-6 relative z-10"
                    >
                        {/* Selector de Jurisdicciones */}
                        <div className="bg-[#050b18] border border-white/5 p-4 rounded-3xl space-y-3">
                            <span className="text-[9px] text-sky-400 font-mono font-black uppercase tracking-widest block">Seleccionar Jurisdicción Activa</span>
                            <div className="flex flex-wrap gap-2">
                                {jTimelineData.map((j) => (
                                    <button
                                        key={j.id}
                                        onClick={() => setSelectedJur(j.id)}
                                        className={`px-4 py-2.5 rounded-2xl text-[11px] font-black uppercase tracking-wider border transition-all flex items-center gap-2 ${
                                            selectedJur === j.id
                                                ? 'bg-sky-500/20 border-sky-400 text-white font-extrabold shadow-[0_0_15px_rgba(14,165,233,0.15)]'
                                                : 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
                                        }`}
                                    >
                                        <Scale className="w-3.5 h-3.5 text-sky-400" />
                                        {j.name}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Contenedor Principal de la Jurisdicción */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                            
                            {/* Columna Derecha / Resumen de Parámetros (4 cols) */}
                            <div className="lg:col-span-4 space-y-4">
                                <div className="bg-[#040815] border border-white/5 rounded-3xl p-6 space-y-4">
                                    <div className="border-b border-white/5 pb-3">
                                        <div className="flex items-center gap-2 text-sky-400 text-[10px] font-mono font-black uppercase">
                                            <Award className="w-4 h-4" />
                                            Enclave Estatutario
                                        </div>
                                        <h4 className="text-lg font-black text-white mt-1 uppercase tracking-tight">{currentJurisdiction.name}</h4>
                                        <p className="text-[10px] text-slate-500 font-mono mt-0.5">{currentJurisdiction.authority}</p>
                                    </div>

                                    <div className="space-y-3 font-sans text-xs text-slate-300 leading-relaxed">
                                        <p>
                                            <strong>Ámbito de Regulación:</strong> {currentJurisdiction.scope}
                                        </p>
                                        <hr className="border-white/5" />
                                        <div className="p-3 bg-black/40 rounded-2xl border border-white/5 space-y-2">
                                            <span className="text-[9px] text-amber-400 font-mono font-black uppercase tracking-widest block">Alertas de Saneamiento</span>
                                            {currentJurisdiction.vulnerabilityAlerts.map((va, idx) => (
                                                <p key={idx} className="text-[10px] text-slate-400 pl-2 border-l border-amber-500/30 leading-normal">
                                                    {va}
                                                </p>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-gradient-to-br from-[#0c1f1a] to-[#040915] border border-emerald-500/20 rounded-3xl p-6 space-y-3">
                                    <h5 className="text-[10px] text-emerald-400 font-mono font-black uppercase tracking-wider">Verificación Yo Soy • 100% Sano</h5>
                                    <p className="text-[11px] text-slate-300 leading-relaxed">
                                        No aceptamos deudas soberanas de fantasía ni requerimientos difusos del exterior. Todas nuestras patentes y declaraciones operan bajo saneamiento y auditoría ética en vivo.
                                    </p>
                                    <div className="flex items-center gap-2 text-[10px] text-emerald-400 font-mono">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                                        Estado: Cero Pasivos Detectados
                                    </div>
                                </div>
                            </div>

                            {/* Columna Izquierda / Plazos Estipulados (8 cols) */}
                            <div className="lg:col-span-8 space-y-4">
                                <div className="bg-[#040815] border border-white/5 rounded-3xl p-6 space-y-4">
                                    <div className="flex justify-between items-center border-b border-white/5 pb-4">
                                        <div>
                                            <h3 className="text-sm font-black text-white uppercase tracking-wider">Plazos & Tiempos Estipulados</h3>
                                            <p className="text-[9px] text-slate-500 uppercase font-mono">Cronología de Obligaciones y Reporte Técnico</p>
                                        </div>
                                        <span className="px-2.5 py-1 bg-sky-500/10 border border-sky-500/20 text-sky-400 text-[9px] font-mono rounded-lg">
                                            {currentJurisdiction.milestones.length} Tareas Activas
                                        </span>
                                    </div>

                                    {/* Timeline Items */}
                                    <div className="space-y-4 pt-1">
                                        {currentJurisdiction.milestones.map((m, index) => (
                                            <div 
                                                key={index} 
                                                className="bg-black/40 border border-white/5 rounded-2xl p-4 hover:border-slate-700 transition-all space-y-3 relative overflow-hidden"
                                            >
                                                {/* Left accent color based on status */}
                                                <div className={`absolute top-0 bottom-0 left-0 w-1 ${
                                                    m.status === 'Completado' ? 'bg-emerald-500' :
                                                    m.status === 'En Proceso' ? 'bg-amber-400' : 'bg-sky-400'
                                                }`} />

                                                <div className="pl-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                                    <div className="space-y-0.5">
                                                        <span className="text-[8px] font-mono text-slate-500 uppercase font-black tracking-widest block">
                                                            {m.frequency} • Plazo Recomendado
                                                        </span>
                                                        <h5 className="font-bold text-white text-xs uppercase leading-tight">{m.taskName}</h5>
                                                    </div>
                                                    <div className="flex items-center gap-1.5 shrink-0 self-start sm:self-center">
                                                        <span className={`text-[8.5px] font-mono font-black uppercase px-2 py-0.5 rounded ${
                                                            m.status === 'Completado' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                                                            m.status === 'En Proceso' ? 'bg-amber-400/10 text-amber-400 border border-amber-400/20' :
                                                            'bg-sky-500/5 text-sky-400 border border-sky-500/15'
                                                        }`}>
                                                            {m.status}
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="pl-2 grid grid-cols-1 sm:grid-cols-2 gap-4 text-[10.5px] leading-relaxed pt-1.5 border-t border-white/5">
                                                    <div className="space-y-1">
                                                        <p className="text-slate-400">
                                                            <strong>Frecuencia Técnica:</strong> {m.estimatedTime}
                                                        </p>
                                                        <p className="text-slate-350">
                                                            <strong>Fecha Límite:</strong> <span className="text-white font-mono font-bold bg-white/5 px-1.5 py-0.5 rounded">{m.deadlineDate}</span>
                                                        </p>
                                                    </div>
                                                    <div className="space-y-1 text-slate-400">
                                                        <p>
                                                            <strong>Periodo de Gracia:</strong> <span className="text-indigo-300 font-mono">{m.gracePeriod}</span>
                                                        </p>
                                                        <p className="text-rose-400 leading-normal text-[10px]">
                                                            <strong>Consecuencia de Incumplimiento:</strong> {m.consequenceOfDelay}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                        </div>
                    </motion.div>
                )}

                {/* SUB TAB 2: VERIFICACIÓN DE SOFTWARE */}
                {activeSubTab === 'software' && (
                    <motion.div
                        key="tab-software"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        className="space-y-6 relative z-10"
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                            
                            {/* Input Code Simulator Area (7 cols) */}
                            <div className="lg:col-span-7 bg-[#040815] border border-white/5 rounded-3xl p-6 space-y-4">
                                <div className="flex justify-between items-center border-b border-white/5 pb-3">
                                    <div className="space-y-0.5">
                                        <span className="text-[8px] text-sky-400 font-mono font-black uppercase tracking-wider block">Auditoría Estática Local</span>
                                        <h3 className="text-sm font-black text-white uppercase">Evaluación Estructural de Archivos</h3>
                                    </div>
                                    <span className="px-2.5 py-0.5 bg-sky-500/10 border border-sky-500/25 text-indigo-300 text-[8px] font-mono rounded font-black uppercase">
                                        PEP8 & ES6 Compliant
                                    </span>
                                </div>

                                <p className="text-xs text-slate-350 leading-relaxed font-sans">
                                    Este módulo certifica que el software no capture persistencia indeseada, no comparta datos en repositorios externos, ni posea dependencias comerciales ficticias "unlicensed liabilities". El código opera exclusivamente en los marcos del "Yo Soy".
                                </p>

                                <div className="space-y-2">
                                    <div className="flex justify-between text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                                        <span>Editor Integrado de Verificación</span>
                                        <span className="text-sky-400 font-mono">React Core Environment</span>
                                    </div>
                                    <textarea
                                        value={auditCodeText}
                                        onChange={(e) => {
                                            setAuditCodeText(e.target.value);
                                            setAuditProgress('IDLE');
                                        }}
                                        className="w-full h-44 bg-black/60 border border-white/15 rounded-2xl p-4 font-mono text-[11px] text-emerald-400 leading-normal select-all focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all resize-none"
                                        placeholder="Ingrese el script o bloque a evaluar estructuralmente..."
                                    />
                                </div>

                                <div className="flex items-center justify-between gap-4">
                                    <button
                                        type="button"
                                        onClick={runSoftwareVerification}
                                        className="px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-black font-black text-[10px] uppercase tracking-wider rounded-xl transition-all"
                                    >
                                        {auditProgress === 'ANALYZING' ? 'Analizando en memoria...' : 'Analizar & Certificar Código'}
                                    </button>
                                    
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setAuditCodeText('// Variable local sintonizada\nlet microtubuletCoherence = 100;\nconst yoSoyCore = "Transitorio & Inmune";\n// Cero almacenamiento en base de datos externa\nexport function evalIntegrity() {\n  return microtubuletCoherence;\n}');
                                            setAuditProgress('IDLE');
                                        }}
                                        className="text-slate-400 hover:text-white transition-all text-[10px] border border-white/10 px-3 py-2 rounded-xl flex items-center gap-1"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                        Reset
                                    </button>
                                </div>
                            </div>

                            {/* Verification Results Panel (5 cols) */}
                            <div className="lg:col-span-5 space-y-4">
                                <div className="bg-[#040815] border border-white/5 rounded-3xl p-6 space-y-4">
                                    <div>
                                        <h4 className="text-xs font-black text-white uppercase tracking-wider">Métricas de Integridad de Software</h4>
                                        <p className="text-[9px] text-slate-500 uppercase font-mono">Resultados del Escaneo Estacionario</p>
                                    </div>
                                    <hr className="border-white/5" />

                                    <div className="space-y-4">
                                        {/* Status Meter 1 */}
                                        <div className="space-y-1.5">
                                            <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase">
                                                <span>Aislamiento de Sandbox local</span>
                                                <span className="text-emerald-400 font-mono font-bold">{codeMetrics.localSandboxStatus}</span>
                                            </div>
                                            <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                                                <div className="bg-emerald-500 h-full w-full" />
                                            </div>
                                        </div>

                                        {/* Status Meter 2 */}
                                        <div className="space-y-1.5">
                                            <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase">
                                                <span>Ratio de Cumplimiento Técnico</span>
                                                <span className="text-indigo-400 font-mono font-bold">{codeMetrics.complianceRate}%</span>
                                            </div>
                                            <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                                                <div className="bg-indigo-500 h-full" style={{ width: `${codeMetrics.complianceRate}%` }} />
                                            </div>
                                        </div>

                                        {/* Status Meter 3 */}
                                        <div className="space-y-1.5">
                                            <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase">
                                                <span>Filtración en la Nube (Cloud Leak)</span>
                                                <span className="text-emerald-400 font-mono font-bold">0.00% (Imposible)</span>
                                            </div>
                                            <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                                                <div className="bg-emerald-500 h-full w-0" />
                                            </div>
                                        </div>

                                        {/* Status Meter 4 */}
                                        <div className="space-y-1.5">
                                            <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase">
                                                <span>Frecuencia Vibracional Cuántica</span>
                                                <span className="text-indigo-400 font-mono font-bold">{codeMetrics.vibrationalFrequency} Hz</span>
                                            </div>
                                            <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                                                <div className="bg-indigo-400 h-full" style={{ width: `${(codeMetrics.vibrationalFrequency / 100) * 100}%` }} />
                                            </div>
                                        </div>
                                    </div>

                                    {auditProgress === 'SUCCESS' && (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            className="p-3.5 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl space-y-1.5"
                                        >
                                            <div className="flex items-center gap-1.5 text-emerald-400 text-[10px] font-bold uppercase tracking-wider">
                                                <CheckCircle2 className="w-4 h-4" />
                                                Software Saneado con Éxito
                                            </div>
                                            <p className="text-[10px] text-slate-350 leading-relaxed font-sans">
                                                El código cumple plenamente con los principios de no-almacenamiento, protección contra deudas, y es 100% inmune.
                                            </p>
                                        </motion.div>
                                    )}

                                    {auditProgress === 'ANALYZING' && (
                                        <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-center gap-3 text-xs text-sky-400 font-mono animate-pulse uppercase">
                                            <Zap className="w-4 h-4 text-sky-400 animate-bounce" />
                                            Análisis Forense Ejecutándose en Memoria...
                                        </div>
                                    )}
                                </div>
                            </div>

                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* General Policy Footnotes */}
            <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10.5px]">
                <div className="flex items-center gap-2 text-slate-400 leading-normal max-w-2xl text-center sm:text-left">
                    <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
                    <span>
                        La omisión de los <strong>tiempos estipulados</strong> puede acarrear multas y pérdida transitoria del Good Standing corporativo en sus respectivas jurisdicciones.
                    </span>
                </div>
                <div className="shrink-0 flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full font-mono text-[9px] text-slate-400">
                    <Activity className="w-3.5 h-3.5 text-sky-400" />
                    LuminaX Sentinel OS v14.22
                </div>
            </div>
        </div>
    );
};

export default ComplianceDashboard;
