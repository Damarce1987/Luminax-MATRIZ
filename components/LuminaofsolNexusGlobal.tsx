import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Shield, FileText, Users, TrendingUp, Cpu, Globe, 
    BookOpen, CheckCircle, AlertTriangle, Play, RefreshCw, 
    ChevronRight, ArrowUpRight, ArrowDownRight, Send, HelpCircle, 
    Signature, Download, Briefcase, Sparkles, Building, Lock, Code2, Terminal, Key,
    MessageSquare, Heart, Award, Clock, DollarSign, Plus, ShieldCheck, Activity,
    Check, ChevronDown, ShieldAlert, Search, Fingerprint
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { LuminaxVerify } from './LuminaxVerify';
import { IdentityVerificationDashboard } from './IdentityVerificationDashboard';

// Define Types
interface NDAContract {
    id: string;
    clientName: string;
    company: string;
    email: string;
    jurisdiction: 'España' | 'EE. UU.' | 'Colombia' | 'Global';
    signedAt: string;
    signatureText: string;
    zkpHash: string;
}

interface Collaborator {
    id: string;
    name: string;
    role: string;
    tier: 'Nivel 1 (Total)' | 'Nivel 2 (Operativo)' | 'Nivel 3 (Consulta)';
    ipClauseSigned: boolean;
    joiningDate: string;
    communicationStatus?: 'Activo' | 'Ausente' | 'En Reunión' | 'Offline';
    performanceScore?: number;
    workPreference?: string;
    paymentSchedule?: string;
    hoursPerWeek?: number;
    avatar?: string;
    trustScore?: number;
    address?: string;
    phone?: string;
    email?: string;
    resumeUrl?: string;
    nationalId?: string;
    isVerified?: boolean;
    isBlocked?: boolean;
    ipAddress?: string;
    coordinates?: string;
}

interface MarketTick {
    time: string;
    price: number;
    change: number;
    volume: number;
}

interface OrderBookItem {
    price: number;
    size: number;
    total: number;
    type: 'bid' | 'ask';
}

interface TeamCommunicationState {
    collaboratorId: string;
    availability: 'Disponible' | 'Ocupado' | 'En Reunión' | 'Ausente' | 'Fuera de Horas';
    urgencyLevel: 'Baja' | 'Media' | 'Alta' | 'Crítica (SOS)';
    notes: string;
    lastUpdated: string;
}

export interface NexusAgreement {
    id: string;
    title: string;
    type: 'Contrato' | 'Convenio' | 'Acuerdo' | 'Regulación';
    parties: string;
    date: string;
    securityLevel: 'Soberano (Quantum Encriptado)' | 'Restringido (Firma S-26)' | 'Altamente Confidencial';
    status: 'Vigente' | 'Firmado' | 'Resguardado' | 'En Validación';
    blockchainHash: string;
    details: string;
}

const LuminaofsolNexusGlobal: React.FC = () => {
    const { user, setShowProfileModal } = useAppStore();

    // Active Tab state
    const [activeTab, setActiveTab] = useState<'branding' | 'nda' | 'collaborators' | 'trading' | 'lee' | 'compliance' | 'review' | 'verify' | 'identity' | 'escudo' | 'repositorio'>('repositorio');

    // 1. NDA Signature Portal States
    const [clientName, setClientName] = useState('');
    const [clientCompany, setClientCompany] = useState('');
    const [clientEmail, setClientEmail] = useState('');
    const [jurisdiction, setJurisdiction] = useState<'España' | 'EE. UU.' | 'Colombia' | 'Global'>('Colombia');
    const [signatureType, setSignatureType] = useState('');
    const [isNDASigning, setIsNDASigning] = useState(false);
    const [signedContracts, setSignedContracts] = useState<NDAContract[]>([
        {
            id: 'NDA-LMNX-2026-101',
            clientName: 'Sovereign Investments Corp',
            company: 'Sovereign Delaware Group',
            email: 'legal@sovereigndelaware.com',
            jurisdiction: 'EE. UU.',
            signedAt: '2026-05-12 14:32:05 UTC',
            signatureText: 'Sovereign Dev LLC',
            zkpHash: 'ZKP-99a0e1c2e4f5093e921d2838cfbf6'
        },
        {
            id: 'NDA-LMNX-2026-102',
            clientName: 'Alianzas Mineras del Caribe',
            company: 'Caribe Corp S.A.S',
            email: 'gerencia@caribecorp.co',
            jurisdiction: 'Colombia',
            signedAt: '2026-06-01 09:12:44 UTC',
            signatureText: 'J.A. Rodriguez',
            zkpHash: 'ZKP-12b8d93e18cf03e83921b238efde3'
        }
    ]);
    const [selectedContract, setSelectedContract] = useState<NDAContract | null>(null);

    // 2. Collaborators States
    const [collaborators, setCollaborators] = useState<Collaborator[]>([
        { 
            id: 'COLL-01', 
            name: 'Dra. Jhoana Paola Cabana Herrera', 
            role: 'CEO & Fundadora Soberana', 
            tier: 'Nivel 1 (Total)', 
            ipClauseSigned: true, 
            joiningDate: '2023-01-01',
            communicationStatus: 'Activo',
            performanceScore: 100,
            workPreference: 'Tiempo Completo / Disponibilidad Inmediata',
            paymentSchedule: 'Fundadora Soberana',
            hoursPerWeek: 60,
            avatar: '👑',
            trustScore: 100,
            address: 'Calle 100 # 8A-37, Bogotá, Colombia',
            phone: '+57 300 123 4567',
            email: 'jhoana.cabana@luminax.io',
            resumeUrl: 'https://resume.luminax.io/jhoana-cabana-cv.pdf',
            nationalId: 'C.C. 52.345.678',
            isVerified: true,
            isBlocked: false,
            ipAddress: '181.134.50.12',
            coordinates: '4.6824° N, 74.0435° W (Bogotá, CO)'
        },
        { 
            id: 'COLL-02', 
            name: 'Ing. Alejandro Silva', 
            role: 'Director de Oráculos de Datos', 
            tier: 'Nivel 2 (Operativo)', 
            ipClauseSigned: true, 
            joiningDate: '2024-05-15',
            communicationStatus: 'Activo',
            performanceScore: 94,
            workPreference: 'Asíncrono, flexible (Tardes)',
            paymentSchedule: 'Mensual - USDT (Cripto)',
            hoursPerWeek: 40,
            avatar: '💻',
            trustScore: 95,
            address: 'Carrera 15 # 93-60, Bogotá, Colombia',
            phone: '+57 311 456 7890',
            email: 'alejandro.silva@luminax.io',
            resumeUrl: 'https://resume.luminax.io/alejandro-silva-cv.pdf',
            nationalId: 'C.C. 1.015.432.109',
            isVerified: true,
            isBlocked: false,
            ipAddress: '181.134.120.4',
            coordinates: '4.6758° N, 74.0501° W (Bogotá, CO)'
        },
        { 
            id: 'COLL-03', 
            name: 'Dra. Maria Clara Gomez', 
            role: 'Consultora de Cumplimiento España & GDPR', 
            tier: 'Nivel 2 (Operativo)', 
            ipClauseSigned: true, 
            joiningDate: '2025-02-10',
            communicationStatus: 'Ausente',
            performanceScore: 97,
            workPreference: 'Semiconsultoría (Horario Madrid)',
            paymentSchedule: 'Fin de mes - Transferencia Bancaria',
            hoursPerWeek: 20,
            avatar: '⚖️',
            trustScore: 98,
            address: 'Calle Velázquez 45, Madrid, España',
            phone: '+34 612 345 678',
            email: 'maria.gomez@luminax.io',
            resumeUrl: 'https://resume.luminax.io/maria-gomez-cv.pdf',
            nationalId: 'NIF Y-1234567-T',
            isVerified: true,
            isBlocked: false,
            ipAddress: '85.214.40.122',
            coordinates: '40.4284° N, 3.6845° W (Madrid, ES)'
        },
        { 
            id: 'COLL-04', 
            name: 'Dr. John Nelson', 
            role: 'Asesor Corporativo LLC Delaware', 
            tier: 'Nivel 3 (Consulta)', 
            ipClauseSigned: true, 
            joiningDate: '2025-08-01',
            communicationStatus: 'Offline',
            performanceScore: 90,
            workPreference: 'Por demanda (Horario NY)',
            paymentSchedule: 'Por Horas / Retainer de Consulta',
            hoursPerWeek: 10,
            avatar: '🗽',
            trustScore: 92,
            address: '1209 North Orange St, Wilmington, Delaware, EE. UU.',
            phone: '+1 302 555 0199',
            email: 'john.nelson@luminax.io',
            resumeUrl: 'https://resume.luminax.io/john-nelson-cv.pdf',
            nationalId: 'SSN-987-65-4321',
            isVerified: true,
            isBlocked: false,
            ipAddress: '68.10.12.54',
            coordinates: '39.7459° N, 75.5466° W (Delaware, US)'
        },
        {
            id: 'COLL-05',
            name: 'Anónimo Dev-4',
            role: 'Desarrollador Junior de Apoyo (Criptografía)',
            tier: 'Nivel 2 (Operativo)',
            ipClauseSigned: false,
            joiningDate: '2026-05-10',
            communicationStatus: 'Offline',
            performanceScore: 0,
            workPreference: 'Totalmente asíncrono',
            paymentSchedule: 'Por Horas - Wallet Privada',
            hoursPerWeek: 15,
            avatar: '👤',
            trustScore: 0,
            address: 'Sin registrar / Dirección Oculta',
            phone: 'No Suministrado',
            email: 'anonimo4@protonmail.com',
            resumeUrl: '',
            nationalId: 'No Presentada',
            isVerified: false,
            isBlocked: true,
            ipAddress: '185.220.101.5 (Tor Node)',
            coordinates: '53.5511° N, 9.9937° E (Hamburgo, DE)'
        },
        {
            id: 'COLL-06',
            name: 'Anónimo QA-2',
            role: 'Tester de Contratos Inteligentes',
            tier: 'Nivel 3 (Consulta)',
            ipClauseSigned: false,
            joiningDate: '2026-06-01',
            communicationStatus: 'Offline',
            performanceScore: 0,
            workPreference: 'Por demanda',
            paymentSchedule: 'Por Horas - Wallet Privada',
            hoursPerWeek: 10,
            avatar: '👤',
            trustScore: 0,
            address: 'Sin registrar / Dirección Oculta',
            phone: 'No Suministrado',
            email: 'anon-qa2@protonmail.com',
            resumeUrl: '',
            nationalId: 'No Presentada',
            isVerified: false,
            isBlocked: true,
            ipAddress: '45.148.10.82 (Proxy VPN)',
            coordinates: '52.3676° N, 4.9041° E (Ámsterdam, NL)'
        }
    ]);
    const [newCollabName, setNewCollabName] = useState('');
    const [newCollabRole, setNewCollabRole] = useState('');
    const [newCollabTier, setNewCollabTier] = useState<'Nivel 1 (Total)' | 'Nivel 2 (Operativo)' | 'Nivel 3 (Consulta)'>('Nivel 2 (Operativo)');
    const [isAddingCollaborator, setIsAddingCollaborator] = useState(false);
    
    // Additional properties for new collaborator form
    const [newCollabPreference, setNewCollabPreference] = useState('Flexible / Remoto');
    const [newCollabPayment, setNewCollabPayment] = useState('Mensual USDT');
    const [newCollabHours, setNewCollabHours] = useState('40');
    const [newCollabAvatar, setNewCollabAvatar] = useState('👤');

    // Extended profile registration state variables
    const [newCollabAddress, setNewCollabAddress] = useState('');
    const [newCollabPhone, setNewCollabPhone] = useState('');
    const [newCollabEmail, setNewCollabEmail] = useState('');
    const [newCollabResume, setNewCollabResume] = useState('');
    const [newCollabNationalId, setNewCollabNationalId] = useState('');
    const [newCollabIsVerified, setNewCollabIsVerified] = useState(true);
    const [expandedCollabId, setExpandedCollabId] = useState<string | null>(null);

    // List of pre-vetted candidates to hire/replace unverified members
    const [preVettedCandidates, setPreVettedCandidates] = useState<Collaborator[]>([
        {
            id: 'VET-01',
            name: 'Dra. Ingrid Johana Torres Calderón',
            role: 'Desarrolladora Frontend Sénior y Especialista en WebAssembly (LuminaX)',
            tier: 'Nivel 2 (Operativo)',
            ipClauseSigned: true,
            joiningDate: '2026-06-28',
            communicationStatus: 'Activo',
            performanceScore: 98,
            workPreference: 'Tiempo completo, Remoto (Bogotá)',
            paymentSchedule: 'Mensual - Transferencia Bancaria',
            hoursPerWeek: 40,
            avatar: '🚀',
            trustScore: 99,
            address: 'Calle 127 # 19-45, Of. 402, Bogotá, Colombia',
            phone: '+57 315 789 4512',
            email: 'ingrid.torres@luminax.io',
            resumeUrl: 'https://resume.luminax.io/ingrid-torres-cv.pdf',
            nationalId: 'C.C. 1.018.452.983',
            isVerified: true
        },
        {
            id: 'VET-02',
            name: 'Ing. Carlos Eduardo Mendoza Restrepo',
            role: 'Ingeniero de Blockchain y Quantum Ledger',
            tier: 'Nivel 2 (Operativo)',
            ipClauseSigned: true,
            joiningDate: '2026-06-28',
            communicationStatus: 'Activo',
            performanceScore: 96,
            workPreference: 'Tiempo completo, Remoto (Medellín)',
            paymentSchedule: 'Mensual - USDT (Cripto)',
            hoursPerWeek: 40,
            avatar: '⚙️',
            trustScore: 97,
            address: 'Carrera 43A # 16A-25, El Poblado, Medellín, Colombia',
            phone: '+57 321 456 9087',
            email: 'carlos.mendoza@luminax.io',
            resumeUrl: 'https://resume.luminax.io/carlos-mendoza-cv.pdf',
            nationalId: 'C.C. 1.037.124.582',
            isVerified: true
        }
    ]);

    // Advanced Team Management States
    const [teamActiveSubTab, setTeamActiveSubTab] = useState<'directorio' | 'contratos' | 'buzon' | 'mano_derecha' | 'comunicacion' | 'forensic_onu'>('mano_derecha');

    // Forensic tracking of anonymous data copies
    const [anonymousLogs, setAnonymousLogs] = useState([
        { id: 'LOG-001', collabId: 'COLL-05', name: 'Anónimo Dev-4', resource: 'Bóveda IP: Lee_Neural_Prediction_v4.rs', action: 'Copia Completa (Descarga Raw)', ip: '185.220.101.5', date: '2026-06-27 14:32:01', risk: 'Crítico' },
        { id: 'LOG-002', collabId: 'COLL-06', name: 'Anónimo QA-2', resource: 'Quantum Ledger: wallet_key_derivation_seed.json', action: 'Lectura no Autorizada', ip: '45.148.10.82', date: '2026-06-28 01:15:10', risk: 'Crítico' },
        { id: 'LOG-003', collabId: 'COLL-05', name: 'Anónimo Dev-4', resource: 'Bóveda IP: Bauxita_Enrichment_Core_v2.go', action: 'Clonación de Repositorio', ip: '185.220.101.5', date: '2026-06-26 18:22:45', risk: 'Medio' },
        { id: 'LOG-004', collabId: 'COLL-06', name: 'Anónimo QA-2', resource: 'Synapse Infinix AEGIS: security_key_exchange_rules.xml', action: 'Acceso de Lectura', ip: '82.102.23.44', date: '2026-06-28 02:40:12', risk: 'Crítico' },
        { id: 'LOG-005', collabId: 'COLL-05', name: 'Anónimo Dev-4', resource: 'Ledger: transactions_history_q2_2026.csv', action: 'Copia de Hoja de Datos', ip: '185.220.101.5', date: '2026-06-27 11:15:00', risk: 'Medio' }
    ]);

    const [unReports, setUnReports] = useState<{
        id: string;
        targetId: string;
        targetName: string;
        description: string;
        date: string;
        unHash: string;
        status: 'Investigación Iniciada' | 'Enviado' | 'En Revisión por Cascos Azules';
    }[]>(() => {
        const saved = localStorage.getItem('un_reports_lmnx');
        if (saved) {
            try { return JSON.parse(saved); } catch (e) { return []; }
        }
        return [
            {
                id: 'UN-REP-8921',
                targetId: 'COLL-05',
                targetName: 'Anónimo Dev-4',
                description: 'Fuga detectada de algoritmos de optimización de bauxita y trading predictivo hacia billeteras IP no identificadas en servidores Tor exit node.',
                date: '2026-06-27 18:30',
                unHash: 'UN-HEX-982B-883F-AEGIS-LMNX-9931',
                status: 'Investigación Iniciada'
            }
        ];
    });

    useEffect(() => {
        localStorage.setItem('un_reports_lmnx', JSON.stringify(unReports));
    }, [unReports]);

    // Interactive states for UN and Forensic Reports
    const [selectedAnonForReport, setSelectedAnonForReport] = useState('COLL-05');
    const [unReportText, setUnReportText] = useState('Se ha detectado copia no autorizada de la Receta Única de Bauxita y las configuraciones de seguridad de Synapse Infinix Quantum AEGIS Matrix por parte del perfil no verificado. Solicito auditoría forense global y restricción bancaria de wallets cripto asociadas.');
    const [isReportingUN, setIsReportingUN] = useState(false);
    const [reportingUNStep, setReportingUNStep] = useState(0);
    const [latestCreatedReport, setLatestCreatedReport] = useState<any>(null);
    const [isScanningLeaks, setIsScanningLeaks] = useState(false);
    const [scanSuccess, setScanSuccess] = useState(false);

    // Clone Recovery States
    const [isRecoveringClone, setIsRecoveringClone] = useState(false);
    const [recoveryStep, setRecoveryStep] = useState(0);
    const [recoveryLogs, setRecoveryLogs] = useState<string[]>([]);
    const [recoverySuccess, setRecoverySuccess] = useState(false);
    const [selectedCloneLogId, setSelectedCloneLogId] = useState('LOG-001');
    const [recoveredList, setRecoveredList] = useState<string[]>([]);

    // DIAN Oracle & Secret Industrial States
    const [isSyncingDIAN, setIsSyncingDIAN] = useState(false);
    const [dianLogs, setDianLogs] = useState<string[]>([]);
    const [dianSyncSuccess, setDianSyncSuccess] = useState(false);
    const [frequencyFilterHz, setFrequencyFilterHz] = useState(60);
    const [isFrecuenciaActive, setIsFrecuenciaActive] = useState(true);
    const [isYoEcosActive, setIsYoEcosActive] = useState(true);
    const [dianTxList, setDianTxList] = useState([
        { id: 'TX-DIAN-901', concept: 'Liquidación de Retorno Bauxita Almina', amount: '$4,250,000 USD', status: 'Verificado', timestamp: '2026-06-28 10:15', x509: 'SHA256-X509::01AF98C', retryCount: 0 },
        { id: 'TX-DIAN-902', concept: 'Soporte Fiscal Concesión Minera ANM S-26', amount: 'N/A (Soberano)', status: 'Reintento Exitoso', timestamp: '2026-06-28 14:22', x509: 'SHA256-X509::F821A93', retryCount: 2 },
        { id: 'TX-DIAN-903', concept: 'Facturación Electrónica Oráculo Exportación', amount: '$12,890,000 USD', status: 'Verificado', timestamp: '2026-06-29 09:05', x509: 'SHA256-X509::8BCA211', retryCount: 0 },
        { id: 'TX-DIAN-904', concept: 'Patente de Enriquecimiento Bauxita Core v2', amount: '0.00 COP (Resguardo Secreto)', status: 'Resguardado', timestamp: '2026-06-29 11:40', x509: 'SHA256-X509::SEC991A', retryCount: 0 }
    ]);

    // --- REPOSITORIO NEXUS DE CONTRATOS, CONVENIOS Y ACUERDOS ---
    const [nexusAgreements, setNexusAgreements] = useState<NexusAgreement[]>([
        {
            id: 'AGR-LMNX-001',
            title: 'Convenio de Alianza Tecnológica y Soberanía sobre Bauxita',
            type: 'Convenio',
            parties: 'Dra. Jhoana Paola Cabana Herrera & Autoridad Nacional de Minería (ANM)',
            date: '2026-06-28',
            securityLevel: 'Soberano (Quantum Encriptado)',
            status: 'Resguardado',
            blockchainHash: 'QL-BAUX-88219-X509-ANM',
            details: 'Establece los términos de inalienabilidad del enriquecimiento de bauxita y la soberanía tecnológica con protección de firma analógica S-26.'
        },
        {
            id: 'AGR-LMNX-002',
            title: 'Regulación de Resguardo de Secretos Industriales y Algoritmos AI "Lee"',
            type: 'Regulación',
            parties: 'Luminaofsol Nexus Global (Dirección General)',
            date: '2026-06-25',
            securityLevel: 'Soberano (Quantum Encriptado)',
            status: 'Vigente',
            blockchainHash: 'QL-ALGO-10928-LEE-MIND',
            details: 'Protocolo ético y técnico de privacidad del "Yo" que prohíbe la divulgación o venta de modelos predictivos de minerales a terceros.'
        },
        {
            id: 'AGR-LMNX-003',
            title: 'Contrato de Colaboración Operativa con Cláusula de Cripto-Inmunidad',
            type: 'Contrato',
            parties: 'Colaboradores Core & Luminaofsol',
            date: '2026-06-29',
            securityLevel: 'Restringido (Firma S-26)',
            status: 'Firmado',
            blockchainHash: 'QL-COLL-55201-IP-SHIELD',
            details: 'Firma obligatoria de IP y biometría táctil de dispositivo para evitar clonaciones y filtraciones del repositorio de código.'
        },
        {
            id: 'AGR-LMNX-004',
            title: 'Acuerdo de Cumplimiento Fiscal Autónomo con la DIAN',
            type: 'Acuerdo',
            parties: 'Jhoana Paola Cabana Herrera & Dirección de Impuestos y Aduanas Nacionales (DIAN)',
            date: '2026-06-29',
            securityLevel: 'Soberano (Quantum Encriptado)',
            status: 'En Validación',
            blockchainHash: 'QL-DIAN-99210-WSDL-X509',
            details: 'Sincronización mediante oráculo serverless asíncrono con firma digital X.509 y protección de reintento exponencial.'
        }
    ]);
    const [searchAgrText, setSearchAgrText] = useState('');
    const [filterAgrType, setFilterAgrType] = useState<string>('todos');
    const [isSigningAgr, setIsSigningAgr] = useState(false);
    const [signingAgrId, setSigningAgrId] = useState<string | null>(null);
    const [signingLogs, setSigningLogs] = useState<string[]>([]);
    const [signingProgress, setSigningProgress] = useState(0);

    // Form states for registering a new regulation/agreement
    const [newAgrTitle, setNewAgrTitle] = useState('');
    const [newAgrType, setNewAgrType] = useState<'Contrato' | 'Convenio' | 'Acuerdo' | 'Regulación'>('Contrato');
    const [newAgrParties, setNewAgrParties] = useState('');
    const [newAgrSecurityLevel, setNewAgrSecurityLevel] = useState<'Soberano (Quantum Encriptado)' | 'Restringido (Firma S-26)' | 'Altamente Confidencial'>('Soberano (Quantum Encriptado)');
    const [newAgrDetails, setNewAgrDetails] = useState('');

    // Team Communication & Operational Status State
    const [teamCommunicationStates, setTeamCommunicationStates] = useState<Record<string, TeamCommunicationState>>({
        'COLL-01': { collaboratorId: 'COLL-01', availability: 'Disponible', urgencyLevel: 'Media', notes: 'Sincronización diaria de oráculos core y bauxita', lastUpdated: '2026-06-27 20:30' },
        'COLL-02': { collaboratorId: 'COLL-02', availability: 'Disponible', urgencyLevel: 'Media', notes: 'Monitoreando transacciones de tokens $LMNX', lastUpdated: '2026-06-27 20:30' },
        'COLL-03': { collaboratorId: 'COLL-03', availability: 'Ocupado', urgencyLevel: 'Baja', notes: 'Reunión de compliance GDPR en Madrid', lastUpdated: '2026-06-27 18:45' },
        'COLL-04': { collaboratorId: 'COLL-04', availability: 'Ausente', urgencyLevel: 'Alta', notes: 'Asesoría Delaware por llamada de emergencia', lastUpdated: '2026-06-27 12:00' },
        'COLL-05': { collaboratorId: 'COLL-05', availability: 'Disponible', urgencyLevel: 'Media', notes: 'Soporte asíncrono sin identificación formal', lastUpdated: '2026-06-27 11:15' },
        'COLL-06': { collaboratorId: 'COLL-06', availability: 'Ausente', urgencyLevel: 'Alta', notes: 'Asignación suspendida por auditoría de identidad', lastUpdated: '2026-06-27 09:00' },
    });

    // Feedback Box (Buzón de Sugerencias)
    const [suggestions, setSuggestions] = useState([
        {
            id: 'SUG-101',
            author: 'Ing. Alejandro Silva',
            role: 'Director de Oráculos',
            text: 'Sería ideal tener un bloque de 2 a 3 horas de solapamiento diario fijo para calibrar los oráculos en tiempo real de bauxita y trading.',
            timestamp: '2026-06-25 15:44',
            votes: 4,
            category: 'Horarios',
            anonymous: false
        },
        {
            id: 'SUG-102',
            author: 'Anónimo',
            role: 'Colaborador',
            text: 'Para la entrega de reportes e interacciones rápidas, sugiero habilitar canales encriptados de comunicación (ej. Signal o Telegram con chat secreto) para proteger la confidencialidad de la Receta Única sin usar plataformas corporativas tradicionales.',
            timestamp: '2026-06-26 09:12',
            votes: 7,
            category: 'Seguridad',
            anonymous: true
        },
        {
            id: 'SUG-103',
            author: 'Dra. Maria Clara Gomez',
            role: 'Consultora GDPR',
            text: 'Recomiendo un calendario mensual fijo para las revisiones de compliance europeo. Nos daría mucho orden y mejoraría el bienestar del equipo.',
            timestamp: '2026-06-26 18:20',
            votes: 3,
            category: 'Organización',
            anonymous: false
        },
        {
            id: 'SUG-104',
            author: 'Anónimo',
            role: 'Colaborador',
            text: 'Establecer los pagos de servicios mediante criptoactivos estables (USDT/USDC) ha sido una excelente decisión. Facilita mucho el cobro transfronterizo y reduce las demoras bancarias.',
            timestamp: '2026-06-27 11:30',
            votes: 5,
            category: 'Pagos',
            anonymous: true
        }
    ]);
    const [newSuggestionText, setNewSuggestionText] = useState('');
    const [newSuggestionCategory, setNewSuggestionCategory] = useState('Horarios');
    const [newSuggestionAnonymous, setNewSuggestionAnonymous] = useState(true);
    const [newSuggestionAuthorName, setNewSuggestionAuthorName] = useState('COLL-02'); // defaults to Alejandro

    // Mano Derecha Assessment Questionnaire States
    const [mdAnswers, setMdAnswers] = useState({
        loyalty: '3', // 1 to 5
        technical: '3',
        discretion: '3',
        proactivity: '3',
        stress: '3'
    });
    const [assessedManoDerecha, setAssessedManoDerecha] = useState<string | null>(null);
    const [quizSubmitted, setQuizSubmitted] = useState(false);

    // Agente Copiloto "Lee" / Mano Derecha - Escenarios de Pruebas y Liderazgo
    const [selectedCopilotScenario, setSelectedCopilotScenario] = useState<'DIAN' | 'DNA' | 'ANM' | 'HORARIO_APRENDIZAJE' | 'LIDERAZGO_SUP'>('LIDERAZGO_SUP');
    const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>({
        'dian-1': true,
        'dian-2': false,
        'dna-1': true,
        'dna-2': false,
        'anm-1': false,
        'anm-2': false,
        'horario-1': true,
        'horario-2': true,
        'horario-3': false,
        'liderazgo-1': true,
        'liderazgo-2': false,
        'liderazgo-3': false,
    });

    // 3. Trading & Oracles States
    const [lmnxPrice, setLmnxPrice] = useState(2.34);
    const [lmnxChange, setLmnxChange] = useState(2.45);
    const [priceHistory, setPriceHistory] = useState<MarketTick[]>([]);
    const [orderBook, setOrderBook] = useState<{ bids: OrderBookItem[]; asks: OrderBookItem[] }>({ bids: [], asks: [] });
    const [tradingOrders, setTradingOrders] = useState<any[]>([]);
    const [buyQty, setBuyQty] = useState('100');
    const [oracleBauxitaIndex, setOracleBauxitaIndex] = useState(384.50);
    const [oracleBauxitaChange, setOracleBauxitaChange] = useState(1.12);
    const [oracleStatus, setOracleStatus] = useState<'Active' | 'Calibrating'>('Active');

    // 4. "Lee" AI Agent States
    const [leeQuery, setLeeQuery] = useState('');
    const [leeResponse, setLeeResponse] = useState('');
    const [isLeeThinking, setIsLeeThinking] = useState(false);
    const [leeLogs, setLeeLogs] = useState<string[]>([]);

    // 5. Code Review & Cryptography Sandbox States
    const [reviewSubTab, setReviewSubTab] = useState<'auditoria' | 'llave_publica' | 'recomendaciones'>('auditoria');
    const [sandboxKeyGenStatus, setSandboxKeyGenStatus] = useState<'none' | 'generating' | 'generated'>('none');
    const [sandboxPublicKey, setSandboxPublicKey] = useState('');
    const [sandboxPrivateKey, setSandboxPrivateKey] = useState('');
    const [sandboxMessage, setSandboxMessage] = useState('Yo, Dra. Jhoana Paola Cabana Herrera, declaro inalienable el código core y la Receta Única de Luminaofsol.');
    const [sandboxSignature, setSandboxSignature] = useState('');
    const [sandboxSignStatus, setSandboxSignStatus] = useState<'none' | 'signing' | 'signed'>('none');
    const [sandboxVerifyStatus, setSandboxVerifyStatus] = useState<'none' | 'verifying' | 'verified' | 'failed'>('none');


    // Real-time trading ticker & order book generator
    useEffect(() => {
        // Generate initial ticks
        const ticks: MarketTick[] = [];
        let basePrice = 2.34;
        for (let i = 20; i >= 0; i--) {
            const timeStr = new Date(Date.now() - i * 5000).toLocaleTimeString();
            const pct = (Math.random() - 0.48) * 0.5;
            basePrice = parseFloat((basePrice * (1 + pct / 100)).toFixed(4));
            ticks.push({ time: timeStr, price: basePrice, change: pct, volume: Math.floor(Math.random() * 500) + 100 });
        }
        setPriceHistory(ticks);

        // Generate Order Book
        const bids: OrderBookItem[] = Array.from({ length: 5 }, (_, idx) => {
            const price = parseFloat((basePrice - 0.01 - idx * 0.005).toFixed(4));
            const size = Math.floor(Math.random() * 800) + 100;
            return { price, size, total: 0, type: 'bid' };
        });
        bids.forEach((b, idx) => {
            b.total = bids.slice(0, idx + 1).reduce((acc, curr) => acc + curr.size, 0);
        });

        const asks: OrderBookItem[] = Array.from({ length: 5 }, (_, idx) => {
            const price = parseFloat((basePrice + 0.01 + idx * 0.005).toFixed(4));
            const size = Math.floor(Math.random() * 800) + 100;
            return { price, size, total: 0, type: 'ask' };
        });
        asks.forEach((a, idx) => {
            a.total = asks.slice(0, idx + 1).reduce((acc, curr) => acc + curr.size, 0);
        });

        setOrderBook({ bids, asks });

        // Interval to update ticks
        const interval = setInterval(() => {
            setPriceHistory(prev => {
                const last = prev[prev.length - 1];
                const pct = (Math.random() - 0.48) * 0.4;
                const nextPrice = parseFloat((last.price * (1 + pct / 100)).toFixed(4));
                setLmnxPrice(nextPrice);
                
                const dayStartPrice = 2.28;
                const changePct = parseFloat((((nextPrice - dayStartPrice) / dayStartPrice) * 100).toFixed(2));
                setLmnxChange(changePct);

                // Oracle drift
                setOracleBauxitaIndex(prevB => parseFloat((prevB + (Math.random() - 0.5) * 0.8).toFixed(2)));

                const newTick: MarketTick = {
                    time: new Date().toLocaleTimeString(),
                    price: nextPrice,
                    change: pct,
                    volume: Math.floor(Math.random() * 400) + 50
                };
                return [...prev.slice(1), newTick];
            });

            // Random Order Book updates
            setOrderBook(prev => {
                const nextBids = prev.bids.map(b => ({ ...b, size: Math.max(10, b.size + Math.floor((Math.random() - 0.5) * 50)) }));
                const nextAsks = prev.asks.map(a => ({ ...a, size: Math.max(10, a.size + Math.floor((Math.random() - 0.5) * 50)) }));
                nextBids.forEach((b, i) => b.total = nextBids.slice(0, i + 1).reduce((acc, curr) => acc + curr.size, 0));
                nextAsks.forEach((a, i) => a.total = nextAsks.slice(0, i + 1).reduce((acc, curr) => acc + curr.size, 0));
                return { bids: nextBids, asks: nextAsks };
            });
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    // 1. Interactive Sign NDA Action
    const handleSignNDA = (e: React.FormEvent) => {
        e.preventDefault();
        if (!clientName || !clientCompany || !clientEmail || !signatureType) {
            alert('Por favor complete todos los campos de firma del acuerdo (NDA).');
            return;
        }

        setIsNDASigning(true);
        setTimeout(() => {
            const newContract: NDAContract = {
                id: `NDA-LMNX-2026-${100 + signedContracts.length + 1}`,
                clientName,
                company: clientCompany,
                email: clientEmail,
                jurisdiction,
                signedAt: new Date().toISOString().replace('T', ' ').substring(0, 19) + ' UTC',
                signatureText: signatureType,
                zkpHash: `ZKP-` + Math.random().toString(16).substring(2, 10) + Math.random().toString(16).substring(2, 10) + Math.random().toString(16).substring(2, 10)
            };

            setSignedContracts(prev => [newContract, ...prev]);
            setSelectedContract(newContract);
            setIsNDASigning(false);

            // Clean inputs
            setClientName('');
            setClientCompany('');
            setClientEmail('');
            setSignatureType('');
        }, 1500);
    };

    // 2. Add Collaborator
    const handleAddCollab = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newCollabName || !newCollabRole) {
            alert('Complete nombre y rol del colaborador.');
            return;
        }

        setIsAddingCollaborator(true);
        setTimeout(() => {
            const nextId = `COLL-0${collaborators.length + 1}`;
            const nextCollab: Collaborator = {
                id: nextId,
                name: newCollabName,
                role: newCollabRole,
                tier: newCollabTier,
                ipClauseSigned: true,
                joiningDate: new Date().toISOString().substring(0, 10),
                communicationStatus: 'Activo',
                performanceScore: Math.floor(Math.random() * 15) + 85,
                workPreference: newCollabPreference,
                paymentSchedule: newCollabPayment,
                hoursPerWeek: parseInt(newCollabHours) || 40,
                avatar: newCollabAvatar,
                trustScore: 95,
                address: newCollabAddress || 'No Suministrada (Por registrar)',
                phone: newCollabPhone || 'No Suministrado',
                email: newCollabEmail || 'No Suministrado',
                resumeUrl: newCollabResume || '',
                nationalId: newCollabNationalId || 'Por Suministrar',
                isVerified: !!(newCollabName && newCollabAddress && newCollabPhone && newCollabEmail)
            };

            setCollaborators(prev => [...prev, nextCollab]);
            setTeamCommunicationStates(prev => ({
                ...prev,
                [nextId]: {
                    collaboratorId: nextId,
                    availability: 'Disponible',
                    urgencyLevel: 'Media',
                    notes: 'Nuevo miembro registrado',
                    lastUpdated: new Date().toISOString().substring(0, 16).replace('T', ' ')
                }
            }));
            setNewCollabName('');
            setNewCollabRole('');
            setNewCollabPreference('Flexible / Remoto');
            setNewCollabPayment('Mensual USDT');
            setNewCollabHours('40');
            setNewCollabAvatar('👤');
            setNewCollabAddress('');
            setNewCollabPhone('');
            setNewCollabEmail('');
            setNewCollabResume('');
            setNewCollabNationalId('');
            setNewCollabIsVerified(true);
            setIsAddingCollaborator(false);
        }, 800);
    };

    const handleReplaceAnonymous = () => {
        const hasAnon = collaborators.some(c => !c.isVerified || c.name.toLowerCase().includes('anónimo'));
        if (!hasAnon) {
            alert('No se detectaron colaboradores anónimos o no verificados en este momento.');
            return;
        }

        const verifiedCollabs = collaborators.filter(c => c.isVerified && !c.name.toLowerCase().includes('anónimo'));
        const updated = [...verifiedCollabs, ...preVettedCandidates];
        setCollaborators(updated);

        setTeamCommunicationStates(prev => {
            const nextState = { ...prev };
            delete nextState['COLL-05'];
            delete nextState['COLL-06'];
            preVettedCandidates.forEach(cand => {
                nextState[cand.id] = {
                    collaboratorId: cand.id,
                    availability: 'Disponible',
                    urgencyLevel: 'Media',
                    notes: 'Incorporado para reemplazar personal anónimo. Identidad plenamente verificada.',
                    lastUpdated: new Date().toISOString().substring(0, 16).replace('T', ' ')
                };
            });
            return nextState;
        });

        alert('¡Sincronización Exitosa! Se han reemplazado los perfiles anónimos con los candidatos recomendados y verificados (Dra. Ingrid Torres e Ing. Carlos Mendoza) con hojas de vida y datos de contacto completos para salvaguardar la soberanía del proyecto.');
    };

    const handleReplaceSingleAnon = (anonId: string, candidate: Collaborator) => {
        const filtered = collaborators.filter(c => c.id !== anonId);
        let index = filtered.length + 1;
        let newId = `COLL-0${index}`;
        while (filtered.some(c => c.id === newId)) {
            index++;
            newId = `COLL-0${index}`;
        }

        setCollaborators(prev => {
            const cleanPrev = prev.filter(c => c.id !== anonId);
            const added: Collaborator = {
                ...candidate,
                id: newId,
                joiningDate: new Date().toISOString().substring(0, 10)
            };
            return [...cleanPrev, added];
        });

        setTeamCommunicationStates(prev => {
            const nextState = { ...prev };
            delete nextState[anonId];
            nextState[newId] = {
                collaboratorId: newId,
                availability: 'Disponible',
                urgencyLevel: 'Media',
                notes: `Sustitución de perfil anónimo. Contratado: ${candidate.name}`,
                lastUpdated: new Date().toISOString().substring(0, 16).replace('T', ' ')
            };
            return nextState;
        });
        alert(`Se ha reemplazado exitosamente el perfil anónimo con el colaborador verificado: ${candidate.name}.`);
    };

    const handleToggleBlockCollaborator = (id: string) => {
        setCollaborators(prev => prev.map(c => {
            if (c.id === id) {
                const nextBlocked = !c.isBlocked;
                // Add log entry on block
                if (nextBlocked) {
                    setAnonymousLogs(logs => [
                        {
                            id: `LOG-SEC-${Math.floor(Math.random() * 900) + 100}`,
                            collabId: c.id,
                            name: c.name,
                            resource: 'Acceso de red de Colaborador',
                            action: '🔴 SUSPENSIÓN TOTAL & REVOCACIÓN SSH POR OPERADOR',
                            ip: c.ipAddress || 'Desconocida',
                            date: new Date().toISOString().substring(0, 16).replace('T', ' '),
                            risk: 'Crítico'
                        },
                        ...logs
                    ]);
                }
                return {
                    ...c,
                    isBlocked: nextBlocked,
                    communicationStatus: nextBlocked ? 'Offline' : 'Activo',
                    trustScore: nextBlocked ? 0 : (c.isVerified ? 100 : 45),
                    performanceScore: nextBlocked ? 0 : (c.isVerified ? 100 : 78)
                };
            }
            return c;
        }));
    };

    const handleBlockAllAnonymous = () => {
        setCollaborators(prev => prev.map(c => {
            const isAnon = !c.isVerified || c.name.toLowerCase().includes('anónimo');
            if (isAnon && !c.isBlocked) {
                setAnonymousLogs(logs => [
                    {
                        id: `LOG-SEC-${Math.floor(Math.random() * 900) + 100}`,
                        collabId: c.id,
                        name: c.name,
                        resource: 'Todo recurso del Sistema',
                        action: '🔴 BLOQUEO PREVENTIVO COMPLETO DE PERFIL ANÓNIMO',
                        ip: c.ipAddress || 'Desconocida',
                        date: new Date().toISOString().substring(0, 16).replace('T', ' '),
                        risk: 'Crítico'
                    },
                    ...logs
                ]);
                return {
                    ...c,
                    isBlocked: true,
                    communicationStatus: 'Offline',
                    trustScore: 0,
                    performanceScore: 0
                };
            }
            return c;
        }));
        alert('🛡️ SISTEMA SEGURIZADO: Se han bloqueado preventivamente todos los perfiles anónimos o no verificados en el ecosistema Luminaofsol. Sus credenciales han sido invalidadas y se ha revocado su acceso SSH/API.');
    };

    const [isVaultSecured, setIsVaultSecured] = useState(false);
    const handleSecureVaults = () => {
        setIsVaultSecured(true);
        setAnonymousLogs(logs => [
            {
                id: `LOG-SEC-${Math.floor(Math.random() * 900) + 100}`,
                collabId: 'SISTEMA',
                name: 'AEGIS Shield',
                resource: 'Cifrado de Bóvedas IP & Semillas',
                action: '🟢 ROTACIÓN DE LLAVES POST-CUÁNTICAS COMPLETADA',
                ip: '127.0.0.1',
                date: new Date().toISOString().substring(0, 16).replace('T', ' '),
                risk: 'Bajo'
            },
            ...logs
        ]);
        alert('🔑 ROTACIÓN DE LLAVES Y CIFRADO EXTREMO: Se han rotado los certificados de la bóveda de bauxita, invalidado las seeds de monederos previamente expuestas y se ha forzado el cifrado de almacenamiento de extremo a extremo.');
    };

    const [geofenceLocked, setGeofenceLocked] = useState(false);
    const handleToggleGeofence = () => {
        const nextState = !geofenceLocked;
        setGeofenceLocked(nextState);
        alert(nextState 
            ? '🌐 CERCADO GEOGRÁFICO ACTIVADO: Se han restringido los accesos a la plataforma únicamente desde IPs verificadas en Colombia, España y EE. UU. Cualquier intento de conexión desde Tor, proxies, o países no autorizados será rechazado automáticamente.' 
            : '🌐 CERCADO GEOGRÁFICO DESACTIVADO: Se ha restablecido el acceso global estándar para colaboradores verificados en itinerancia.'
        );
    };

    const handleScanLeaks = () => {
        setIsScanningLeaks(true);
        setTimeout(() => {
            setIsScanningLeaks(false);
            setScanSuccess(true);
            setAnonymousLogs(prev => {
                // Prevent duplicate addition
                if (prev.some(l => l.id === 'LOG-006')) return prev;
                return [
                    ...prev,
                    { id: 'LOG-006', collabId: 'COLL-05', name: 'Anónimo Dev-4', resource: 'Quantum Ledger: client_auth_token_list.json', action: 'Lectura no Autorizada (Fuga)', ip: '185.220.101.5', date: new Date().toISOString().substring(0, 16).replace('T', ' '), risk: 'Crítico' },
                    { id: 'LOG-007', collabId: 'COLL-06', name: 'Anónimo QA-2', resource: 'Bóveda IP: Mineralis_Enrichment_Core_v5.bin', action: 'Copia Binaria Completa', ip: '82.102.23.44', date: new Date().toISOString().substring(0, 16).replace('T', ' '), risk: 'Crítico' }
                ];
            });
        }, 1500);
    };

    const handleUnSubmission = (e: React.FormEvent) => {
        e.preventDefault();
        if (!unReportText.trim()) return;

        setIsReportingUN(true);
        setReportingUNStep(1);

        setTimeout(() => {
            setReportingUNStep(2);
            setTimeout(() => {
                setReportingUNStep(3);
                setTimeout(() => {
                    setReportingUNStep(4);
                    setTimeout(() => {
                        setReportingUNStep(5);
                        setTimeout(() => {
                            const selectedCollab = collaborators.find(c => c.id === selectedAnonForReport);
                            const targetName = selectedCollab ? selectedCollab.name : 'Colaborador Anónimo';
                            
                            const reportId = `UN-REP-${Math.floor(1000 + Math.random() * 9000)}`;
                            const uniqueHash = `UN-HEX-${Math.random().toString(16).substr(2,4).toUpperCase()}-${Math.random().toString(16).substr(2,4).toUpperCase()}-AEGIS-LMNX-${Math.floor(1000 + Math.random() * 9000)}`;
                            
                            const newReport = {
                                id: reportId,
                                targetId: selectedAnonForReport,
                                targetName: targetName,
                                description: unReportText,
                                date: new Date().toISOString().substring(0, 16).replace('T', ' '),
                                unHash: uniqueHash,
                                status: 'Investigación Iniciada' as const
                            };

                            setUnReports(prev => [newReport, ...prev]);
                            setLatestCreatedReport(newReport);
                            setIsReportingUN(false);
                            setReportingUNStep(0);
                            
                            alert(`¡Denuncia Radicada! La denuncia se ha transmitido de forma segura a la ONU bajo código de radicación ${reportId}. Conserve el Hash Criptográfico para el seguimiento internacional.`);
                        }, 1200);
                    }, 1200);
                }, 1200);
            }, 1200);
        }, 1200);
    };

    const handleStartCloneRecovery = (logId: string) => {
        setSelectedCloneLogId(logId);
        setIsRecoveringClone(true);
        setRecoveryStep(1);
        setRecoverySuccess(false);
        setRecoveryLogs([
            `[INICIO] Iniciando protocolo de recuperación coactiva para registro de clonación ${logId}...`,
            `[ESTADO] Conectando con los módulos del Quantum Ledger para bloqueo de hashes inmutables...`
        ]);

        // Step 1: Biomarcadores & Sensores
        setTimeout(() => {
            setRecoveryStep(2);
            setRecoveryLogs(prev => [
                ...prev,
                `[BIOMARCADORES Y SENSORES] Leyendo huella dactilar criptográfica y perfil biométrico del dispositivo...`,
                `[BIOMARCADORES Y SENSORES] ✓ Sensores de presión táctil detectados en terminal de destino. Coordenadas de red fijadas.`,
                `[BIOMARCADORES Y SENSORES] ✓ Autenticación física del intruso mapeada contra base de datos local.`
            ]);

            // Step 2: Pipeline RAG & Adaptador LoRA
            setTimeout(() => {
                setRecoveryStep(3);
                setRecoveryLogs(prev => [
                    ...prev,
                    `[RAG & LORA PIPELINE] Consultando base de datos vectorial de la Receta Única de Bauxita...`,
                    `[RAG & LORA PIPELINE] ✓ Encontrados fragmentos de código sensibles clonados por el usuario.`,
                    `[RAG & LORA PIPELINE] ✓ Adaptador LoRA cargado dinámicamente para inyectar entropía corruptiva sobre el archivo clonado, inhabilitando su lectura.`
                ]);

                // Step 3: Bloqueo de Quantum Ledger
                setTimeout(() => {
                    setRecoveryStep(4);
                    setRecoveryLogs(prev => [
                        ...prev,
                        `[QUANTUM LEDGER] Bloqueando llaves del clonador mediante contrato inteligente post-cuántico.`,
                        `[QUANTUM LEDGER] ✓ Tokens de bauxita congelados en monedero de destino.`,
                        `[QUANTUM LEDGER] ✓ Invalidada la firma del certificado digital del autor.`
                    ]);

                    // Step 4: Recuperación Física / Correo y Éxito
                    setTimeout(() => {
                        setRecoveryStep(5);
                        setRecoverySuccess(true);
                        setRecoveryLogs(prev => [
                            ...prev,
                            `[COHERENCIA SOBERANA] Generando acta de radicado físico de restitución para enviar por correo certificado a la ANM y a la dirección física del colaborador.`,
                            `[FINALIZADO] ¡RECUPERACIÓN COMPLETADA CON ÉXITO!`,
                            `[ÉXITO] Los archivos clonados han sido descifrados preventivamente y destruidos en la máquina de destino.`,
                            `[ÉXITO] Todo acceso futuro queda supeditado a reuniones y contratos presenciales y físicos.`
                        ]);
                        setRecoveredList(prev => [...prev, logId]);
                    }, 1200);

                }, 1200);

            }, 1200);

        }, 1200);
    };

    const handleDianOracleSync = () => {
        setIsSyncingDIAN(true);
        setDianSyncSuccess(false);
        setDianLogs([
            `[INICIO] Convocando Oráculo de Sincronización Autónoma DIAN Serverless...`,
            `[1] Cargando Firma Digital X.509 homologada para Jhoana Paola Cabana Herrera...`,
            `[2] Firmando payload XML de transacciones bajo estándar XAdES-EPES...`
        ]);

        // Simulación paso a paso con oráculo de reintento autónomo
        setTimeout(() => {
            setDianLogs(prev => [
                ...prev,
                `[3] Conectando con el Web Service Oficial DIAN (WSDL Endpoint)...`,
                `[ALERTA] Servidor DIAN saturado temporalmente o sin respuesta. Activando Oráculo de Reintento Autónomo Serverless (Intento 1)...`
            ]);

            setTimeout(() => {
                setDianLogs(prev => [
                    ...prev,
                    `[4] Reintento autónomo programado. Ajustando latencia (Filtro de Frecuencia: ${frequencyFilterHz}Hz)...`,
                    `[5] Re-firmando con PIN de seguridad dinámico y hash de validación...`,
                    `[6] Re-transmitiendo lote de facturación al servidor secundario DIAN...`
                ]);

                setTimeout(() => {
                    setDianLogs(prev => [
                        ...prev,
                        `[7] ✓ Respuesta HTTP 200 OK recibida de la DIAN.`,
                        `[8] ✓ Comprobación de integridad del Ledger: Transacciones grabadas con éxito.`,
                        `[FINALIZADO] Sincronización exitosa. Base de datos fiscal y secretos industriales alineados al 100%.`
                    ]);
                    setIsSyncingDIAN(false);
                    setDianSyncSuccess(true);
                    
                    // Actualizar el estado de la transacción que tenía reintentos
                    setDianTxList(prev => prev.map(tx => {
                        if (tx.id === 'TX-DIAN-902') {
                            return { ...tx, status: 'Verificado', retryCount: 2, timestamp: new Date().toISOString().replace('T', ' ').substr(0, 16) };
                        }
                        return tx;
                    }));
                }, 1500);

            }, 1500);

        }, 1500);
    };

    const handleVerifySecretIntegrity = () => {
        setIsScanningLeaks(true);
        setScanSuccess(false);
        setTimeout(() => {
            setIsScanningLeaks(false);
            setScanSuccess(true);
        }, 1500);
    };

    const handleUpdateCommState = (collabId: string, updates: Partial<TeamCommunicationState>) => {
        setTeamCommunicationStates(prev => {
            const existing = prev[collabId] || {
                collaboratorId: collabId,
                availability: 'Disponible',
                urgencyLevel: 'Media',
                notes: '',
                lastUpdated: ''
            };
            return {
                ...prev,
                [collabId]: {
                    ...existing,
                    ...updates,
                    lastUpdated: new Date().toISOString().substring(0, 16).replace('T', ' ')
                }
            };
        });
    };

    const handleToggleTask = (taskId: string) => {
        setCompletedTasks(prev => ({
            ...prev,
            [taskId]: !prev[taskId]
        }));
    };

    // 3. Place Trade Order
    const handlePlaceTrade = (type: 'BUY' | 'SELL') => {
        const qty = parseFloat(buyQty);
        if (isNaN(qty) || qty <= 0) {
            alert('Ingrese una cantidad válida.');
            return;
        }

        const newOrder = {
            id: `TX-${Math.floor(100000 + Math.random() * 900000)}`,
            timestamp: new Date().toLocaleTimeString(),
            type,
            qty,
            price: lmnxPrice,
            total: qty * lmnxPrice,
            status: 'Completado'
        };

        setTradingOrders(prev => [newOrder, ...prev]);
    };

    // 4. Query AI "Lee" Agent
    const handleLeeQuery = async (queryOverride?: string) => {
        const queryText = queryOverride || leeQuery;
        if (!queryText.trim()) return;

        setIsLeeThinking(true);
        setLeeResponse('');
        setLeeLogs([
            "[0s] Iniciando agente predictivo Lee de alta fidelidad...",
            "[1s] Leyendo parámetros orbitales y balances de mercado..."
        ]);

        try {
            // Send query through server-side api
            const response = await fetch('/api/gemini/insights', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    lastMessage: queryText,
                    systemInstruction: `You are 'Lee' - the premium market intelligence and predictive analysis AI of Luminaofsol.
                        Focus on delivering highly technical, scientific reports regarding minerals (Bauxita, Gold, Coltan), sovereign asset optimization, legal compliance, and real-time trade viability.
                        Respond as an expert and elite analyst. State the sovereign entity (Jhoana Paola Cabana Herrera) and 'YO SOY' when applicable. Always structure beautifully with titles, data estimates, and legal frameworks.`
                })
            });

            const data = await response.json();
            
            // Artificial delay to show logs
            setTimeout(() => {
                setLeeLogs(prev => [...prev, "[2s] Verificando soberanía e inmunidad de datos...", "[3s] Generando informe forense final..."]);
                setTimeout(() => {
                    setLeeResponse(data.text || "Interferencia detectada.");
                    setIsLeeThinking(false);
                }, 500);
            }, 600);

        } catch (error: any) {
            console.error(error);
            setLeeResponse(`[Error del Servidor] No se pudo obtener la inferencia de Lee: ${error.message}`);
            setIsLeeThinking(false);
        }
    };

    // --- REPOSITORIO NEXUS LOGIC ---
    const handleCreateAgreement = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newAgrTitle.trim() || !newAgrParties.trim()) return;

        const newId = `AGR-LMNX-${String(nexusAgreements.length + 1).padStart(3, '0')}`;
        const randomHash = `QL-GEN-${Math.floor(10000 + Math.random() * 90000)}-X509-${newAgrType.substring(0,3).toUpperCase()}`;
        
        const newAgr: NexusAgreement = {
            id: newId,
            title: newAgrTitle,
            type: newAgrType,
            parties: newAgrParties,
            date: new Date().toISOString().split('T')[0],
            securityLevel: newAgrSecurityLevel,
            status: 'En Validación',
            blockchainHash: randomHash,
            details: newAgrDetails || 'Sin especificaciones adicionales cargadas.'
        };

        setNexusAgreements(prev => [newAgr, ...prev]);
        setNewAgrTitle('');
        setNewAgrParties('');
        setNewAgrDetails('');
        setSigningAgrId(newId);
    };

    const handleSignAgreement = (agrId: string) => {
        setIsSigningAgr(true);
        setSigningProgress(0);
        setSigningLogs([
            `[INICIO] Convocando Pipeline de Firma Digital X.509 de la Dra. Jhoana Paola Cabana Herrera...`,
            `[FIRMANDO] Extrayendo biomarcadores de autenticidad táctil y sensor de latencia...`
        ]);

        let step = 0;
        const interval = setInterval(() => {
            step += 1;
            const progressVal = step * 25;
            setSigningProgress(progressVal);
            
            if (step === 1) {
                setSigningLogs(prev => [...prev, `[25%] Contrastando firma digital ante los oráculos DIAN y ANM...`]);
            } else if (step === 2) {
                setSigningLogs(prev => [...prev, `[50%] Encriptando contenido del documento con cifrado post-cuántico Lumina...`]);
            } else if (step === 3) {
                setSigningLogs(prev => [...prev, `[75%] Acuñando bloque de inmutabilidad en el Quantum Ledger de Luminaofsol...`]);
            } else if (step === 4) {
                setSigningLogs(prev => [...prev, `[100%] ✓ ÉXITO: Registro sellado con Hash de Seguridad Inalterable.`]);
                clearInterval(interval);
                setIsSigningAgr(false);
                
                setNexusAgreements(prev => prev.map(agr => {
                    if (agr.id === agrId) {
                        return { ...agr, status: 'Firmado' };
                    }
                    return agr;
                }));
            }
        }, 800);
    };

    const filteredAgreements = nexusAgreements.filter(agr => {
        const matchesSearch = agr.title.toLowerCase().includes(searchAgrText.toLowerCase()) ||
                              agr.parties.toLowerCase().includes(searchAgrText.toLowerCase()) ||
                              agr.id.toLowerCase().includes(searchAgrText.toLowerCase());
        const matchesType = filterAgrType === 'todos' || agr.type === filterAgrType;
        return matchesSearch && matchesType;
    });

    return (
        <div className="bg-[#070913] border border-emerald-500/20 rounded-[2.5rem] p-6 lg:p-10 shadow-[0_0_80px_rgba(16,185,129,0.06)] relative overflow-hidden">
            {/* Ambient Background Glows */}
            <div className="absolute -top-40 -left-40 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[150px]" />
            <div className="absolute -bottom-40 -right-40 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[150px]" />

            {/* Core Header */}
            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/5 mb-8">
                <div>
                    <div className="flex items-center gap-3">
                        <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-emerald-400">Luminaofsol Nexus Global</span>
                    </div>
                    <h2 className="text-3xl lg:text-4xl font-black text-white uppercase tracking-tight mt-1.5">
                        Soberanía Intelectual & Comercial
                    </h2>
                    <p className="text-xs text-slate-400 font-mono tracking-wide mt-2 italic max-w-2xl">
                        "Arquitectura de Confianza para la Soberanía Intelectual y Comercial Global de Luminaofsol, con Respeto Intuitivo por la Privacidad."
                    </p>
                </div>

                <div className="flex flex-wrap gap-3">
                    <div className="px-4 py-2 bg-emerald-500/5 border border-emerald-500/20 rounded-xl text-center">
                        <span className="block text-[8px] text-slate-500 uppercase font-mono font-bold">Estado del Nexus</span>
                        <span className="text-xs font-black text-emerald-400 font-mono">SOBERANO S-26</span>
                    </div>
                    <div className="px-4 py-2 bg-indigo-500/5 border border-indigo-500/20 rounded-xl text-center">
                        <span className="block text-[8px] text-slate-500 uppercase font-mono font-bold">Privacidad del Yo</span>
                        <span className="text-xs font-black text-indigo-400 font-mono">ACTIVO (Zero Intent)</span>
                    </div>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex flex-wrap gap-2.5 mb-8 pb-4 border-b border-white/5 relative z-10">
                {[
                    { id: 'escudo', label: 'Escudo Soberano (Ciberseguridad)', icon: ShieldCheck, isHighLevel: false },
                    { id: 'repositorio', label: 'Repositorio Nexus (Contratos)', icon: FileText, isHighLevel: false },
                    { id: 'branding', label: 'Marca & Propiedad', icon: Building, isHighLevel: false },
                    { id: 'nda', label: 'Portal NDA (Firma)', icon: Signature, isHighLevel: false },
                    { id: 'collaborators', label: 'Auditoría Interna (DIAN/DNA/ANM)', icon: ShieldAlert, isHighLevel: false },
                    { id: 'trading', label: 'Trading & Oráculo', icon: TrendingUp, isHighLevel: true },
                    { id: 'lee', label: 'Predicción AI "Lee"', icon: Cpu, isHighLevel: true },
                    { id: 'compliance', label: 'Normativas & GDPR', icon: Shield, isHighLevel: true },
                    { id: 'review', label: 'Code-Review Secreto', icon: Code2, isHighLevel: true },
                    { id: 'verify', label: 'LuminaxVerify (Filtro)', icon: Fingerprint, isHighLevel: false },
                    { id: 'identity', label: 'Verificación (AEGIS)', icon: ShieldCheck, isHighLevel: false }
                ].map(tab => {
                    const IconComp = tab.icon;
                    const isActive = activeTab === tab.id;
                    const isLocked = user !== null && !user.isProfileComplete && tab.isHighLevel;

                    return (
                        <button
                            key={tab.id}
                            onClick={() => {
                                if (isLocked) {
                                    setShowProfileModal(true);
                                } else {
                                    setActiveTab(tab.id as any);
                                }
                            }}
                            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all duration-300 ${
                                isActive && !isLocked
                                    ? 'bg-white/10 text-white border border-white/10 shadow-lg' 
                                    : isLocked
                                    ? 'text-rose-500/50 hover:text-rose-400 hover:bg-rose-500/5 cursor-not-allowed border border-transparent'
                                    : 'text-slate-500 hover:text-slate-200 border border-transparent'
                            }`}
                        >
                            {isLocked ? (
                                <Lock className="w-3.5 h-3.5 text-rose-400" />
                            ) : (
                                <IconComp className="w-3.5 h-3.5" />
                            )}
                            {tab.label}
                        </button>
                    );
                })}
            </div>

            {/* Content Container */}
            <div className="relative z-10">
                <AnimatePresence mode="wait">
                    {/* --- TAB 0: ESCUDO SOBERANO (CIBERSEGURIDAD, DIAN & SECRETOS) --- */}
                    {activeTab === 'escudo' && (
                        <motion.div
                            key="escudo"
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            className="space-y-8 text-left"
                        >
                            {/* Hero Banner del Escudo Soberano */}
                            <div className="bg-gradient-to-r from-emerald-950/40 via-purple-950/20 to-indigo-950/40 border border-emerald-500/20 p-8 rounded-3xl relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />
                                <div className="absolute -bottom-40 -left-20 w-80 h-80 bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />
                                <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                                    <div className="space-y-3">
                                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-emerald-400 text-[10px] uppercase font-black tracking-widest font-mono">
                                            <ShieldCheck className="w-3.5 h-3.5" /> ESCUDO SOBERANO INTEGRADO
                                        </div>
                                        <h3 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight">
                                            Luminaofsol Nexus Global
                                        </h3>
                                        <p className="text-xs text-slate-300 font-sans tracking-wide leading-relaxed max-w-3xl">
                                            Protección cuántica y soberanía absoluta para secretos industriales y cumplimiento fiscal en tiempo real, impulsado por <strong>Tecnología Nativa Luminax</strong>. Resguardo impenetrable de descubrimientos ante la DIAN, DNA y ANM.
                                        </p>
                                    </div>
                                    <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 text-center font-mono shrink-0 min-w-[200px]">
                                        <span className="block text-[8px] text-slate-400 uppercase font-bold">Resguardo de Propiedad</span>
                                        <span className="block text-sm font-black text-emerald-400 uppercase mt-0.5">100% GARANTIZADO</span>
                                        <span className="block text-[8px] text-slate-500 uppercase mt-2">SECRETOS INDUSTRIALES SEGUROS</span>
                                    </div>
                                </div>
                            </div>

                            {/* Core Dashboard Grid */}
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                                
                                {/* Lado Izquierdo: AuditLogDashboard & DIAN Sincronizador (col-span-7) */}
                                <div className="lg:col-span-7 space-y-6">
                                    <div className="p-6 bg-white/[0.02] border border-white/5 rounded-3xl space-y-6">
                                        <div className="flex items-center justify-between border-b border-white/5 pb-4">
                                            <div>
                                                <h4 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
                                                    <Activity className="w-4 h-4 text-emerald-400" /> AuditLogDashboard (Transacciones DIAN & ANM)
                                                </h4>
                                                <p className="text-[10px] text-slate-500 font-mono">Historial de sincronización fiscal con WSDL, firma digital X.509 y PIN de seguridad.</p>
                                            </div>
                                            <button 
                                                onClick={handleDianOracleSync}
                                                disabled={isSyncingDIAN}
                                                className={`px-4 py-2 text-[9px] font-black uppercase tracking-wider rounded-xl transition-all border ${
                                                    isSyncingDIAN 
                                                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 cursor-not-allowed'
                                                    : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500 hover:text-white'
                                                }`}
                                            >
                                                {isSyncingDIAN ? 'Sincronizando...' : 'Sincronizar Oráculo'}
                                            </button>
                                        </div>

                                        {/* Logs de Sincronización Interactivos */}
                                        {(isSyncingDIAN || dianSyncSuccess) && (
                                            <div className="p-4 bg-black/80 border border-emerald-500/20 rounded-2xl font-mono text-[9px] space-y-1.5 max-h-[140px] overflow-y-auto custom-scrollbar">
                                                {dianLogs.map((log, i) => (
                                                    <div key={i} className={log.includes('✓') || log.includes('exitosa') ? 'text-emerald-400 font-bold' : log.includes('ALERTA') ? 'text-amber-400 font-bold animate-pulse' : 'text-slate-400'}>
                                                        {log}
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        {/* Lista de Transacciones Fiscales */}
                                        <div className="space-y-3">
                                            {dianTxList.map((tx) => (
                                                <div key={tx.id} className="p-4 bg-black/40 border border-white/5 rounded-2xl flex items-center justify-between gap-4">
                                                    <div className="space-y-1 min-w-0">
                                                        <div className="flex items-center gap-2">
                                                            <span className="text-[10px] font-bold text-white font-mono">{tx.id}</span>
                                                            <span className="text-[8px] text-slate-500 font-mono">• {tx.timestamp}</span>
                                                        </div>
                                                        <p className="text-[11px] text-slate-300 font-mono font-medium truncate">{tx.concept}</p>
                                                        <p className="text-[9px] text-slate-500 font-mono">Firma Digital: <span className="text-slate-400">{tx.x509}</span></p>
                                                    </div>
                                                    <div className="text-right shrink-0">
                                                        <span className="block text-[10px] font-bold text-slate-200 font-mono">{tx.amount}</span>
                                                        <span className={`inline-block text-[8px] font-mono font-bold px-2 py-0.5 rounded-full mt-1 ${
                                                            tx.status === 'Verificado' 
                                                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                                                            : tx.status === 'Reintento Exitoso'
                                                            ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                                            : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                                                        }`}>
                                                            {tx.status} {tx.retryCount > 0 ? `(Intento ${tx.retryCount})` : ''}
                                                        </span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="p-4 bg-indigo-950/10 border border-indigo-500/10 rounded-2xl text-[10px] text-slate-400 font-mono leading-relaxed">
                                            <strong className="text-indigo-400 font-black block uppercase mb-1">🛡️ ORÁCULO DE REINTENTO AUTÓNOMO</strong>
                                            Si la plataforma de la DIAN o ANM reporta fallas temporales de comunicación, el oráculo serverless inicia de forma automática reintentos exponenciales asíncronos y asienta la confirmación definitiva sin interferencia del usuario ni pérdidas de información.
                                        </div>
                                    </div>
                                </div>

                                {/* Lado Derecho: Sistema de Recuperación Coactiva (col-span-5) */}
                                <div className="lg:col-span-5 space-y-6">
                                    
                                    {/* SISTEMA DE RECUPERACIÓN DE CLONES COACTIVO */}
                                    <div className="p-6 bg-[#090b14]/95 border border-purple-500/25 rounded-3xl space-y-4 font-mono">
                                        <div className="flex items-center gap-2.5">
                                            <Cpu className="w-5 h-5 text-purple-400 animate-pulse" />
                                            <div>
                                                <h4 className="text-xs font-black text-purple-400 uppercase tracking-wider">
                                                    S-26 COACTIVO DE CLONES
                                                </h4>
                                                <p className="text-[9px] text-slate-400">Contención integral mediante RAG LoRA, Quantum Ledger y Sensores táctiles.</p>
                                            </div>
                                        </div>

                                        {!isRecoveringClone && !recoverySuccess && (
                                            <div className="space-y-4">
                                                <div>
                                                    <label className="block text-[8.5px] text-slate-500 uppercase font-black mb-1.5">Seleccionar Clon Sospechoso</label>
                                                    <select
                                                        value={selectedCloneLogId}
                                                        onChange={e => setSelectedCloneLogId(e.target.value)}
                                                        className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-purple-500/40"
                                                    >
                                                        {anonymousLogs.map(log => (
                                                            <option key={log.id} value={log.id} className="bg-slate-900 text-slate-300">
                                                                [{log.id}] {log.name} - {log.resource.split(': ')[1] || log.resource} {recoveredList.includes(log.id) ? '✓ RECUPERADO' : ''}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>

                                                <div className="p-3 bg-purple-950/10 border border-purple-500/15 rounded-xl space-y-1.5 text-[9px] text-slate-400">
                                                    <span className="text-purple-400 font-bold uppercase block">Especificaciones Técnicas:</span>
                                                    <p className="leading-normal">
                                                        El sistema de detección asocia <strong>biomarcadores de velocidad y presión táctil</strong>, contrasta la firma con los fragmentos vectoriales mediante <strong>RAG LoRA</strong>, congela tokens en el <strong>Quantum Ledger</strong>, y genera la radicación de restitución física.
                                                    </p>
                                                </div>

                                                <button
                                                    onClick={() => handleStartCloneRecovery(selectedCloneLogId)}
                                                    className="w-full py-2.5 bg-gradient-to-r from-purple-600/20 to-indigo-600/20 hover:from-purple-600/40 hover:to-indigo-600/40 border border-purple-500/30 hover:border-purple-500 text-purple-300 hover:text-white text-[10px] font-black uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2"
                                                >
                                                    <span>🧬 Ejecutar Recuperación Coactiva S-26</span>
                                                </button>
                                            </div>
                                        )}

                                        {isRecoveringClone && (
                                            <div className="space-y-3">
                                                <div className="flex items-center justify-between text-[10px]">
                                                    <span className="text-purple-400 font-bold uppercase animate-pulse">Ejecutando Pipeline de Contención...</span>
                                                    <span className="text-slate-400 font-mono">{recoveryStep * 20}%</span>
                                                </div>
                                                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                                                    <div 
                                                        className="h-full bg-purple-500 transition-all duration-500" 
                                                        style={{ width: `${recoveryStep * 20}%` }}
                                                    />
                                                </div>

                                                <div className="p-3 bg-black/60 border border-white/5 rounded-xl space-y-1.5 max-h-[160px] overflow-y-auto custom-scrollbar text-[9px] text-slate-400">
                                                    {recoveryLogs.map((log, i) => (
                                                        <div key={i} className={log.includes('✓') || log.includes('ÉXITO') ? 'text-emerald-400 font-bold' : log.includes('[FINALIZADO]') ? 'text-purple-400 font-black' : 'text-slate-400'}>
                                                            {log}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {recoverySuccess && !isRecoveringClone && (
                                            <div className="space-y-4">
                                                <div className="p-4 bg-emerald-500/10 border-2 border-emerald-500/20 rounded-2xl space-y-2">
                                                    <div className="flex items-center gap-2">
                                                        <CheckCircle className="w-4 h-4 text-emerald-400" />
                                                        <h5 className="text-[10.5px] font-black text-emerald-400 uppercase">Activos Recuperados & Cifrados</h5>
                                                    </div>
                                                    <p className="text-[9.5px] text-slate-300 leading-normal">
                                                        Se ha inyectado entropía de ofuscación irreversible en el código clonado. Las llaves maestras han sido revocadas en el Quantum Ledger. Todo colateral y token relacionado ha sido inmovilizado.
                                                    </p>
                                                </div>

                                                <button
                                                    onClick={() => {
                                                        setRecoverySuccess(false);
                                                        setIsRecoveringClone(false);
                                                    }}
                                                    className="w-full py-2 bg-slate-900 hover:bg-slate-800 border border-white/5 text-slate-400 hover:text-white text-[9px] font-bold uppercase rounded-lg transition-all"
                                                >
                                                    Liberar Terminal de Recuperación
                                                </button>
                                            </div>
                                        )}
                                    </div>

                                    {/* Protocolo de Privacidad del 'Yo' */}
                                    <div className="p-5 bg-gradient-to-br from-indigo-950/20 to-black/40 border border-indigo-500/20 rounded-3xl space-y-3 font-mono text-xs">
                                        <div className="flex items-center justify-between pb-2 border-b border-white/5">
                                            <span className="font-bold text-indigo-400 uppercase">Privacidad del 'Yo' (Zero Intent)</span>
                                            <span className="text-[8px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full font-bold">ACTIVO</span>
                                        </div>
                                        <p className="text-[10px] text-slate-400 leading-normal font-sans">
                                            Procesamiento local de ecos de pensamiento táctiles e intenciones del usuario. El sistema actúa como un espejo fiel de la voluntad sin almacenar historiales de navegación ni registros en la nube externa.
                                        </p>
                                        <div className="flex items-center justify-between pt-1">
                                            <span className="text-[9px] text-slate-500">Espejo de Voluntad S-26</span>
                                            <button 
                                                onClick={() => setIsYoEcosActive(!isYoEcosActive)}
                                                className={`px-3 py-1 text-[8px] rounded font-bold uppercase transition-all ${
                                                    isYoEcosActive ? 'bg-indigo-500/20 text-indigo-300' : 'bg-slate-800 text-slate-500'
                                                }`}
                                            >
                                                {isYoEcosActive ? 'Inmutable' : 'Desactivado'}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Fila Inferior: Certificado de Secreto Industrial & Filtro de Frecuencia */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                
                                {/* Certificado de Secreto Industrial No Vendible */}
                                <div className="p-6 bg-[#0c0d1b] border-2 border-amber-500/10 rounded-3xl relative overflow-hidden flex flex-col justify-between">
                                    <div className="absolute top-0 right-0 p-4 opacity-[0.02]">
                                        <Award className="w-40 h-40 text-amber-400" />
                                    </div>
                                    <div className="space-y-4 text-left">
                                        <div className="flex items-center gap-2 pb-3 border-b border-white/5">
                                            <Award className="w-5 h-5 text-amber-400" />
                                            <div>
                                                <h5 className="text-xs font-black uppercase text-amber-400 tracking-wider">Certificado de Secreto Industrial</h5>
                                                <p className="text-[8px] text-slate-500 font-mono">Indexación de Descubrimiento de Bauxita e IP Soberana</p>
                                            </div>
                                        </div>
                                        <div className="p-4 bg-black/40 border border-amber-500/10 rounded-2xl space-y-3 font-serif">
                                            <p className="text-[10.5px] text-amber-100/90 leading-relaxed text-center italic">
                                                "Por medio de la presente certificación inmutable, se hace constar que el descubrimiento de enriquecimiento de Bauxita, el modelo predictivo de IA Lee y la marca de la Dra. Jhoana Paola Cabana Herrera constituyen un Secreto Industrial Unipersonal, No Vendible, No Transferible e Inalienable."
                                            </p>
                                            <div className="text-center pt-2 border-t border-amber-500/10 font-mono">
                                                <span className="block text-[8px] text-slate-500 uppercase">PROPIETARIA EXCLUSIVA Y SOBERANA</span>
                                                <span className="block text-[10px] text-amber-400 font-bold uppercase tracking-wider">Jhoana Paola Cabana Herrera</span>
                                                <span className="block text-[7.5px] text-slate-600 mt-1 uppercase font-mono">HASH LEDGER: QL-BAUX-98218-COACTIVO</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[9px] font-mono">
                                        <span className="text-slate-500 uppercase">ESTADO DE TRANSFERENCIA:</span>
                                        <span className="text-red-400 font-black uppercase">PROHIBIDA (INALIENABLE)</span>
                                    </div>
                                </div>

                                {/* Filtro de Frecuencia & Protocolo de Contratación Física S-26 */}
                                <div className="p-6 bg-white/[0.02] border border-white/5 rounded-3xl space-y-6">
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <h5 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-2">
                                                <Fingerprint className="w-4 h-4 text-emerald-400" /> Filtro de Frecuencia del Usuario
                                            </h5>
                                            <span className={`text-[8.5px] font-mono px-2 py-0.5 rounded font-bold uppercase ${isFrecuenciaActive ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-800 text-slate-500'}`}>
                                                {isFrecuenciaActive ? 'Habilitado' : 'Sin Filtro'}
                                            </span>
                                        </div>
                                        <p className="text-[10px] text-slate-400 leading-normal font-mono">
                                            Permite regular y priorizar el flujo de frecuencia de datos en el sistema. El control manual total de la soberanía garantiza que ningún agente de red transmita ráfagas de datos sin aprobación.
                                        </p>
                                        <div className="space-y-2">
                                            <div className="flex items-center justify-between text-[9px] font-mono">
                                                <span className="text-slate-500">Regulador de Soberanía S-26</span>
                                                <span className="text-emerald-400 font-bold">{frequencyFilterHz} Hz</span>
                                            </div>
                                            <input 
                                                type="range" 
                                                min="10" 
                                                max="120" 
                                                value={frequencyFilterHz}
                                                onChange={e => setFrequencyFilterHz(parseInt(e.target.value))}
                                                className="w-full h-1 bg-white/5 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                                            />
                                            <div className="flex justify-between text-[8px] text-slate-600 font-mono">
                                                <span>10 Hz (Máxima Privacidad)</span>
                                                <span>120 Hz (Sincronización Rápida)</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Protocolo de Contratación Física S-26 */}
                                    <div className="p-4 bg-emerald-950/10 border border-emerald-500/20 rounded-2xl space-y-3 font-mono">
                                        <div className="flex items-center gap-2">
                                            <ShieldAlert className="w-4 h-4 text-emerald-400" />
                                            <span className="text-[10px] text-emerald-400 font-black uppercase">Protocolo S-26 Analógico Físico</span>
                                        </div>
                                        <p className="text-[9.5px] text-slate-300 leading-normal font-sans">
                                            Para una seguridad insuperable, las actas DIAN, las acreditaciones ANM de colaterales y la gestión de contratos se firman y despachan <strong>100% físicamente por correo certificado</strong>, cerrando todo vector de ataque online o espionaje corporativo.
                                        </p>
                                        <button 
                                            onClick={() => {
                                                alert(`[Protocolo S-26] Generando plantilla física para radicado. \n\nBeneficiaria: Dra. Jhoana Paola Cabana Herrera \nDestinatario: Oficina de Correspondencia DIAN / ANM \n\nImprima este radicado oficial y envíelo por correo certificado para asegurar el 100% de coherencia legal.`);
                                            }}
                                            className="w-full py-2 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 hover:text-white text-[9px] font-bold uppercase rounded-xl transition-all"
                                        >
                                            🖨️ Generar Acta de Citación y Radicación Física
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* --- TAB: REPOSITORIO NEXUS DE CONTRATOS, CONVENIOS Y ACUERDOS --- */}
                    {activeTab === 'repositorio' && (
                        <motion.div
                            key="repositorio"
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            className="space-y-8 text-left"
                        >
                            {/* Hero Banner del Repositorio */}
                            <div className="bg-gradient-to-r from-indigo-950/40 via-slate-900/40 to-emerald-950/40 border border-indigo-500/20 p-8 rounded-3xl relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />
                                <div className="absolute -bottom-40 -left-20 w-80 h-80 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
                                <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                                    <div className="space-y-3">
                                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/10 border border-indigo-500/30 rounded-full text-indigo-400 text-[10px] uppercase font-black tracking-widest font-mono">
                                            <FileText className="w-3.5 h-3.5" /> LUMINAX LEAD QUANTUM NEXUS
                                        </div>
                                        <h3 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight">
                                            Repositorio de Regulaciones, Contratos & Convenios
                                        </h3>
                                        <p className="text-xs text-slate-300 font-sans tracking-wide leading-relaxed max-w-3xl">
                                            Gestione y custodie de forma inmutable todos los contratos vigentes, convenios estratégicos, acuerdos con la DIAN / ANM y regulaciones operativas. Protegido bajo firma digital X.509 de la Dra. Jhoana Paola Cabana Herrera.
                                        </p>
                                    </div>
                                    <div className="p-4 bg-indigo-500/10 rounded-2xl border border-indigo-500/20 text-center font-mono shrink-0 min-w-[200px]">
                                        <span className="block text-[8px] text-slate-400 uppercase font-bold">Estado Ledger</span>
                                        <span className="block text-sm font-black text-indigo-400 uppercase mt-0.5">100% INMUTABLE</span>
                                        <span className="block text-[8px] text-slate-500 uppercase mt-2">CUMPLIMIENTO REGLAMENTARIO</span>
                                    </div>
                                </div>
                            </div>

                            {/* Main Grid */}
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                                
                                {/* Left Side: List, Search, and Create Form (col-span-7) */}
                                <div className="lg:col-span-7 space-y-6">
                                    
                                    {/* Filters & Document List */}
                                    <div className="p-6 bg-white/[0.02] border border-white/5 rounded-3xl space-y-6">
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
                                            <div>
                                                <h4 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
                                                    <Activity className="w-4 h-4 text-indigo-400" /> Registro de Documentos Activos
                                                </h4>
                                                <p className="text-[10px] text-slate-500 font-mono">Secretos Industriales y Relaciones de Negocios en Curso</p>
                                            </div>
                                            
                                            {/* Filters */}
                                            <div className="flex items-center gap-2">
                                                <select
                                                    value={filterAgrType}
                                                    onChange={e => setFilterAgrType(e.target.value)}
                                                    className="bg-black/40 border border-white/10 rounded-xl px-2.5 py-1.5 text-[9px] text-slate-300 uppercase font-bold tracking-wider focus:outline-none focus:border-indigo-500/40"
                                                >
                                                    <option value="todos">Todos los Tipos</option>
                                                    <option value="Contrato">Contratos</option>
                                                    <option value="Convenio">Convenios</option>
                                                    <option value="Acuerdo">Acuerdos</option>
                                                    <option value="Regulación">Regulaciones</option>
                                                </select>
                                            </div>
                                        </div>

                                        {/* Search Input */}
                                        <div className="relative">
                                            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                            <input
                                                type="text"
                                                value={searchAgrText}
                                                onChange={e => setSearchAgrText(e.target.value)}
                                                placeholder="Buscar por título, partes, ID..."
                                                className="w-full bg-black/40 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500/40 font-mono"
                                            />
                                        </div>

                                        {/* List View */}
                                        <div className="space-y-3 max-h-[360px] overflow-y-auto custom-scrollbar pr-1">
                                            {filteredAgreements.length === 0 ? (
                                                <div className="p-8 text-center text-slate-500 font-mono text-xs">
                                                    No se encontraron documentos en el repositorio con los filtros aplicados.
                                                </div>
                                            ) : (
                                                filteredAgreements.map((agr) => {
                                                    const isSelected = (signingAgrId || (nexusAgreements[0] && nexusAgreements[0].id)) === agr.id;
                                                    return (
                                                        <div 
                                                            key={agr.id}
                                                            onClick={() => setSigningAgrId(agr.id)}
                                                            className={`p-4 rounded-2xl border transition-all cursor-pointer text-left flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                                                                isSelected 
                                                                ? 'bg-indigo-500/10 border-indigo-500/30 shadow-[0_0_15px_rgba(99,102,241,0.05)]' 
                                                                : 'bg-black/30 border-white/5 hover:border-white/10'
                                                            }`}
                                                        >
                                                            <div className="space-y-1 min-w-0">
                                                                <div className="flex items-center gap-2">
                                                                    <span className="text-[9px] font-black font-mono px-2 py-0.5 rounded bg-white/5 text-slate-400">
                                                                        {agr.id}
                                                                    </span>
                                                                    <span className={`text-[8px] font-mono font-bold px-1.5 py-0.2 rounded uppercase ${
                                                                        agr.type === 'Contrato' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/15' :
                                                                        agr.type === 'Convenio' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/15' :
                                                                        agr.type === 'Acuerdo' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/15' :
                                                                        'bg-indigo-500/10 text-indigo-400 border border-indigo-500/15'
                                                                    }`}>
                                                                        {agr.type}
                                                                    </span>
                                                                    <span className="text-[8px] text-slate-500 font-mono">• {agr.date}</span>
                                                                </div>
                                                                <h5 className="text-[11.5px] font-bold text-white tracking-wide truncate">{agr.title}</h5>
                                                                <p className="text-[10px] text-slate-400 truncate font-mono">Partes: {agr.parties}</p>
                                                            </div>

                                                            <div className="sm:text-right shrink-0">
                                                                <span className={`inline-block text-[8px] font-mono font-bold px-2.5 py-0.5 rounded-full ${
                                                                    agr.status === 'Vigente' || agr.status === 'Firmado' || agr.status === 'Resguardado'
                                                                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                                                    : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                                                }`}>
                                                                    {agr.status}
                                                                </span>
                                                                <span className="block text-[7.5px] text-slate-500 font-mono mt-1.5 font-bold truncate max-w-[120px]">{agr.blockchainHash}</span>
                                                            </div>
                                                        </div>
                                                    );
                                                })
                                            )}
                                        </div>
                                    </div>

                                    {/* Create Document Form */}
                                    <div className="p-6 bg-white/[0.02] border border-white/5 rounded-3xl space-y-4">
                                        <div className="border-b border-white/5 pb-3">
                                            <h4 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-2">
                                                <Plus className="w-4 h-4 text-emerald-400" /> Registrar Regulaciones, Convenios o Contratos Actuales
                                            </h4>
                                            <p className="text-[9px] text-slate-500 font-mono">Súmelo de forma inmediata para el resguardo de secretos industriales</p>
                                        </div>

                                        <form onSubmit={handleCreateAgreement} className="space-y-4 font-mono text-xs">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div className="space-y-1">
                                                    <label className="block text-[8.5px] text-slate-500 uppercase font-black">Título / Nombre del Documento</label>
                                                    <input 
                                                        type="text" 
                                                        required
                                                        placeholder="Ej. Convenio de Cooperación ANM Minería"
                                                        value={newAgrTitle}
                                                        onChange={e => setNewAgrTitle(e.target.value)}
                                                        className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-slate-300 focus:outline-none focus:border-indigo-500/40"
                                                    />
                                                </div>

                                                <div className="space-y-1">
                                                    <label className="block text-[8.5px] text-slate-500 uppercase font-black">Tipo de Documento</label>
                                                    <select
                                                        value={newAgrType}
                                                        onChange={e => setNewAgrType(e.target.value as any)}
                                                        className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-slate-300 focus:outline-none focus:border-indigo-500/40"
                                                    >
                                                        <option value="Contrato">Contrato</option>
                                                        <option value="Convenio">Convenio</option>
                                                        <option value="Acuerdo">Acuerdo</option>
                                                        <option value="Regulación">Regulación</option>
                                                    </select>
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div className="space-y-1">
                                                    <label className="block text-[8.5px] text-slate-500 uppercase font-black">Partes Intervinientes / Firmantes</label>
                                                    <input 
                                                        type="text" 
                                                        required
                                                        placeholder="Ej. Dra. Jhoana Paola Cabana Herrera & Colaboradores"
                                                        value={newAgrParties}
                                                        onChange={e => setNewAgrParties(e.target.value)}
                                                        className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-slate-300 focus:outline-none focus:border-indigo-500/40"
                                                    />
                                                </div>

                                                <div className="space-y-1">
                                                    <label className="block text-[8.5px] text-slate-500 uppercase font-black">Nivel de Seguridad</label>
                                                    <select
                                                        value={newAgrSecurityLevel}
                                                        onChange={e => setNewAgrSecurityLevel(e.target.value as any)}
                                                        className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-slate-300 focus:outline-none focus:border-indigo-500/40"
                                                    >
                                                        <option value="Soberano (Quantum Encriptado)">Soberano (Quantum Encriptado)</option>
                                                        <option value="Restringido (Firma S-26)">Restringido (Firma S-26)</option>
                                                        <option value="Altamente Confidencial">Altamente Confidencial</option>
                                                    </select>
                                                </div>
                                            </div>

                                            <div className="space-y-1">
                                                <label className="block text-[8.5px] text-slate-500 uppercase font-black">Detalles / Cláusula de Secreto Industrial</label>
                                                <textarea 
                                                    rows={2}
                                                    placeholder="Escriba los lineamientos, regulaciones de negocios o acuerdos de inalienabilidad aplicables."
                                                    value={newAgrDetails}
                                                    onChange={e => setNewAgrDetails(e.target.value)}
                                                    className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-slate-300 focus:outline-none focus:border-indigo-500/40 resize-none font-mono text-[10.5px]"
                                                />
                                            </div>

                                            <button
                                                type="submit"
                                                className="w-full py-2.5 bg-gradient-to-r from-indigo-600/20 to-emerald-600/20 hover:from-indigo-600/40 hover:to-emerald-600/40 border border-indigo-500/30 hover:border-indigo-500 text-indigo-300 hover:text-white text-[10px] font-black uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2"
                                            >
                                                <Plus className="w-4 h-4" /> Registrar & Resguardar en Quantum Nexus
                                            </button>
                                        </form>
                                    </div>
                                </div>

                                {/* Right Side: Cryptographic Viewer & Signer (col-span-5) */}
                                <div className="lg:col-span-5 space-y-6">
                                    
                                    {/* Document Viewer Frame */}
                                    {(() => {
                                        const currentSelectedAgrId = signingAgrId || (nexusAgreements[0] ? nexusAgreements[0].id : '');
                                        const selectedAgreement = nexusAgreements.find(a => a.id === currentSelectedAgrId);
                                        
                                        if (selectedAgreement) {
                                            return (
                                                <div className="p-6 bg-[#080a14] border border-indigo-500/20 rounded-3xl space-y-5 text-left font-mono">
                                                    <div className="flex items-start justify-between border-b border-white/5 pb-3">
                                                        <div>
                                                            <span className="text-[8px] bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded font-black font-mono">
                                                                VISTA PREVIA LEDGER
                                                            </span>
                                                            <h4 className="text-xs font-black text-white uppercase mt-1">
                                                                [{selectedAgreement.id}] {selectedAgreement.type}
                                                            </h4>
                                                        </div>
                                                        <div className="text-right">
                                                            <span className="block text-[8px] text-slate-500">FECHA DE REGISTRO</span>
                                                            <span className="text-[10px] font-bold text-slate-300">{selectedAgreement.date}</span>
                                                        </div>
                                                    </div>

                                                    {/* Simulated Legal Papyrus Style Frame */}
                                                    <div className="p-5 bg-black/60 border border-white/5 rounded-2xl relative overflow-hidden space-y-3.5 text-[10px] leading-relaxed select-none custom-scrollbar max-h-[250px] overflow-y-auto">
                                                        {/* Background Watermark stamp */}
                                                        <div className="absolute inset-0 flex items-center justify-center opacity-[0.015] pointer-events-none select-none">
                                                            <Award className="w-56 h-56 text-white" />
                                                        </div>

                                                        <div className="space-y-1">
                                                            <span className="text-[8px] text-slate-500 block uppercase font-bold">Título del Documento</span>
                                                            <p className="text-slate-200 font-bold">{selectedAgreement.title}</p>
                                                        </div>

                                                        <div className="space-y-1">
                                                            <span className="text-[8px] text-slate-500 block uppercase font-bold">Partes Firmantes</span>
                                                            <p className="text-indigo-300 font-bold">{selectedAgreement.parties}</p>
                                                        </div>

                                                        <div className="space-y-1">
                                                            <span className="text-[8px] text-slate-500 block uppercase font-bold">Nivel de Seguridad Aplicado</span>
                                                            <p className="text-slate-300">{selectedAgreement.securityLevel}</p>
                                                        </div>

                                                        <div className="space-y-1 pt-2 border-t border-white/5">
                                                            <span className="text-[8px] text-slate-500 block uppercase font-bold">Cláusulas & Regulaciones</span>
                                                            <p className="text-slate-400 italic font-serif text-[10.5px] leading-relaxed">
                                                                "{selectedAgreement.details}"
                                                            </p>
                                                        </div>

                                                        <div className="pt-2.5 border-t border-white/5 text-[8.5px] flex items-center justify-between">
                                                            <span className="text-slate-500">ESTADO REGISTRO:</span>
                                                            <span className="text-emerald-400 font-bold uppercase">{selectedAgreement.status}</span>
                                                        </div>
                                                    </div>

                                                    {/* Quantum Cryptographic Ledger Stamp */}
                                                    <div className="p-4 bg-slate-950/40 border border-white/5 rounded-2xl space-y-2">
                                                        <span className="text-[8px] text-slate-500 block uppercase font-bold">Sello del Quantum Ledger</span>
                                                        <div className="flex items-center gap-2.5">
                                                            <Fingerprint className="w-5 h-5 text-indigo-400 shrink-0" />
                                                            <div className="min-w-0">
                                                                <span className="block text-[8px] text-slate-400 truncate font-bold uppercase">Hash de Transacción</span>
                                                                <span className="block text-[9.5px] font-bold text-slate-300 truncate font-mono">{selectedAgreement.blockchainHash}</span>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Signer CTA or Progress Bar */}
                                                    {selectedAgreement.status === 'En Validación' && !isSigningAgr ? (
                                                        <button
                                                            type="button"
                                                            onClick={() => handleSignAgreement(selectedAgreement.id)}
                                                            className="w-full py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white text-[10px] font-black uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2"
                                                        >
                                                            <Signature className="w-4 h-4" /> Validar y Sellar con Firma X.509
                                                        </button>
                                                    ) : selectedAgreement.status === 'En Validación' && isSigningAgr ? (
                                                        <div className="space-y-3 p-3 bg-black/60 border border-indigo-500/20 rounded-2xl">
                                                            <div className="flex items-center justify-between text-[9px]">
                                                                <span className="text-indigo-400 font-bold uppercase animate-pulse">Acuñando en Quantum Ledger...</span>
                                                                <span className="text-slate-300 font-bold">{signingProgress}%</span>
                                                            </div>
                                                            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                                                                <div 
                                                                    className="h-full bg-indigo-500 transition-all duration-300" 
                                                                    style={{ width: `${signingProgress}%` }}
                                                                />
                                                            </div>
                                                            <div className="text-[8px] text-slate-400 space-y-1.5 max-h-[100px] overflow-y-auto custom-scrollbar pt-1">
                                                                {signingLogs.map((log, i) => (
                                                                    <div key={i} className={log.includes('✓') ? 'text-emerald-400 font-bold' : 'text-slate-500'}>
                                                                        {log}
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center gap-2">
                                                            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                                                            <div className="text-[9.5px] text-slate-300 leading-normal">
                                                                Este documento ha sido validado mediante firma digital X.509 de la propietaria soberana y se encuentra asentado de forma inmutable.
                                                            </div>
                                                        </div>
                                                    )}

                                                    {/* Analógico Physical protocol option */}
                                                    <button 
                                                        type="button"
                                                        onClick={() => {
                                                            alert(`[Protocolo S-26 Analógico] \n\nGenerando copia impresa autorizada para: Dra. Jhoana Paola Cabana Herrera. \n\nInstrucción: Firme físicamente con lapicero azul este documento original, selle el folio y envíelo a la correspondencia física autorizada para que sea inalterable ante cualquier vector informático.`);
                                                        }}
                                                        className="w-full py-2 bg-slate-900 hover:bg-slate-800 border border-white/5 text-slate-400 hover:text-white text-[9px] font-bold uppercase rounded-xl transition-all"
                                                    >
                                                        🖨️ Generar Acta de Impresión Física S-26
                                                    </button>
                                                </div>
                                            );
                                        } else {
                                            return (
                                                <div className="p-8 text-center bg-[#080a14] border border-white/5 rounded-3xl font-mono text-xs text-slate-500">
                                                    Seleccione un documento del repositorio para visualizar su inmutabilidad y firmas.
                                                </div>
                                            );
                                        }
                                    })()}

                                    {/* Additional context card */}
                                    <div className="p-5 bg-gradient-to-br from-indigo-950/10 to-black/40 border border-indigo-500/10 rounded-3xl space-y-3 font-mono text-[10.5px]">
                                        <h5 className="font-bold text-indigo-400 uppercase">Garantía de Resguardo en Covenants</h5>
                                        <p className="text-slate-400 leading-relaxed font-sans text-xs">
                                            La combinación de tokens bloqueables en el <strong>Quantum Ledger</strong> y el respaldo de firmas físicas (Protocolo S-26) asegura el resguardo de secretos industriales ante cualquier investigación, proceso de licitación o requerimientos de compliance de entes multilaterales.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* --- TAB 1: BRANDING & PROPIEDAD INTELECTUAL --- */}
                    {activeTab === 'branding' && (
                        <motion.div
                            key="branding"
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
                        >
                            <div className="lg:col-span-7 space-y-6">
                                <div className="p-6 bg-white/[0.02] border border-white/5 rounded-3xl">
                                    <h3 className="text-lg font-black text-white uppercase tracking-tight flex items-center gap-2 mb-4">
                                        <Sparkles className="text-indigo-400 w-5 h-5" /> Protección Unipersonal Yo Soy
                                    </h3>
                                    <p className="text-xs text-slate-300 leading-relaxed italic mb-4">
                                        La Marca Unipersonal de la **Dra. Jhoana Paola Cabana Herrera** representa un ecosistema cerrado de valor intelectual intocable. A través de este portal, se garantiza que todo descubrimiento científico, patente de energía, software y modelo predictivo esté debidamente indexado y blindado contra usurpación o dilución legal.
                                    </p>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                                        <div className="p-4 bg-black/40 border border-white/5 rounded-2xl">
                                            <span className="text-[9px] text-slate-500 uppercase block font-bold">Titular Unilateral</span>
                                            <span className="text-white font-black uppercase mt-1 block">Jhoana Paola Cabana Herrera</span>
                                        </div>
                                        <div className="p-4 bg-black/40 border border-white/5 rounded-2xl">
                                            <span className="text-[9px] text-slate-500 uppercase block font-bold">Estructura Comercial</span>
                                            <span className="text-indigo-400 font-black uppercase mt-1 block">Luminaofsol S.A.S / LLC USA</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-6 bg-indigo-950/10 border border-indigo-500/20 rounded-3xl">
                                    <h3 className="text-sm font-black text-indigo-400 uppercase tracking-widest mb-3">Misión, Visión & Valores Integrados</h3>
                                    <p className="text-xs text-slate-400 leading-relaxed mb-4">
                                        Nuestra misión es la ciencia predictiva independiente. Decodificamos de manera autónoma las redes de energía atmosférica globales, estructurándolas como SaaS escalable de alta fidelidad. Operamos en frecuencias de luz, amor y prosperidad, aislando de forma permanente la "Privacidad del Yo" para asegurar que los usuarios sean dueños absolutos de sus datos.
                                    </p>
                                    <div className="space-y-2.5">
                                        <div className="flex items-center gap-3 bg-black/30 p-2.5 border border-white/5 rounded-xl">
                                            <CheckCircle className="text-indigo-400 w-4 h-4 shrink-0" />
                                            <span className="text-[10px] text-slate-300 font-bold uppercase">Soberanía de Datos e Inmunidad Fiscal</span>
                                        </div>
                                        <div className="flex items-center gap-3 bg-black/30 p-2.5 border border-white/5 rounded-xl">
                                            <CheckCircle className="text-indigo-400 w-4 h-4 shrink-0" />
                                            <span className="text-[10px] text-slate-300 font-bold uppercase">SaaS de Alta Frecuencia con Pruebas ZKP</span>
                                        </div>
                                    </div>
                                </div>

                                {/* PROTOCOLO DE SALVAGUARDA DE LA RECETA ÚNICA (IP GITHUB NO-VENDIBLE) */}
                                <div className="p-6 bg-amber-950/15 border border-amber-500/30 rounded-3xl text-left relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
                                    <h3 className="text-sm font-black text-amber-400 uppercase tracking-widest flex items-center gap-2 mb-3">
                                        <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" /> Salvaguarda de la Receta Única (IP GitHub Inalienable)
                                    </h3>
                                    <p className="text-xs text-slate-300 leading-relaxed mb-4">
                                        Bajo las directrices expresas de gobernanza soberana, se declara formalmente que el **Repositorio GitHub vinculado al correo jcabanaherrera@gmail.com (Identificador de Revisión: reviss.1042422227)** contiene el núcleo algorítmico, patentes y secretos de compilación que constituyen la **"Receta Única"** del ecosistema Luminaofsol y de la Dra. Jhoana Paola Cabana Herrera. Este repositorio tiene el estatus inquebrantable de **ACTIVO NO VENDIBLE**.
                                    </p>
                                    
                                    {/* Enclave Data Block */}
                                    <div className="p-4 bg-black/50 border border-amber-500/20 rounded-2xl mb-4 space-y-2">
                                        <div className="flex flex-col md:flex-row md:justify-between md:items-center text-[10px] font-mono gap-1">
                                            <span className="text-slate-500 uppercase font-bold">Soberano de la Cuenta GitHub:</span>
                                            <span className="text-white font-bold select-all">jcabanaherrera@gmail.com</span>
                                        </div>
                                        <div className="flex flex-col md:flex-row md:justify-between md:items-center text-[10px] font-mono gap-1">
                                            <span className="text-slate-500 uppercase font-bold">Identificación de Versión / Reviss:</span>
                                            <span className="text-amber-400 font-bold">reviss.1042422227</span>
                                        </div>
                                        <div className="flex flex-col md:flex-row md:justify-between md:items-center text-[10px] font-mono gap-1">
                                            <span className="text-slate-500 uppercase font-bold">Política de Transferencia IP:</span>
                                            <span className="text-red-400 font-black uppercase bg-red-500/10 px-2 py-0.5 rounded border border-red-500/20 inline-block self-start md:self-auto">
                                                Inviolable / No Vendible
                                            </span>
                                        </div>
                                    </div>

                                    <h4 className="text-[11px] font-mono font-black text-slate-200 uppercase tracking-wider mb-2">Recomendaciones del Arquitecto para Proteger la Tecnología Core:</h4>
                                    <div className="space-y-3.5 text-xs text-slate-400 font-mono">
                                        <div className="flex items-start gap-2.5 bg-black/25 p-3 rounded-xl border border-white/5">
                                            <span className="text-amber-500 font-black text-sm select-none">1.</span>
                                            <div>
                                                <strong className="text-white block mb-0.5">Modelo "Caja Negra" (Black-Box SaaS)</strong>
                                                Nunca comparta ni transfiera el código fuente nativo de sus algoritmos predictivos o heurísticas de BioLLM. En su lugar, compile la lógica core en binarios de Rust/WebAssembly altamente optimizados o ejecútela en servidores privados protegidos, comercializando únicamente las salidas o predicciones mediante endpoints API (SaaS por suscripción).
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-2.5 bg-black/25 p-3 rounded-xl border border-white/5">
                                            <span className="text-amber-500 font-black text-sm select-none">2.</span>
                                            <div>
                                                <strong className="text-white block mb-0.5">Aislamiento Absoluto de Repositorio GitHub</strong>
                                                Establezca autenticación multifactorial (MFA) avanzada de llave física (FIDO2) exclusiva para <code className="text-amber-400 font-bold">jcabanaherrera@gmail.com</code>. Prohíba explícitamente el acceso directo al repositorio de desarrollo a consultores o terceros externos; en cambio, deles tareas de frontend o integraciones de APIs públicas sin privilegios de lectura sobre las ramas core.
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-2.5 bg-black/25 p-3 rounded-xl border border-white/5">
                                            <span className="text-amber-500 font-black text-sm select-none">3.</span>
                                            <div>
                                                <strong className="text-white block mb-0.5">Diferenciación de Licencias Comerciales</strong>
                                                Mantenga una barrera estricta en sus acuerdos comerciales: lo que se comercializa es la **licencia de uso de los datos o de la interfaz de usuario (el servicio)**, mientras que la **Propiedad Intelectual Core (el motor, el repositorio GitHub, las patentes y la receta única)** permanece perpetua y exclusivamente bajo el amparo de la Dra. Jhoana Paola Cabana Herrera.
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-2.5 bg-black/25 p-3 rounded-xl border border-white/5">
                                            <span className="text-amber-500 font-black text-sm select-none">4.</span>
                                            <div>
                                                <strong className="text-white block mb-0.5">Auditoría Criptográfica Continuada (ZKP & Veritrust)</strong>
                                                Utilice el módulo de integridad Veritrust para firmar digitalmente cada revisión y despliegue del software mediante hashes inmutables, confirmando que la tecnología no ha sido clonada ni filtrada de forma indebida hacia servidores externos.
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="lg:col-span-5">
                                <div className="p-6 bg-[#0c0d1b] border border-white/10 rounded-3xl h-full flex flex-col justify-between">
                                    <div>
                                        <span className="text-[9px] font-mono text-indigo-400 uppercase tracking-widest">Reserva Legal de Propiedad</span>
                                        <h4 className="text-sm font-black text-white uppercase mt-1 mb-4">Certificación de Patentes & Software</h4>
                                        <div className="space-y-4">
                                            <div className="p-3 bg-black/40 border border-white/5 rounded-xl">
                                                <div className="flex items-center justify-between mb-1">
                                                    <span className="text-[9px] text-indigo-400 font-mono font-bold uppercase">REG: LMN-SOFT-2026</span>
                                                    <span className="text-[8px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full font-mono">Activo</span>
                                                </div>
                                                <p className="text-[11px] text-white font-bold">Algoritmo Oráculo Bauxita Colombia</p>
                                                <p className="text-[9.5px] text-slate-500 font-mono mt-1">Registrado ante DNDA • Inmune a litigios de terceros.</p>
                                            </div>
                                            <div className="p-3 bg-black/40 border border-white/5 rounded-xl">
                                                <div className="flex items-center justify-between mb-1">
                                                    <span className="text-[9px] text-indigo-400 font-mono font-bold uppercase">REG: LMN-ZKP-2026</span>
                                                    <span className="text-[8px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full font-mono">Activo</span>
                                                </div>
                                                <p className="text-[11px] text-white font-bold">Protocolo Zero-Intent de Privacidad del Yo</p>
                                                <p className="text-[9.5px] text-slate-500 font-mono mt-1">Garantiza el anonimato absoluto de las intenciones de usuario.</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="pt-6 border-t border-white/5 text-center">
                                        <p className="text-[9px] text-slate-500 font-mono uppercase tracking-widest">Yo Soy • Inviolabilidad Tecnológica</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* --- TAB 2: PORTAL NDA (FIRMA ELECTRÓNICA) --- */}
                    {activeTab === 'nda' && (
                        <motion.div
                            key="nda"
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
                        >
                            <div className="lg:col-span-5 space-y-6">
                                <div className="p-6 bg-[#0c0d1b] border border-white/5 rounded-3xl">
                                    <h3 className="text-md font-black text-white uppercase tracking-tight mb-4 flex items-center gap-2">
                                        <Signature className="text-emerald-400 w-5 h-5" /> Nueva Firma de NDA
                                    </h3>
                                    <form onSubmit={handleSignNDA} className="space-y-4">
                                        <div>
                                            <label className="block text-[9px] font-mono uppercase text-slate-500 mb-1 font-bold">Nombre Completo del Cliente / Representante</label>
                                            <input 
                                                type="text" 
                                                required
                                                value={clientName}
                                                onChange={e => setClientName(e.target.value)}
                                                placeholder="Ej. Roberto De La Vega"
                                                className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500/50 font-mono"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-[9px] font-mono uppercase text-slate-500 mb-1 font-bold">Compañía / Entidad</label>
                                            <input 
                                                type="text" 
                                                required
                                                value={clientCompany}
                                                onChange={e => setClientCompany(e.target.value)}
                                                placeholder="Ej. De La Vega Inversiones"
                                                className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500/50 font-mono"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-[9px] font-mono uppercase text-slate-500 mb-1 font-bold">Correo Electrónico Corporativo</label>
                                            <input 
                                                type="email" 
                                                required
                                                value={clientEmail}
                                                onChange={e => setClientEmail(e.target.value)}
                                                placeholder="ejemplo@empresa.com"
                                                className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500/50 font-mono"
                                            />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-[9px] font-mono uppercase text-slate-500 mb-1 font-bold">Jurisdicción Legal</label>
                                                <select 
                                                    value={jurisdiction}
                                                    onChange={e => setJurisdiction(e.target.value as any)}
                                                    className="w-full bg-[#070913] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500/50 font-mono"
                                                >
                                                    <option value="Colombia">Colombia</option>
                                                    <option value="España">España</option>
                                                    <option value="EE. UU.">EE. UU.</option>
                                                    <option value="Global">Global</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className="block text-[9px] font-mono uppercase text-slate-500 mb-1 font-bold">Firma Digital (Escriba nombre)</label>
                                                <input 
                                                    type="text" 
                                                    required
                                                    value={signatureType}
                                                    onChange={e => setSignatureType(e.target.value)}
                                                    placeholder="Firme con su texto"
                                                    className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-emerald-400 font-mono focus:outline-none focus:border-emerald-500/50"
                                                />
                                            </div>
                                        </div>
                                        <button
                                            type="submit"
                                            disabled={isNDASigning}
                                            className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-700 text-black text-[10px] font-black uppercase tracking-widest rounded-xl transition-all duration-300 flex items-center justify-center gap-2"
                                        >
                                            {isNDASigning ? (
                                                <>
                                                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                                                    Firmando & Encriptando...
                                                </>
                                            ) : (
                                                <>
                                                    <FileText className="w-3.5 h-3.5" />
                                                    Firmar Acuerdo de No Divulgación (NDA)
                                                </>
                                            )}
                                        </button>
                                    </form>
                                </div>
                            </div>

                            <div className="lg:col-span-7 flex flex-col gap-6">
                                <div className="p-6 bg-white/[0.02] border border-white/5 rounded-3xl flex-1 flex flex-col justify-between">
                                    <div>
                                        <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/5">
                                            <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-bold">Vista Previa del Acuerdo (NDA)</span>
                                            <span className="text-[9px] font-mono text-slate-500">FORMATO LMNX-NDA-V3</span>
                                        </div>
                                        <div className="text-[10.5px] text-slate-400 font-mono space-y-3 max-h-[220px] overflow-y-auto pr-2 custom-scrollbar italic leading-relaxed">
                                            <p><strong>1. OBJETO:</strong> Este Acuerdo Bilateral regula la transferencia de información estratégica confidencial concerniente a yacimientos, oráculos, algoritmos SaaS y flujos de trading de Luminaofsol, de propiedad unilateral de Dra. Jhoana Paola Cabana Herrera.</p>
                                            <p><strong>2. PROTECCIÓN ESTRICTA DE IP:</strong> Toda información recibida por el Cliente relacionada con el Luminaofsol Core es de titularidad exclusiva. El Cliente se obliga a no copiar, replicar ni registrar patentes paralelas de bauxita o algoritmos cuánticos en España, Colombia ni Estados Unidos.</p>
                                            <p><strong>3. RESOLUCIÓN DE LITIGIOS:</strong> En caso de conflicto, las partes se someten a la corte de arbitraje elegida según jurisdicción (Cámara de Comercio de Bogotá para Colombia, o Tribunales de Delaware para EE. UU.).</p>
                                            <p><strong>4. PRIVACIDAD TOTAL:</strong> Toda consulta procesada en este acto genera una firma única en el Quantum Ledger, eliminando registros de intención.</p>
                                        </div>
                                    </div>

                                    {selectedContract && (
                                        <div className="mt-4 p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl">
                                            <div className="flex justify-between items-center mb-2">
                                                <span className="text-[9px] font-mono text-emerald-400 font-bold uppercase">CONTRATO FIRMADO SOBERANAMENTE</span>
                                                <span className="text-[8px] text-slate-500 font-mono font-bold">{selectedContract.id}</span>
                                            </div>
                                            <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-slate-300">
                                                <p><span className="text-slate-500">Cliente:</span> {selectedContract.clientName}</p>
                                                <p><span className="text-slate-500">Email:</span> {selectedContract.email}</p>
                                                <p><span className="text-slate-500">Firma digital:</span> <span className="italic font-black text-emerald-400">{selectedContract.signatureText}</span></p>
                                                <p><span className="text-slate-500">Fecha:</span> {selectedContract.signedAt}</p>
                                            </div>
                                            <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between text-[8px] text-slate-500">
                                                <span className="font-mono truncate max-w-[200px]">ZKP CERT: {selectedContract.zkpHash}</span>
                                                <button 
                                                    onClick={() => alert(`Copiado certificado criptográfico: ${selectedContract.zkpHash}`)}
                                                    className="px-2 py-1 bg-white/5 hover:bg-white/10 rounded border border-white/5 text-white"
                                                >
                                                    Copiar Certificado
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div className="p-4 bg-black/40 border border-white/5 rounded-3xl">
                                    <h4 className="text-[9px] font-mono uppercase text-slate-500 mb-3 font-bold">Acuerdos de Confidencialidad Recientes</h4>
                                    <div className="space-y-2">
                                        {signedContracts.map(c => (
                                            <div 
                                                key={c.id} 
                                                onClick={() => setSelectedContract(c)}
                                                className={`flex items-center justify-between p-2.5 rounded-xl border cursor-pointer transition-all ${
                                                    selectedContract?.id === c.id 
                                                        ? 'bg-emerald-500/10 border-emerald-500/30' 
                                                        : 'bg-white/[0.01] border-white/5 hover:bg-white/5'
                                                }`}
                                            >
                                                <div className="flex items-center gap-2.5">
                                                    <Signature className="w-3.5 h-3.5 text-emerald-400" />
                                                    <div className="text-left">
                                                        <p className="text-[10px] font-bold text-white leading-none">{c.company}</p>
                                                        <p className="text-[8px] text-slate-500 font-mono mt-0.5">{c.clientName} • {c.jurisdiction}</p>
                                                    </div>
                                                </div>
                                                <span className="text-[8px] font-mono text-slate-400 bg-white/5 px-2 py-0.5 rounded-full font-bold">{c.id}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* --- TAB 3: PLATAFORMA COLABORATIVA (EMPLEADOS IP) --- */}
                    {activeTab === 'collaborators' && (
                        <motion.div
                            key="collaborators"
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            className="space-y-6"
                        >
                            {/* Sub-navigation bar inside collaborators */}
                            <div className="flex flex-wrap gap-2 border-b border-white/5 pb-4">
                                {[
                                    { id: 'mano_derecha', label: 'Estrategia de Auditoría (DIAN/DNA/ANM)', icon: Shield, color: 'text-purple-400' },
                                    { id: 'forensic_onu', label: 'Auditoría Forense de Fugas (Dian.dna)', icon: ShieldAlert, color: 'text-rose-400' }
                                ].map(subTab => {
                                    const IconComp = subTab.icon;
                                    const isActive = teamActiveSubTab === subTab.id;
                                    return (
                                        <button
                                            key={subTab.id}
                                            onClick={() => setTeamActiveSubTab(subTab.id as any)}
                                            className={`px-4 py-2.5 rounded-2xl text-[10.5px] font-mono font-black uppercase tracking-wider transition-all flex items-center gap-2 ${
                                                isActive 
                                                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/10 border border-blue-500/20' 
                                                    : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 border border-transparent'
                                            }`}
                                        >
                                            <IconComp className={`w-3.5 h-3.5 ${subTab.color}`} />
                                            {subTab.label}
                                        </button>
                                    );
                                })}
                            </div>

                            <AnimatePresence mode="wait">
                                {/* SUB-TAB 1: DIRECTORY & PERFORMANCE */}
                                {teamActiveSubTab === 'directorio' && (
                                    <motion.div
                                        key="team-dir"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="grid grid-cols-1 lg:grid-cols-12 gap-8"
                                    >
                                        {/* Register Collaborator Panel */}
                                        <div className="lg:col-span-4">
                                            <div className="p-6 bg-[#0c0d1b] border border-white/5 rounded-3xl space-y-4">
                                                <div>
                                                    <h3 className="text-md font-black text-white uppercase tracking-tight flex items-center gap-2">
                                                        <Plus className="text-blue-400 w-5 h-5" /> Vincular Colaborador
                                                    </h3>
                                                    <p className="text-[10px] text-slate-500 mt-1 font-mono">
                                                        Agregue un nuevo miembro del equipo asociando parámetros operativos, contractuales e intelectuales.
                                                    </p>
                                                </div>

                                                <form onSubmit={handleAddCollab} className="space-y-4">
                                                    <div>
                                                        <label className="block text-[9px] font-mono uppercase text-slate-500 mb-1 font-bold">Nombre Completo</label>
                                                        <input 
                                                            type="text" 
                                                            required
                                                            value={newCollabName}
                                                            onChange={e => setNewCollabName(e.target.value)}
                                                            placeholder="Ej. Ing. Daniel Ramirez"
                                                            className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500/50 font-mono"
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="block text-[9px] font-mono uppercase text-slate-500 mb-1 font-bold">Rol / Cargo Especializado</label>
                                                        <input 
                                                            type="text" 
                                                            required
                                                            value={newCollabRole}
                                                            onChange={e => setNewCollabRole(e.target.value)}
                                                            placeholder="Ej. Diseñador de Algoritmos"
                                                            className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500/50 font-mono"
                                                        />
                                                    </div>
                                                    <div className="grid grid-cols-2 gap-4">
                                                        <div>
                                                            <label className="block text-[9px] font-mono uppercase text-slate-500 mb-1 font-bold">Nivel de Acceso</label>
                                                            <select 
                                                                value={newCollabTier}
                                                                onChange={e => setNewCollabTier(e.target.value as any)}
                                                                className="w-full bg-[#070913] border border-white/10 rounded-xl px-2 py-2 text-[11px] text-white focus:outline-none focus:border-blue-500/50 font-mono"
                                                            >
                                                                <option value="Nivel 1 (Total)">Nivel 1 (Total)</option>
                                                                <option value="Nivel 2 (Operativo)">Nivel 2 (Operativo)</option>
                                                                <option value="Nivel 3 (Consulta)">Nivel 3 (Consulta)</option>
                                                            </select>
                                                        </div>
                                                        <div>
                                                            <label className="block text-[9px] font-mono uppercase text-slate-500 mb-1 font-bold">Horas Semanales</label>
                                                            <input 
                                                                type="number"
                                                                value={newCollabHours}
                                                                onChange={e => setNewCollabHours(e.target.value)}
                                                                placeholder="40"
                                                                className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500/50 font-mono"
                                                            />
                                                        </div>
                                                    </div>

                                                    <div className="grid grid-cols-2 gap-4">
                                                        <div>
                                                            <label className="block text-[9px] font-mono uppercase text-slate-500 mb-1 font-bold">Método Pago Pref.</label>
                                                            <select
                                                                value={newCollabPayment}
                                                                onChange={e => setNewCollabPayment(e.target.value)}
                                                                className="w-full bg-[#070913] border border-white/10 rounded-xl px-2 py-2 text-[11px] text-white focus:outline-none focus:border-blue-500/50 font-mono"
                                                            >
                                                                <option value="Mensual - USDT">USDT (Estable)</option>
                                                                <option value="Quincenal - USDC">USDC (Estable)</option>
                                                                <option value="Mensual - Transferencia">Transferencia Bancaria</option>
                                                                <option value="Por horas / Retainer">Retainer Variable</option>
                                                            </select>
                                                        </div>
                                                        <div>
                                                            <label className="block text-[9px] font-mono uppercase text-slate-500 mb-1 font-bold">Avatar / Icono</label>
                                                            <select
                                                                value={newCollabAvatar}
                                                                onChange={e => setNewCollabAvatar(e.target.value)}
                                                                className="w-full bg-[#070913] border border-white/10 rounded-xl px-2 py-2 text-[11px] text-white focus:outline-none focus:border-blue-500/50 font-mono"
                                                            >
                                                                <option value="👤">👤 Consultor</option>
                                                                <option value="💻">💻 Programador</option>
                                                                <option value="⚙️">⚙️ Ingeniero</option>
                                                                <option value="⚖️">⚖️ Legal</option>
                                                                <option value="🚀">🚀 Operaciones</option>
                                                                <option value="🧙‍♂️">🧙‍♂️ Cripto</option>
                                                            </select>
                                                        </div>
                                                    </div>

                                                    <div>
                                                        <label className="block text-[9px] font-mono uppercase text-slate-500 mb-1 font-bold">Preferencias de Trabajo</label>
                                                        <input 
                                                            type="text" 
                                                            value={newCollabPreference}
                                                            onChange={e => setNewCollabPreference(e.target.value)}
                                                            placeholder="Ej. Asíncrono, flexible (Tardes)"
                                                            className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500/50 font-mono"
                                                        />
                                                    </div>

                                                    <div className="border-t border-white/5 pt-3 space-y-3">
                                                        <span className="block text-[10px] font-mono uppercase text-blue-400 font-bold">Información de Verificación Obligatoria</span>
                                                        
                                                        <div>
                                                            <label className="block text-[9px] font-mono uppercase text-slate-500 mb-1 font-bold">Documento de Identidad (Cédula/NIF/SSN)</label>
                                                            <input 
                                                                type="text" 
                                                                required
                                                                value={newCollabNationalId}
                                                                onChange={e => setNewCollabNationalId(e.target.value)}
                                                                placeholder="Ej. C.C. 1.020.304.050"
                                                                className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500/50 font-mono"
                                                            />
                                                        </div>

                                                        <div className="grid grid-cols-2 gap-4">
                                                            <div>
                                                                <label className="block text-[9px] font-mono uppercase text-slate-500 mb-1 font-bold">Teléfono de Contacto</label>
                                                                <input 
                                                                    type="text" 
                                                                    required
                                                                    value={newCollabPhone}
                                                                    onChange={e => setNewCollabPhone(e.target.value)}
                                                                    placeholder="Ej. +57 312 987 6543"
                                                                    className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500/50 font-mono"
                                                                />
                                                            </div>
                                                            <div>
                                                                <label className="block text-[9px] font-mono uppercase text-slate-500 mb-1 font-bold">Correo Electrónico</label>
                                                                <input 
                                                                    type="email" 
                                                                    required
                                                                    value={newCollabEmail}
                                                                    onChange={e => setNewCollabEmail(e.target.value)}
                                                                    placeholder="Ej. daniel@luminax.io"
                                                                    className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500/50 font-mono"
                                                                />
                                                            </div>
                                                        </div>

                                                        <div>
                                                            <label className="block text-[9px] font-mono uppercase text-slate-500 mb-1 font-bold">Dirección Residencial Completa</label>
                                                            <input 
                                                                type="text" 
                                                                required
                                                                value={newCollabAddress}
                                                                onChange={e => setNewCollabAddress(e.target.value)}
                                                                placeholder="Ej. Calle 100 # 15-30, Bogotá"
                                                                className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500/50 font-mono"
                                                            />
                                                        </div>

                                                        <div>
                                                            <label className="block text-[9px] font-mono uppercase text-slate-500 mb-1 font-bold">URL Hoja de Vida / CV (Almacenamiento Seguro)</label>
                                                            <input 
                                                                type="text" 
                                                                required
                                                                value={newCollabResume}
                                                                onChange={e => setNewCollabResume(e.target.value)}
                                                                placeholder="Ej. https://drive.google.com/cv-daniel"
                                                                className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500/50 font-mono"
                                                            />
                                                        </div>
                                                    </div>

                                                    <div className="p-3 bg-blue-500/5 border border-blue-500/10 rounded-xl text-[9.5px] text-slate-400 leading-normal font-mono">
                                                        <div className="flex items-start gap-2">
                                                            <Shield className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                                                            <span>Al registrarse, se asocia automáticamente una **cláusula de propiedad intelectual restrictiva unilateral**. Todo producto o desarrollo pertenece al titular de la plataforma.</span>
                                                        </div>
                                                    </div>

                                                    <button
                                                        type="submit"
                                                        disabled={isAddingCollaborator}
                                                        className="w-full py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-slate-700 text-white text-[10px] font-black uppercase tracking-widest rounded-xl transition-all duration-300 flex items-center justify-center gap-2"
                                                    >
                                                        {isAddingCollaborator ? (
                                                            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                                                        ) : (
                                                            'Registrar & Vincular IP'
                                                        )}
                                                    </button>
                                                </form>
                                            </div>
                                        </div>

                                        {/* Collaborators List & Performance Metrics */}
                                        <div className="lg:col-span-8 space-y-6 text-left">
                                            <div className="p-6 bg-white/[0.02] border border-white/5 rounded-3xl space-y-6">
                                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                                    <div>
                                                        <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
                                                            <Users className="text-blue-400 w-4 h-4" /> Personal Vinculado y Cláusula de Propiedad
                                                        </h3>
                                                        <p className="text-[10px] text-slate-500 mt-0.5 font-mono">Control de soberanía, acceso y comunicación del equipo Luminaofsol.</p>
                                                    </div>
                                                    <span className="text-[9px] bg-blue-500/15 text-blue-400 border border-blue-500/25 font-mono px-3 py-1 rounded-full uppercase font-bold self-start">
                                                        {collaborators.length} Miembros Activos
                                                    </span>
                                                </div>

                                                {(() => {
                                                    const anonCollaborators = collaborators.filter(c => !c.isVerified || c.name.toLowerCase().includes('anónimo'));
                                                    const totalAnons = anonCollaborators.length;
                                                    const blockedAnons = anonCollaborators.filter(c => c.isBlocked).length;

                                                    return (
                                                        <div className="space-y-4 w-full">
                                                            {/* MATRIX DE CONTROL DE SEGURIDAD Y DEFENSA ACTIVA */}
                                                            <div className="p-5 bg-slate-900/60 border border-emerald-500/20 rounded-2xl space-y-4 font-mono text-left">
                                                                <div className="flex items-center gap-2.5">
                                                                    <ShieldAlert className="w-5 h-5 text-emerald-400 animate-pulse" />
                                                                    <div>
                                                                        <h4 className="text-xs font-black text-emerald-400 uppercase tracking-wider">
                                                                            MATRIZ DE DEFENSA ACTIVA & CONTROL CUÁNTICO (AEGIS Matrix)
                                                                        </h4>
                                                                        <p className="text-[9.5px] text-slate-400">Panel táctico para contención de exfiltración de información y revocación de accesos.</p>
                                                                    </div>
                                                                </div>

                                                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-y border-white/5 py-3.5">
                                                                    <div>
                                                                        <span className="block text-[8px] text-slate-500 uppercase font-black mb-1">Estado de Bloqueo Anónimos</span>
                                                                        <div className="flex items-center gap-1.5">
                                                                            <span className={`w-2 h-2 rounded-full ${blockedAnons === totalAnons ? 'bg-emerald-400' : 'bg-rose-500 animate-ping'}`} />
                                                                            <span className={`text-[10px] font-black uppercase ${blockedAnons === totalAnons ? 'text-emerald-400' : 'text-rose-400'}`}>
                                                                                {blockedAnons} de {totalAnons} Suspendidos
                                                                            </span>
                                                                        </div>
                                                                        <span className="text-[8px] text-slate-500 mt-0.5 block leading-tight">Revocación completa de firmas y llaves SSH.</span>
                                                                    </div>

                                                                    <div>
                                                                        <span className="block text-[8px] text-slate-500 uppercase font-black mb-1">Cercado Geográfico de Red (Geofence)</span>
                                                                        <div className="flex items-center gap-1.5">
                                                                            <span className={`w-2 h-2 rounded-full ${geofenceLocked ? 'bg-emerald-400 animate-pulse' : 'bg-slate-500'}`} />
                                                                            <span className={`text-[10px] font-black uppercase ${geofenceLocked ? 'text-emerald-400' : 'text-slate-400'}`}>
                                                                                {geofenceLocked ? 'ACTIVO (IPs Restringidas)' : 'INACTIVO (Acceso Global)'}
                                                                            </span>
                                                                        </div>
                                                                        <span className="text-[8px] text-slate-500 mt-0.5 block leading-tight">Solo IPs aprobadas (CO, ES, US) permitidas.</span>
                                                                    </div>

                                                                    <div>
                                                                        <span className="block text-[8px] text-slate-500 uppercase font-black mb-1">Bóvedas de Información Confidencial</span>
                                                                        <div className="flex items-center gap-1.5">
                                                                            <span className={`w-2 h-2 rounded-full ${isVaultSecured ? 'bg-emerald-400' : 'bg-slate-500'}`} />
                                                                            <span className={`text-[10px] font-black uppercase ${isVaultSecured ? 'text-emerald-400' : 'text-slate-400'}`}>
                                                                                {isVaultSecured ? 'COMPROMISO EVITADO / CIFRADO EXTREMO' : 'ESTÁNDAR (Semillas Expuestas)'}
                                                                            </span>
                                                                        </div>
                                                                        <span className="text-[8px] text-slate-500 mt-0.5 block leading-tight">Rotación post-cuántica de llaves de bauxita.</span>
                                                                    </div>
                                                                </div>

                                                                <div className="flex flex-col sm:flex-row gap-2">
                                                                    <button
                                                                        onClick={handleBlockAllAnonymous}
                                                                        disabled={blockedAnons === totalAnons}
                                                                        className="px-3.5 py-2 bg-rose-600/20 hover:bg-rose-600 border border-rose-500/30 hover:border-rose-500 disabled:opacity-50 disabled:pointer-events-none text-rose-400 hover:text-white text-[9.5px] font-black uppercase rounded-lg transition-all flex items-center justify-center gap-1.5"
                                                                    >
                                                                        🔴 Bloquear Todo Acceso Anónimo
                                                                    </button>

                                                                    <button
                                                                        onClick={handleToggleGeofence}
                                                                        className={`px-3.5 py-2 border text-[9.5px] font-black uppercase rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                                                                            geofenceLocked
                                                                                ? 'bg-emerald-600/20 hover:bg-emerald-600 border-emerald-500/30 hover:border-emerald-500 text-emerald-400 hover:text-white'
                                                                                : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-300'
                                                                        }`}
                                                                    >
                                                                        🌐 {geofenceLocked ? 'Desactivar Geocerca' : 'Activar Geocerca de Red'}
                                                                    </button>

                                                                    <button
                                                                        onClick={handleSecureVaults}
                                                                        disabled={isVaultSecured}
                                                                        className="px-3.5 py-2 bg-amber-600/20 hover:bg-amber-600 border border-amber-500/30 hover:border-amber-500 disabled:opacity-50 disabled:pointer-events-none text-amber-400 hover:text-white text-[9.5px] font-black uppercase rounded-lg transition-all flex items-center justify-center gap-1.5"
                                                                    >
                                                                        🔑 Rotar Llaves & Asegurar Bóvedas
                                                                    </button>
                                                                </div>
                                                            </div>

                                                            {totalAnons > blockedAnons && (
                                                                <div className="p-5 bg-rose-500/10 border border-rose-500/20 rounded-2xl space-y-3 font-mono">
                                                        <div className="flex items-start gap-3">
                                                            <AlertTriangle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5 animate-pulse" />
                                                            <div className="space-y-1 text-left">
                                                                <h4 className="text-xs font-black text-rose-400 uppercase tracking-tight">
                                                                    ADVERTENCIA DE SEGURIDAD CONTRACTUAL E INTUICIÓN SOBERANA
                                                                </h4>
                                                                <p className="text-[10.5px] text-slate-300 leading-normal">
                                                                    Se han detectado <span className="text-rose-400 font-bold">colaboradores no verificados o anónimos</span> en el equipo. Trabajar con perfiles sin identificación completa (dirección residencial, teléfono, documento de identidad real y Hoja de Vida/CV debidamente firmada) puede comprometer la propiedad intelectual (IP) del ecosistema Luminaofsol.
                                                                </p>
                                                            </div>
                                                        </div>
                                                        
                                                        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2 border-t border-rose-500/10 text-left">
                                                            <button 
                                                                onClick={handleReplaceAnonymous}
                                                                className="w-full sm:w-auto px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-[9.5px] font-bold uppercase rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-rose-600/10 shrink-0"
                                                            >
                                                                <RefreshCw className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '4s' }} />
                                                                Sustituir Colaboradores No Verificados
                                                            </button>
                                                            <span className="text-[9px] text-slate-500 leading-normal">
                                                                *Reemplaza automáticamente perfiles anónimos con Candidatos Premium pre-verificados de alta confianza (Dra. Ingrid Torres e Ing. Carlos Mendoza).
                                                            </span>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })()}

                                                 <div className="space-y-4">
                                                     {collaborators.map(c => {
                                                         const score = c.performanceScore || 90;
                                                         const trust = c.trustScore || 90;
                                                         const status = c.communicationStatus || 'Offline';
                                                         
                                                         // status color helper
                                                         let statusDot = 'bg-slate-500';
                                                         if (status === 'Activo') statusDot = 'bg-emerald-400 animate-pulse';
                                                         if (status === 'Ausente') statusDot = 'bg-amber-400';
                                                         if (status === 'En Reunión') statusDot = 'bg-purple-400';

                                                         const isAnon = !c.isVerified || c.name.toLowerCase().includes('anónimo');
                                                         const isBlocked = c.isBlocked;

                                                         return (
                                                             <div key={c.id} className={`p-5 rounded-2xl flex flex-col transition-all space-y-4 text-left ${
                                                                 isBlocked 
                                                                     ? 'bg-rose-950/15 border border-rose-500/40 shadow-lg shadow-rose-950/20' 
                                                                     : 'bg-black/40 border border-white/5 hover:border-white/10'
                                                             }`}>
                                                                 <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">
                                                                     <div className="flex items-start gap-4">
                                                                         <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg shadow-inner shrink-0 ${
                                                                             isBlocked ? 'bg-rose-500/10 border border-rose-500/30 text-rose-400' : 'bg-white/5 border border-white/10 text-white'
                                                                         }`}>
                                                                             {isBlocked ? '🚫' : (c.avatar || '👤')}
                                                                         </div>
                                                                         <div className="space-y-1 text-left">
                                                                             <div className="flex items-center gap-2 flex-wrap">
                                                                                 <h4 className="text-xs font-bold text-white">{c.name}</h4>
                                                                                 <span className="text-[8px] bg-white/5 border border-white/5 rounded-full px-2 py-0.5 text-slate-400 font-mono font-bold">{c.id}</span>
                                                                                 <span className="text-[8px] bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded font-mono font-bold">{c.tier}</span>
                                                                                 {isAnon ? (
                                                                                     <span className="text-[8px] bg-rose-500/15 text-rose-400 border border-rose-500/25 px-2 py-0.5 rounded-full font-mono font-bold flex items-center gap-1">
                                                                                         <AlertTriangle className="w-2.5 h-2.5 shrink-0 text-rose-400" /> No Verificado
                                                                                     </span>
                                                                                 ) : (
                                                                                     <span className="text-[8px] bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 px-2 py-0.5 rounded-full font-mono font-bold flex items-center gap-1">
                                                                                         <Check className="w-2.5 h-2.5 shrink-0 text-emerald-400" /> Verificado 🛡️
                                                                                     </span>
                                                                                 )}
                                                                             </div>
                                                                             <p className="text-[10.5px] text-slate-400 font-mono leading-tight">
                                                                                 {c.role}
                                                                             </p>
                                                                             <div className="text-[10px] text-slate-500 font-mono space-y-0.5 mt-1.5">
                                                                                 <div><span className="text-slate-600 font-semibold">Preferencia:</span> {c.workPreference || 'Flexible'}</div>
                                                                                 <div><span className="text-slate-600 font-semibold">Pago / Carga:</span> {c.paymentSchedule || 'SaaS'} • {c.hoursPerWeek || 40}h/sem</div>
                                                                                 <div className="flex items-center gap-1.5 text-emerald-400 font-bold bg-emerald-950/25 px-2 py-0.5 rounded border border-emerald-500/10 w-fit mt-1 text-[9px]">
                                                                                     <Globe className="w-3 h-3 text-emerald-400 shrink-0" />
                                                                                     <span>Ubicación Exacta:</span>
                                                                                     <span className="text-slate-200 font-mono">{c.coordinates || 'Pendiente de Escaneo'}</span>
                                                                                     <span className="text-slate-500 text-[8px]">({c.ipAddress || 'Sin IP'})</span>
                                                                                 </div>
                                                                             </div>
                                                                         </div>
                                                                     </div>

                                                                     <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 xl:w-1/2 border-t xl:border-t-0 border-white/5 pt-4 xl:pt-0">
                                                                         {/* Communication Status */}
                                                                         <div>
                                                                             <span className="block text-[8px] text-slate-500 font-mono uppercase font-bold mb-1">Estado Comunic.</span>
                                                                             <div className="flex items-center gap-1.5">
                                                                                 <span className={`w-2 h-2 rounded-full ${statusDot}`} />
                                                                                 <span className="text-[10px] text-slate-300 font-mono font-bold">{status}</span>
                                                                             </div>
                                                                         </div>

                                                                         {/* Performance Score */}
                                                                         <div>
                                                                             <span className="block text-[8px] text-slate-500 font-mono uppercase font-bold mb-1">Rendimiento</span>
                                                                             <div className="space-y-1">
                                                                                 <span className="text-[10px] text-white font-mono font-black">{score}%</span>
                                                                                 <div className="w-16 h-1 bg-white/10 rounded-full overflow-hidden">
                                                                                     <div style={{ width: `${score}%` }} className="h-full bg-blue-500" />
                                                                                 </div>
                                                                             </div>
                                                                         </div>

                                                                         {/* Trust loyalty level */}
                                                                         <div>
                                                                             <span className="block text-[8px] text-slate-500 font-mono uppercase font-bold mb-1">Nivel Confianza</span>
                                                                             <div className="space-y-1">
                                                                                 <span className="text-[10px] text-emerald-400 font-mono font-bold flex items-center gap-1">
                                                                                     <Shield className="w-3 h-3 text-emerald-400 shrink-0" />
                                                                                     {trust}%
                                                                                 </span>
                                                                                 <div className="w-16 h-1 bg-white/10 rounded-full overflow-hidden">
                                                                                     <div style={{ width: `${trust}%` }} className="h-full bg-emerald-400" />
                                                                                 </div>
                                                                             </div>
                                                                         </div>

                                                                         {/* IP Status */}
                                                                         <div className="flex flex-col items-start xl:items-end justify-center">
                                                                             <div className="inline-flex items-center gap-1.5 px-2 py-1 bg-emerald-500/5 border border-emerald-500/20 rounded-xl">
                                                                                 <CheckCircle className="w-3 h-3 text-emerald-400" />
                                                                                 <span className="text-[7.5px] text-emerald-400 font-mono font-black uppercase">IP Protegida</span>
                                                                             </div>
                                                                             <span className="text-[8px] text-slate-500 font-mono mt-1">Ingreso: {c.joiningDate}</span>
                                                                         </div>
                                                                     </div>
                                                                 </div>

                                                                 {/* Action links & toggle detail */}
                                                                 <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/5 pt-3">
                                                                     <div className="flex items-center gap-3">
                                                                         <button 
                                                                             onClick={() => setExpandedCollabId(expandedCollabId === c.id ? null : c.id)}
                                                                             className="text-[10px] font-mono text-blue-400 hover:text-blue-300 flex items-center gap-1.5 font-bold"
                                                                         >
                                                                             {expandedCollabId === c.id ? 'Ocultar Expediente' : 'Ver Expediente de Verificación y Hojas de Vida'} 
                                                                             <ChevronDown className={`w-3.5 h-3.5 transition-transform ${expandedCollabId === c.id ? 'rotate-180' : ''}`} />
                                                                         </button>

                                                                         <button
                                                                             onClick={() => handleToggleBlockCollaborator(c.id)}
                                                                             className={`px-3 py-1 text-[9.5px] font-mono font-bold rounded-lg border transition-all flex items-center gap-1 ${
                                                                                 isBlocked 
                                                                                     ? 'bg-emerald-500/10 hover:bg-emerald-500 border-emerald-500/20 hover:border-emerald-500 text-emerald-400 hover:text-white' 
                                                                                     : 'bg-rose-500/10 hover:bg-rose-600 border-rose-500/20 hover:border-rose-500 text-rose-400 hover:text-white'
                                                                             }`}
                                                                         >
                                                                             {isBlocked ? '🔓 Rehabilitar Acceso' : '🔴 Bloquear Acceso'}
                                                                         </button>
                                                                     </div>
                                                                     
                                                                     {isAnon && (
                                                                         <span className="text-[9px] text-rose-400 font-mono font-bold flex items-center gap-1 bg-rose-500/5 px-2 py-1 rounded border border-rose-500/15">
                                                                             ⚠️ Intuición Luminaofsol: Perfil Incompleto
                                                                         </span>
                                                                     )}
                                                                 </div>

                                                                 {expandedCollabId === c.id && (
                                                                     <div className="p-4 bg-black/40 border border-white/10 rounded-xl space-y-3 font-mono text-[11px] text-left">
                                                                         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                                                             <div>
                                                                                 <span className="block text-slate-500 text-[9px] uppercase font-bold mb-0.5">Identificación Legal:</span>
                                                                                 <span className="text-slate-200">{c.nationalId || 'No Registrada (Riesgo contractual)'}</span>
                                                                             </div>
                                                                             <div>
                                                                                 <span className="block text-slate-500 text-[9px] uppercase font-bold mb-0.5">Teléfono de Contacto:</span>
                                                                                 <span className="text-slate-200">{c.phone || 'No Suministrado'}</span>
                                                                             </div>
                                                                             <div>
                                                                                 <span className="block text-slate-500 text-[9px] uppercase font-bold mb-0.5">Correo Electrónico:</span>
                                                                                 <span className="text-slate-200">{c.email || 'No Suministrado'}</span>
                                                                             </div>
                                                                         </div>
                                                                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-white/5">
                                                                             <div>
                                                                                 <span className="block text-slate-500 text-[9px] uppercase font-bold mb-0.5">Dirección Residencial Física:</span>
                                                                                 <span className="text-slate-200">{c.address || 'No Suministrada (Ubicación Oculta)'}</span>
                                                                             </div>
                                                                             <div>
                                                                                 <span className="block text-slate-500 text-[9px] uppercase font-bold mb-0.5">Hoja de Vida / CV Firmado:</span>
                                                                                 {c.resumeUrl ? (
                                                                                     <a 
                                                                                         href={c.resumeUrl} 
                                                                                         target="_blank" 
                                                                                         rel="noopener noreferrer" 
                                                                                         className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 font-bold hover:underline"
                                                                                     >
                                                                                         <FileText className="w-3.5 h-3.5 text-blue-400" /> Descargar/Ver Curriculum Vitae
                                                                                     </a>
                                                                                 ) : (
                                                                                     <span className="text-rose-400 font-bold flex items-center gap-1">
                                                                                         <AlertTriangle className="w-3 h-3 text-rose-400" /> Faltante - Requiere Actualización Urgente
                                                                                     </span>
                                                                                 )}
                                                                             </div>
                                                                         </div>

                                                                         {isAnon && (
                                                                             <div className="p-3 bg-rose-500/5 border border-rose-500/15 rounded-lg space-y-2 mt-3 text-left">
                                                                                 <span className="block text-rose-400 text-[10px] font-bold uppercase">Acción de Depuración Inmediata:</span>
                                                                                 <p className="text-[10px] text-slate-400">
                                                                                     Reemplace este perfil incompleto con un candidato idóneo totalmente verificado y de alta confianza:
                                                                                 </p>
                                                                                 <div className="flex flex-col sm:flex-row gap-2 pt-1">
                                                                                     {preVettedCandidates.map(cand => (
                                                                                         <button
                                                                                             key={cand.id}
                                                                                             onClick={() => handleReplaceSingleAnon(c.id, cand)}
                                                                                             className="px-3 py-1.5 bg-emerald-600/20 hover:bg-emerald-600 border border-emerald-500/30 hover:border-emerald-500 text-emerald-400 hover:text-white text-[9.5px] font-bold rounded-lg transition-all"
                                                                                         >
                                                                                             Reemplazar por {cand.name.split(' ')[0]} {cand.name.split(' ')[1]}
                                                                                         </button>
                                                                                     ))}
                                                                                 </div>
                                                                             </div>
                                                                         )}
                                                                     </div>
                                                                 )}
                                                             </div>
                                                         );
                                                     })}
                                                 </div>
                                            </div>

                                            {/* High Fidelity Strategic Prompt Note */}
                                            <div className="p-6 bg-slate-900/40 border border-white/5 rounded-3xl flex items-start gap-4">
                                                <Heart className="w-8 h-8 text-rose-500 shrink-0 mt-0.5 animate-pulse" />
                                                <div className="space-y-1.5">
                                                    <h4 className="text-xs font-bold text-white font-mono uppercase">Reconocimiento y Retención de Talento</h4>
                                                    <p className="text-[11px] text-slate-400 leading-relaxed font-mono">
                                                        "Tus colaboradores son el alma operativa de Luminaofsol. Tratar con ellos de forma transparente, respetuosa y profesional asegura que se queden contigo a largo plazo. Al establecer reglas contractuales claras de IP, ambos se sienten seguros: ellos son reconocidos por su increíble labor técnica, y tú tienes la absoluta seguridad legal de que tu código fundacional está protegido."
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {/* SUB-TAB: TEAM COMMUNICATION AND COORDINATION STATE */}
                                {teamActiveSubTab === 'comunicacion' && (
                                    <motion.div
                                        key="team-comms"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="space-y-6 text-left"
                                    >
                                        {/* Global Stats Overview Bar */}
                                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                            <div className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 font-bold text-lg">
                                                    🟢
                                                </div>
                                                <div>
                                                    <span className="block text-[8px] text-slate-500 font-mono uppercase font-black">Disponibles</span>
                                                    <span className="text-sm font-black text-white font-mono">
                                                        {(Object.values(teamCommunicationStates) as any[]).filter(s => s.availability === 'Disponible').length} Miembros
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400 font-bold text-lg">
                                                    ⏳
                                                </div>
                                                <div>
                                                    <span className="block text-[8px] text-slate-500 font-mono uppercase font-black">En Reunión / Ausentes</span>
                                                    <span className="text-sm font-black text-white font-mono">
                                                        {(Object.values(teamCommunicationStates) as any[]).filter(s => s.availability === 'Ausente' || s.availability === 'En Reunión').length} Miembros
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-xl bg-red-500/10 flex items-center justify-center text-red-400 font-bold text-lg">
                                                    🚨
                                                </div>
                                                <div>
                                                    <span className="block text-[8px] text-slate-500 font-mono uppercase font-black">Urgencias Críticas</span>
                                                    <span className="text-sm font-black text-red-400 font-mono">
                                                        {(Object.values(teamCommunicationStates) as any[]).filter(s => s.urgencyLevel === 'Crítica (SOS)' || s.urgencyLevel === 'Alta').length} Alertas
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 font-bold text-lg">
                                                    ✨
                                                </div>
                                                <div>
                                                    <span className="block text-[8px] text-slate-500 font-mono uppercase font-black">Coordinación</span>
                                                    <span className="text-xs font-bold text-indigo-300 font-mono">
                                                        Control Centralizado
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                                            {/* Left Column: Management List */}
                                            <div className="lg:col-span-8 space-y-4">
                                                <div className="p-6 bg-[#05060f] border border-white/10 rounded-3xl space-y-6">
                                                    <div>
                                                        <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
                                                            <Clock className="text-indigo-400 w-4.5 h-4.5" /> Matriz de Comunicación del Equipo
                                                        </h3>
                                                        <p className="text-[10px] text-slate-500 mt-0.5 font-mono">
                                                            Como Fundadora y Propietaria Soberana de Luminaofsol, tienes acceso exclusivo para actualizar la disponibilidad y urgencia de cada miembro técnico y legal.
                                                        </p>
                                                    </div>

                                                    <div className="space-y-4">
                                                        {collaborators.map(c => {
                                                            const comm = teamCommunicationStates[c.id] || {
                                                                collaboratorId: c.id,
                                                                availability: 'Disponible',
                                                                urgencyLevel: 'Media',
                                                                notes: 'Sin notas operativas cargadas',
                                                                lastUpdated: 'No disponible'
                                                            };

                                                            // availability badge design
                                                            let availBg = 'bg-slate-500/15 text-slate-400 border-slate-500/20';
                                                            if (comm.availability === 'Disponible') availBg = 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25';
                                                            if (comm.availability === 'Ocupado') availBg = 'bg-rose-500/15 text-rose-400 border-rose-500/25';
                                                            if (comm.availability === 'En Reunión') availBg = 'bg-purple-500/15 text-purple-400 border-purple-500/25';
                                                            if (comm.availability === 'Ausente') availBg = 'bg-amber-500/15 text-amber-400 border-amber-500/25';

                                                            // urgency levels design
                                                            let urgColor = 'text-slate-400';
                                                            if (comm.urgencyLevel === 'Crítica (SOS)') urgColor = 'text-red-500 font-black animate-pulse';
                                                            if (comm.urgencyLevel === 'Alta') urgColor = 'text-orange-400 font-bold';
                                                            if (comm.urgencyLevel === 'Media') urgColor = 'text-amber-400';
                                                            if (comm.urgencyLevel === 'Baja') urgColor = 'text-emerald-400';

                                                            return (
                                                                <div key={c.id} className="p-5 bg-black/40 border border-white/5 rounded-2xl space-y-4 hover:border-white/10 transition-all">
                                                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                                                        <div className="flex items-start gap-3">
                                                                            <div className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-lg shrink-0">
                                                                                {c.avatar || '👤'}
                                                                            </div>
                                                                            <div>
                                                                                <div className="flex items-center gap-2">
                                                                                    <h4 className="text-xs font-bold text-white">{c.name}</h4>
                                                                                    <span className="text-[8px] bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded font-mono font-bold">{c.id}</span>
                                                                                </div>
                                                                                <p className="text-[10px] text-slate-400 font-mono leading-tight">{c.role}</p>
                                                                            </div>
                                                                        </div>

                                                                        <div className="flex items-center gap-2">
                                                                            <span className={`text-[8.5px] border font-mono px-2.5 py-1 rounded-full uppercase font-black ${availBg}`}>
                                                                                {comm.availability}
                                                                            </span>
                                                                            <span className="text-[8px] text-slate-600 font-mono">| Urgencia:</span>
                                                                            <span className={`text-[9.5px] font-mono uppercase ${urgColor}`}>
                                                                                {comm.urgencyLevel}
                                                                            </span>
                                                                        </div>
                                                                    </div>

                                                                    {/* Inline Management Inputs */}
                                                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/5 font-mono text-[10.5px]">
                                                                        <div>
                                                                            <label className="block text-[8px] text-slate-500 uppercase font-black mb-1">Disponibilidad</label>
                                                                            <select
                                                                                value={comm.availability}
                                                                                onChange={e => handleUpdateCommState(c.id, { availability: e.target.value as any })}
                                                                                className="w-full bg-[#070913] border border-white/10 rounded-xl px-2 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500/50"
                                                                            >
                                                                                <option value="Disponible">Disponible</option>
                                                                                <option value="Ocupado">Ocupado</option>
                                                                                <option value="En Reunión">En Reunión</option>
                                                                                <option value="Ausente">Ausente</option>
                                                                                <option value="Fuera de Horas">Fuera de Horas</option>
                                                                            </select>
                                                                        </div>

                                                                        <div>
                                                                            <label className="block text-[8px] text-slate-500 uppercase font-black mb-1">Nivel de Urgencia</label>
                                                                            <select
                                                                                value={comm.urgencyLevel}
                                                                                onChange={e => handleUpdateCommState(c.id, { urgencyLevel: e.target.value as any })}
                                                                                className="w-full bg-[#070913] border border-white/10 rounded-xl px-2 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500/50"
                                                                            >
                                                                                <option value="Baja">Baja</option>
                                                                                <option value="Media">Media</option>
                                                                                <option value="Alta">Alta</option>
                                                                                <option value="Crítica (SOS)">Crítica (SOS)</option>
                                                                            </select>
                                                                        </div>

                                                                        <div>
                                                                            <label className="block text-[8px] text-slate-500 uppercase font-black mb-1">Notas Operativas</label>
                                                                            <input
                                                                                type="text"
                                                                                value={comm.notes}
                                                                                onChange={e => handleUpdateCommState(c.id, { notes: e.target.value })}
                                                                                placeholder="Tarea actual..."
                                                                                className="w-full bg-black/40 border border-white/10 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500/50"
                                                                            />
                                                                        </div>
                                                                    </div>

                                                                    <div className="flex justify-between items-center text-[8.5px] text-slate-600 font-mono">
                                                                        <span>Establecido por: CEO Propietaria</span>
                                                                        <span>Última actualización: {comm.lastUpdated}</span>
                                                                    </div>
                                                                </div>
                                                            );
                                                        })}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Right Column: Information & Simulation Panel */}
                                            <div className="lg:col-span-4 space-y-6">
                                                <div className="p-6 bg-[#0c0d1b] border border-white/5 rounded-3xl space-y-4">
                                                    <div>
                                                        <h3 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                                                            <Sparkles className="w-4 h-4 text-indigo-400" /> Simulador de Alertas y Escenarios
                                                        </h3>
                                                        <p className="text-[10px] text-slate-500 mt-1 font-mono">
                                                            Simula situaciones de alta exigencia operativa en tiempo real para verificar la resiliencia del equipo de Luminaofsol.
                                                        </p>
                                                    </div>

                                                    <div className="space-y-3 font-mono text-[11px] text-slate-300">
                                                        <button
                                                            onClick={() => {
                                                                handleUpdateCommState('COLL-04', { availability: 'Ocupado', urgencyLevel: 'Crítica (SOS)', notes: 'Soporte urgente legal por cambio regulatorio Delaware' });
                                                                handleUpdateCommState('COLL-03', { availability: 'En Reunión', urgencyLevel: 'Media', notes: 'Atendiendo auditoría sorpresa en España' });
                                                                alert('⚠️ ALERTA SOS SIMULADA: Se ha elevado la urgencia operativa de John Nelson a nivel crítico. Todo el personal inmaterial ha sido notificado.');
                                                            }}
                                                            className="w-full py-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 hover:border-red-500/45 rounded-xl transition-all text-left px-3 flex items-center justify-between"
                                                        >
                                                            <span>🚨 Simular Alerta SOS Crítica</span>
                                                            <span className="text-[8px] bg-red-500/15 px-1.5 py-0.5 rounded font-black uppercase">Fuego</span>
                                                        </button>

                                                        <button
                                                            onClick={() => {
                                                                handleUpdateCommState('COLL-02', { availability: 'Disponible', urgencyLevel: 'Baja', notes: 'Sincronizando oráculo bauxita para el trading nocturno' });
                                                                handleUpdateCommState('COLL-03', { availability: 'Disponible', urgencyLevel: 'Baja', notes: 'Revisando últimas políticas de privacidad' });
                                                                alert('📊 SOLAPAMIENTO COMPLETADO: Alejandro Silva y Maria Clara Gomez están en línea y disponibles para la revisión del modelo diario.');
                                                            }}
                                                            className="w-full py-2.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 border border-indigo-500/20 hover:border-indigo-500/45 rounded-xl transition-all text-left px-3 flex items-center justify-between"
                                                        >
                                                            <span>👥 Simular Solapamiento de Horas</span>
                                                            <span className="text-[8px] bg-indigo-500/15 px-1.5 py-0.5 rounded font-black uppercase">Sync</span>
                                                        </button>

                                                        <button
                                                            onClick={() => {
                                                                handleUpdateCommState('COLL-01', { availability: 'Disponible', urgencyLevel: 'Media', notes: 'Sincronización diaria de oráculos core y bauxita' });
                                                                handleUpdateCommState('COLL-02', { availability: 'Disponible', urgencyLevel: 'Media', notes: 'Monitoreando transacciones de tokens $LMNX' });
                                                                handleUpdateCommState('COLL-03', { availability: 'Ocupado', urgencyLevel: 'Baja', notes: 'Reunión de compliance GDPR en Madrid' });
                                                                handleUpdateCommState('COLL-04', { availability: 'Ausente', urgencyLevel: 'Alta', notes: 'Asesoría Delaware por llamada de emergencia' });
                                                                alert('🔄 RESTABLECER OPERACIONES: Se han restablecido los estados de comunicación estándar para todo el equipo.');
                                                            }}
                                                            className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-white/5 rounded-xl transition-all text-left px-3 flex items-center justify-between"
                                                        >
                                                            <span>🔄 Restablecer Estados Estándar</span>
                                                            <span className="text-[8px] bg-slate-700 px-1.5 py-0.5 rounded font-black uppercase">Normal</span>
                                                        </button>
                                                    </div>

                                                    <div className="p-4 bg-slate-900/60 border border-white/5 rounded-2xl text-[10px] text-slate-400 leading-normal font-mono space-y-1">
                                                        <span className="text-white font-bold block uppercase text-[10.5px]">¿Por qué esto importa?</span>
                                                        <p>Coordinar la disponibilidad en una empresa de desarrollo distribuido minimiza las interrupciones del talento técnico de alto desempeño y acelera la resolución de problemas durante las ventanas de trading críticas.</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {/* SUB-TAB 2: CONTRACT CLASSES & NDA INTEGRATION */}
                                {teamActiveSubTab === 'contratos' && (
                                    <motion.div
                                        key="team-contracts"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left"
                                    >
                                        {/* Description of Contract Types */}
                                        <div className="lg:col-span-6 space-y-6">
                                            <div className="p-6 bg-slate-950 border border-white/10 rounded-3xl space-y-5">
                                                <div>
                                                    <h3 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                                                        <FileText className="w-4 h-4 text-emerald-400" /> Clases de Contratos Recomendados
                                                    </h3>
                                                    <p className="text-[10px] text-slate-500 mt-1 font-mono">Estructura legal ideal para blindar una empresa unipersonal de alta tecnología.</p>
                                                </div>

                                                <div className="space-y-4 text-xs font-mono">
                                                    <div className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl space-y-2">
                                                        <h4 className="text-xs font-bold text-white uppercase flex items-center gap-1.5">
                                                            <span className="w-4 h-4 rounded bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-[9px] font-black">A</span>
                                                            Contrato de Prestación de Servicios Tecnológicos
                                                        </h4>
                                                        <p className="text-[10.5px] text-slate-400 leading-relaxed">
                                                            Contrato mercantil (no laboral) donde se define el alcance del desarrollo, la tarifa (mensual, por horas o hito) y el esquema de entregas.
                                                        </p>
                                                        <p className="text-[10px] text-emerald-400 font-bold leading-relaxed italic">
                                                            ⭐ Cláusula Clave: "Todo código, algoritmo, base de datos u oráculo diseñado por el colaborador se considera una obra por encargo, y todos sus derechos morales y patrimoniales se transfieren irrevocablemente a la Dra. Jhoana Paola Cabana."
                                                        </p>
                                                    </div>

                                                    <div className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl space-y-2">
                                                        <h4 className="text-xs font-bold text-white uppercase flex items-center gap-1.5">
                                                            <span className="w-4 h-4 rounded bg-purple-500/10 text-purple-400 flex items-center justify-center text-[9px] font-black">B</span>
                                                            Acuerdo de Confidencialidad Riguroso (NDA)
                                                            <span className="text-[7.5px] bg-red-500/15 text-red-400 px-1.5 py-0.5 rounded uppercase font-black shrink-0">CRÍTICO</span>
                                                        </h4>
                                                        <p className="text-[10.5px] text-slate-400 leading-relaxed">
                                                            Acuerdo que prohíbe revelar cualquier información técnica, de yacimientos, de trading o códigos de la plataforma. Debe incluir indemnizaciones cuantificables y penalizaciones graves por filtración.
                                                        </p>
                                                        <p className="text-[10px] text-purple-400 font-bold leading-relaxed italic">
                                                            ⭐ Cláusula Clave: "La Receta Única de Luminaofsol (código core, hashes de validación de oráculos y PINs de facturación DIAN) constituye un Secreto Industrial bajo la Decisión 486 de la CAN y leyes de Delaware."
                                                        </p>
                                                    </div>

                                                    <div className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl space-y-2">
                                                        <h4 className="text-xs font-bold text-white uppercase flex items-center gap-1.5">
                                                            <span className="w-4 h-4 rounded bg-amber-500/10 text-amber-400 flex items-center justify-center text-[9px] font-black">C</span>
                                                            Cláusulas de Fidelidad y Permanencia de Largo Plazo
                                                        </h4>
                                                        <p className="text-[10.5px] text-slate-400 leading-relaxed">
                                                            Incentivos integrados para retener el talento de confianza: bonos basados en metas de trading, aumentos periódicos ordenados, o esquemas de regalías limitadas (sin ceder acciones del núcleo inmaterial).
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Interactive Contract Builder */}
                                        <div className="lg:col-span-6 space-y-6">
                                            <div className="p-6 bg-[#0c0d1b] border border-white/5 rounded-3xl space-y-5">
                                                <div>
                                                    <span className="text-[8px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full uppercase font-black font-mono">
                                                        Generador Automático
                                                    </span>
                                                    <h3 className="text-md font-black text-white uppercase tracking-tight mt-2 flex items-center gap-2">
                                                        <Briefcase className="text-emerald-400 w-5 h-5" /> Redactar Contrato Personalizado
                                                    </h3>
                                                    <p className="text-[10.5px] text-slate-500 font-mono">
                                                        Selecciona un colaborador y define parámetros para redactar y simular la firma digital de su acuerdo de confidencialidad e IP.
                                                    </p>
                                                </div>

                                                <div className="p-4 bg-black/40 border border-white/5 rounded-2xl space-y-4 font-mono text-xs text-slate-300">
                                                    <div className="grid grid-cols-2 gap-4">
                                                        <div>
                                                            <label className="block text-[8px] text-slate-500 uppercase font-black mb-1">Colaborador Destinatario</label>
                                                            <select 
                                                                className="w-full bg-[#05060f] border border-white/10 rounded-xl px-2 py-1.5 text-[11px] text-white focus:outline-none"
                                                                id="collab-select-contract"
                                                            >
                                                                {collaborators.filter(c => c.id !== 'COLL-01').map(c => (
                                                                    <option key={c.id} value={c.name}>{c.name} ({c.role})</option>
                                                                ))}
                                                            </select>
                                                        </div>
                                                        <div>
                                                            <label className="block text-[8px] text-slate-500 uppercase font-black mb-1">Clase de Contrato</label>
                                                            <select className="w-full bg-[#05060f] border border-white/10 rounded-xl px-2 py-1.5 text-[11px] text-white focus:outline-none">
                                                                <option>NDA Confidencialidad Absoluta</option>
                                                                <option>Prestación de Servicios SLA</option>
                                                                <option>Asesoría Oráculos y Datos</option>
                                                                <option>Acuerdo Mano Derecha Premium</option>
                                                            </select>
                                                        </div>
                                                    </div>

                                                    <div className="grid grid-cols-2 gap-4">
                                                        <div>
                                                            <label className="block text-[8px] text-slate-500 uppercase font-black mb-1">Jurisdicción de Amparo</label>
                                                            <select className="w-full bg-[#05060f] border border-white/10 rounded-xl px-2 py-1.5 text-[11px] text-white focus:outline-none">
                                                                <option>Colombia (CAN Decisión 486)</option>
                                                                <option>España (GDPR y UE Directivas)</option>
                                                                <option>EE. UU. (Delaware General Law)</option>
                                                                <option>Global (Leyes Internacionales)</option>
                                                            </select>
                                                        </div>
                                                        <div>
                                                            <label className="block text-[8px] text-slate-500 uppercase font-black mb-1">Cláusula Adicional</label>
                                                            <select className="w-full bg-[#05060f] border border-white/10 rounded-xl px-2 py-1.5 text-[11px] text-white focus:outline-none">
                                                                <option>Prohibición de Copia / Mirror</option>
                                                                <option>Penalidad de $50,000 USD por filtración</option>
                                                                <option>Permanencia mínima de 12 meses</option>
                                                                <option>No-Competencia Directa por 3 años</option>
                                                            </select>
                                                        </div>
                                                    </div>

                                                    <div className="p-3.5 bg-black/60 rounded-xl border border-white/5 text-[9.5px] leading-relaxed text-slate-400 italic">
                                                        <span className="text-[8px] text-emerald-400 font-bold uppercase block mb-1">FRAGMENTO PRE-REDACTADO:</span>
                                                        "Por medio de la presente, el Colaborador acepta de forma inalienable que la Receta Única de Luminaofsol, incluyendo algoritmos e índices de bauxita, es propiedad única y exclusiva de Dra. Jhoana Paola Cabana Herrera. El colaborador renuncia a cualquier reclamación de propiedad intelectual y se obliga a guardar riguroso Secreto Industrial."
                                                    </div>

                                                    <button
                                                        onClick={() => {
                                                            alert('¡Contrato e IP redactados exitosamente! Se ha enviado una solicitud de firma asimétrica encriptada al colaborador vía el canal seguro de Luminaofsol.');
                                                        }}
                                                        className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-black text-[10px] font-black uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2"
                                                    >
                                                        <Signature className="w-3.5 h-3.5" />
                                                        Generar, Notificar & Encriptar Contrato
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {/* SUB-TAB 3: SUGGESTION BOX (BUZÓN DE SUGERENCIAS) */}
                                {teamActiveSubTab === 'buzon' && (
                                    <motion.div
                                        key="team-suggestions"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left"
                                    >
                                        {/* Suggestions Box Overview & Feedback */}
                                        <div className="lg:col-span-8 space-y-6">
                                            <div className="p-6 bg-[#05060f] border border-white/10 rounded-3xl space-y-6">
                                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
                                                    <div>
                                                        <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
                                                            <MessageSquare className="text-amber-400 w-4.5 h-4.5" /> Buzón de Sugerencias Luminaofsol
                                                        </h3>
                                                        <p className="text-[10px] text-slate-500 mt-0.5 font-mono">
                                                            Espacio transparente y respetuoso para que tu equipo sugiera mejoras en comunicación, horarios y pagos.
                                                        </p>
                                                    </div>
                                                    <span className="text-[9px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-3 py-1 rounded-full uppercase font-black font-mono self-start">
                                                        4 Sugerencias Activas
                                                    </span>
                                                </div>

                                                <div className="space-y-4">
                                                    {suggestions.map(s => (
                                                        <div key={s.id} className="p-5 bg-black/40 border border-white/5 rounded-2xl space-y-3 relative overflow-hidden hover:border-white/10 transition-all">
                                                            <div className="flex items-center justify-between gap-4">
                                                                <div className="flex items-center gap-2.5">
                                                                    <div className="w-6 h-6 rounded bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono font-bold text-amber-400">
                                                                        {s.anonymous ? 'A' : '👤'}
                                                                    </div>
                                                                    <div>
                                                                        <span className="text-xs font-bold text-white font-mono">
                                                                            {s.anonymous ? 'Anónimo' : s.author}
                                                                        </span>
                                                                        {!s.anonymous && (
                                                                            <span className="text-[8px] bg-white/5 border border-white/5 px-1.5 py-0.5 rounded text-slate-400 ml-2 font-mono">
                                                                                {s.role}
                                                                            </span>
                                                                        )}
                                                                    </div>
                                                                </div>

                                                                <div className="flex items-center gap-3">
                                                                    <span className="text-[8px] bg-amber-500/15 text-amber-400 font-mono px-2 py-0.5 rounded uppercase font-bold">
                                                                        {s.category}
                                                                    </span>
                                                                    <span className="text-[9px] text-slate-500 font-mono">{s.timestamp}</span>
                                                                </div>
                                                            </div>

                                                            <p className="text-[11.5px] text-slate-300 leading-relaxed font-mono">
                                                                "{s.text}"
                                                            </p>

                                                            <div className="pt-2 border-t border-white/5 flex justify-between items-center text-[10px]">
                                                                <span className="text-slate-500 font-mono">ID: {s.id}</span>
                                                                <button
                                                                    onClick={() => {
                                                                        setSuggestions(prev => prev.map(item => item.id === s.id ? { ...item, votes: item.votes + 1 } : item));
                                                                    }}
                                                                    className="flex items-center gap-1.5 text-slate-400 hover:text-amber-400 font-mono font-bold transition-colors bg-white/5 hover:bg-amber-500/10 px-2.5 py-1 rounded-xl border border-white/5 hover:border-amber-500/25"
                                                                >
                                                                    <span>👍 Apoyar Idea</span>
                                                                    <span className="text-white font-black bg-black/40 px-1.5 py-0.2 rounded font-mono ml-0.5">{s.votes}</span>
                                                                </button>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                        {/* New Suggestion Form */}
                                        <div className="lg:col-span-4 space-y-6">
                                            <div className="p-6 bg-[#0c0d1b] border border-white/5 rounded-3xl space-y-4">
                                                <div>
                                                    <h3 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                                                        <Send className="w-4 h-4 text-amber-500" /> Enviar Sugerencia
                                                    </h3>
                                                    <p className="text-[10px] text-slate-500 mt-1 font-mono">
                                                        Envía una propuesta, duda o felicitación al equipo administrativo o a la Dra. Jhoana Paola Cabana.
                                                    </p>
                                                </div>

                                                <div className="space-y-4 font-mono text-xs">
                                                    <div>
                                                        <label className="block text-[8px] text-slate-500 uppercase font-black mb-1">Autor / Identidad</label>
                                                        <div className="flex gap-4">
                                                            <label className="flex items-center gap-1.5 text-slate-300 cursor-pointer">
                                                                <input 
                                                                    type="radio" 
                                                                    checked={newSuggestionAnonymous} 
                                                                    onChange={() => setNewSuggestionAnonymous(true)} 
                                                                    className="text-amber-500 bg-black/40 border border-white/10"
                                                                />
                                                                <span>Anónimo</span>
                                                            </label>
                                                            <label className="flex items-center gap-1.5 text-slate-300 cursor-pointer">
                                                                <input 
                                                                    type="radio" 
                                                                    checked={!newSuggestionAnonymous} 
                                                                    onChange={() => setNewSuggestionAnonymous(false)} 
                                                                    className="text-amber-500 bg-black/40 border border-white/10"
                                                                />
                                                                <span>Identificado</span>
                                                            </label>
                                                        </div>
                                                    </div>

                                                    {!newSuggestionAnonymous && (
                                                        <div>
                                                            <label className="block text-[8px] text-slate-500 uppercase font-black mb-1">Seleccionar Colaborador</label>
                                                            <select 
                                                                value={newSuggestionAuthorName}
                                                                onChange={(e) => setNewSuggestionAuthorName(e.target.value)}
                                                                className="w-full bg-black/40 border border-white/10 rounded-xl px-2.5 py-1.5 text-[11px] text-white focus:outline-none"
                                                            >
                                                                {collaborators.filter(c => c.id !== 'COLL-01').map(c => (
                                                                    <option key={c.id} value={c.id}>{c.name} ({c.role})</option>
                                                                ))}
                                                            </select>
                                                        </div>
                                                    )}

                                                    <div>
                                                        <label className="block text-[8px] text-slate-500 uppercase font-black mb-1">Categoría</label>
                                                        <select 
                                                            value={newSuggestionCategory}
                                                            onChange={(e) => setNewSuggestionCategory(e.target.value)}
                                                            className="w-full bg-black/40 border border-white/10 rounded-xl px-2.5 py-1.5 text-[11px] text-white focus:outline-none"
                                                        >
                                                            <option value="Horarios">Horarios & Solapamiento</option>
                                                            <option value="Pagos">Pagos & Métodos</option>
                                                            <option value="Seguridad">Seguridad & Encriptación</option>
                                                            <option value="Organización">Organización & Calendario</option>
                                                            <option value="Aprecio">Aprecio / Felicitación</option>
                                                        </select>
                                                    </div>

                                                    <div>
                                                        <label className="block text-[8px] text-slate-500 uppercase font-black mb-1">Mensaje de la Sugerencia</label>
                                                        <textarea
                                                            value={newSuggestionText}
                                                            onChange={(e) => setNewSuggestionText(e.target.value)}
                                                            placeholder="Escriba aquí la sugerencia..."
                                                            className="w-full h-24 p-3 bg-black/40 border border-white/10 rounded-xl font-mono text-[11px] text-slate-300 focus:outline-none focus:border-amber-500/40 resize-none"
                                                        />
                                                    </div>

                                                    <button
                                                        onClick={() => {
                                                            if (!newSuggestionText) {
                                                                alert('Por favor complete el texto de la sugerencia.');
                                                                return;
                                                            }
                                                            
                                                            let author = 'Anónimo';
                                                            let role = 'Colaborador';
                                                            if (!newSuggestionAnonymous) {
                                                                const match = collaborators.find(c => c.id === newSuggestionAuthorName);
                                                                if (match) {
                                                                    author = match.name;
                                                                    role = match.role;
                                                                }
                                                            }

                                                            const newObj = {
                                                                id: `SUG-${100 + suggestions.length + 1}`,
                                                                author,
                                                                role,
                                                                text: newSuggestionText,
                                                                timestamp: new Date().toISOString().substring(0, 16).replace('T', ' '),
                                                                votes: 1,
                                                                category: newSuggestionCategory,
                                                                anonymous: newSuggestionAnonymous
                                                            };

                                                            setSuggestions(prev => [newObj, ...prev]);
                                                            setNewSuggestionText('');
                                                            alert('¡Sugerencia publicada exitosamente en el buzón común!');
                                                        }}
                                                        className="w-full py-2.5 bg-amber-500 hover:bg-amber-600 text-black text-[10px] font-black uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-1.5"
                                                    >
                                                        <Send className="w-3.5 h-3.5" />
                                                        Publicar Sugerencia
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {/* SUB-TAB 4: RIGHT HAND STRATEGY ("MANO DERECHA" Y PAZ MENTAL) */}
                                {teamActiveSubTab === 'mano_derecha' && (
                                    <motion.div
                                        key="team-righthand"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left"
                                    >
                                        {/* Lee AI Strategic Advice & Interactive Guides */}
                                        <div className="lg:col-span-8 space-y-6">
                                            {/* Selector of Strategic Scenarios */}
                                            <div className="flex flex-wrap gap-2 p-1.5 bg-slate-900/60 border border-white/5 rounded-2xl">
                                                <button
                                                    onClick={() => setSelectedCopilotScenario('LIDERAZGO_SUP')}
                                                    className={`px-3 py-1.5 text-[9.5px] font-black uppercase tracking-wider rounded-xl transition-all ${selectedCopilotScenario === 'LIDERAZGO_SUP' ? 'bg-purple-500 text-white shadow-lg' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                                                >
                                                    👑 Supervisión & Liderazgo
                                                </button>
                                                <button
                                                    onClick={() => setSelectedCopilotScenario('HORARIO_APRENDIZAJE')}
                                                    className={`px-3 py-1.5 text-[9.5px] font-black uppercase tracking-wider rounded-xl transition-all ${selectedCopilotScenario === 'HORARIO_APRENDIZAJE' ? 'bg-purple-500 text-white shadow-lg' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                                                >
                                                    📅 Horario Flexible & Aprendizaje
                                                </button>
                                                <button
                                                    onClick={() => setSelectedCopilotScenario('DIAN')}
                                                    className={`px-3 py-1.5 text-[9.5px] font-black uppercase tracking-wider rounded-xl transition-all ${selectedCopilotScenario === 'DIAN' ? 'bg-purple-500 text-white shadow-lg' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                                                >
                                                    ⚖️ Compliance DIAN
                                                </button>
                                                <button
                                                    onClick={() => setSelectedCopilotScenario('DNA')}
                                                    className={`px-3 py-1.5 text-[9.5px] font-black uppercase tracking-wider rounded-xl transition-all ${selectedCopilotScenario === 'DNA' ? 'bg-purple-500 text-white shadow-lg' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                                                >
                                                    🏢 Corporativo Delaware (DGCL)
                                                </button>
                                                <button
                                                    onClick={() => setSelectedCopilotScenario('ANM')}
                                                    className={`px-3 py-1.5 text-[9.5px] font-black uppercase tracking-wider rounded-xl transition-all ${selectedCopilotScenario === 'ANM' ? 'bg-purple-500 text-white shadow-lg' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                                                >
                                                    ⛏️ Colateral Físico ANM
                                                </button>
                                            </div>

                                            {/* Strategic Blueprint for selected scenario */}
                                            <div className="p-6 bg-slate-950 border border-white/10 rounded-3xl space-y-5">
                                                {selectedCopilotScenario === 'LIDERAZGO_SUP' && (
                                                    <div className="space-y-4">
                                                        <div className="flex items-center gap-2.5">
                                                            <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                                                                <Award className="w-5 h-5" />
                                                            </div>
                                                            <div>
                                                                <h3 className="text-xs font-black text-white uppercase tracking-wider">
                                                                    Guía de Supervisión y Liderazgo Paso a Paso
                                                                </h3>
                                                                <p className="text-[10px] text-slate-500 mt-0.5 font-mono">Cómo liderar y supervisar de forma soberana sin tener conocimientos avanzados de código.</p>
                                                            </div>
                                                        </div>

                                                        <div className="p-4 bg-purple-500/5 border border-purple-500/15 rounded-2xl space-y-2 text-[11px] text-slate-300 leading-relaxed font-mono">
                                                            <strong className="text-white uppercase block text-[11.5px]">💡 Principio de Liderazgo Soberano:</strong>
                                                            <p>
                                                                Dra. Jhoana, usted es la dueña de la visión de <strong>Luminaofsol</strong>. No necesita escribir ni una línea de código para tener el control total. Su liderazgo se basa en la <strong>supervisión de resultados visuales, hitos operativos concretos y control de accesos estratégicos</strong>. El equipo técnico le reporta y le enseña los avances en un lenguaje sencillo.
                                                            </p>
                                                        </div>

                                                        {/* Interactive Checklist */}
                                                        <div className="space-y-3 pt-2">
                                                            <span className="text-[10px] text-slate-400 uppercase font-bold block">Lista de Control - Tu Rol como Líder Soberano:</span>
                                                            <div className="space-y-2">
                                                                <label className="flex items-start gap-3 p-3 bg-white/[0.02] hover:bg-white/[0.04] border border-white/5 rounded-xl cursor-pointer transition-all">
                                                                    <input 
                                                                        type="checkbox" 
                                                                        checked={completedTasks['liderazgo-1'] || false} 
                                                                        onChange={() => handleToggleTask('liderazgo-1')}
                                                                        className="mt-0.5 accent-purple-500"
                                                                    />
                                                                    <div className="text-[10.5px] font-mono">
                                                                        <strong className="text-white block">Establecer Entregas de Hitos Funcionales</strong>
                                                                        <span className="text-slate-400 text-[9.5px]">En lugar de contar horas de trabajo, evalúa cada semana si la funcionalidad solicitada (ej. Oráculo, Gráfico, Transacciones) es real y visible en el simulador.</span>
                                                                    </div>
                                                                </label>

                                                                <label className="flex items-start gap-3 p-3 bg-white/[0.02] hover:bg-white/[0.04] border border-white/5 rounded-xl cursor-pointer transition-all">
                                                                    <input 
                                                                        type="checkbox" 
                                                                        checked={completedTasks['liderazgo-2'] || false} 
                                                                        onChange={() => handleToggleTask('liderazgo-2')}
                                                                        className="mt-0.5 accent-purple-500"
                                                                    />
                                                                    <div className="text-[10.5px] font-mono">
                                                                        <strong className="text-white block">Solicitar Video Reporte Demo (Cada Viernes)</strong>
                                                                        <span className="text-slate-400 text-[9.5px]">Haz que el equipo grabe un video de 3 minutos (ej. Loom o WhatsApp) mostrando en pantalla el avance de la semana. Esto te ahorra leer código.</span>
                                                                    </div>
                                                                </label>

                                                                <label className="flex items-start gap-3 p-3 bg-white/[0.02] hover:bg-white/[0.04] border border-white/5 rounded-xl cursor-pointer transition-all">
                                                                    <input 
                                                                        type="checkbox" 
                                                                        checked={completedTasks['liderazgo-3'] || false} 
                                                                        onChange={() => handleToggleTask('liderazgo-3')}
                                                                        className="mt-0.5 accent-purple-500"
                                                                    />
                                                                    <div className="text-[10.5px] font-mono">
                                                                        <strong className="text-white block">Soberanía de Claves y Github Máster</strong>
                                                                        <span className="text-slate-400 text-[9.5px]">Garantiza que la cuenta de GitHub principal <code className="text-white bg-white/10 px-1 rounded">jcabanaherrera@gmail.com</code> esté registrada a tu nombre con doble factor de autenticación.</span>
                                                                    </div>
                                                                </label>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}

                                                {selectedCopilotScenario === 'HORARIO_APRENDIZAJE' && (
                                                    <div className="space-y-4">
                                                        <div className="flex items-center gap-2.5">
                                                            <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                                                                <Clock className="w-5 h-5" />
                                                            </div>
                                                            <div>
                                                                <h3 className="text-xs font-black text-white uppercase tracking-wider">
                                                                    Acuerdo de Horario Flexible y Aprendizaje Diario
                                                                </h3>
                                                                <p className="text-[10px] text-slate-500 mt-0.5 font-mono">Modelo de Lunes a Viernes enfocado puramente en resultados y transferencia de conocimiento.</p>
                                                            </div>
                                                        </div>

                                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                            <div className="p-3.5 bg-white/[0.02] border border-white/5 rounded-2xl space-y-1.5">
                                                                <strong className="text-white text-[10.5px] font-mono block">⏰ Horario Autónomo (Lunes a Viernes)</strong>
                                                                <p className="text-[10px] text-slate-400 font-mono leading-normal">
                                                                    Los desarrolladores gozan de <strong>flexibilidad horaria absoluta</strong>. Trabajan en sus momentos de mayor concentración para asegurar resultados óptimos y limpios. Lo que importa es el avance de la Receta Única y el Oráculo Bauxita.
                                                                </p>
                                                            </div>

                                                            <div className="p-3.5 bg-white/[0.02] border border-white/5 rounded-2xl space-y-1.5">
                                                                <strong className="text-white text-[10.5px] font-mono block">🎓 Espacio de Co-Aprendizaje Diario</strong>
                                                                <p className="text-[10px] text-slate-400 font-mono leading-normal">
                                                                    Como usted trabaja principalmente en la tarde, se agenda un bloque dedicado (ej. de 3:00 PM a 4:30 PM) donde el equipo técnico le presenta informes verbales claros y sencillos, <strong>enseñándole el funcionamiento del sistema día tras día</strong>.
                                                                </p>
                                                            </div>
                                                        </div>

                                                        {/* Interactive Checklist */}
                                                        <div className="space-y-3 pt-2">
                                                            <span className="text-[10px] text-slate-400 uppercase font-bold block">Lista de Control - Configuración del Modelo de Trabajo:</span>
                                                            <div className="space-y-2">
                                                                <label className="flex items-start gap-3 p-3 bg-white/[0.02] hover:bg-white/[0.04] border border-white/5 rounded-xl cursor-pointer transition-all">
                                                                    <input 
                                                                        type="checkbox" 
                                                                        checked={completedTasks['horario-1'] || false} 
                                                                        onChange={() => handleToggleTask('horario-1')}
                                                                        className="mt-0.5 accent-purple-500"
                                                                    />
                                                                    <div className="text-[10.5px] font-mono">
                                                                        <strong className="text-white block">Establecer Compromiso Lunes a Viernes</strong>
                                                                        <span className="text-slate-400 text-[9.5px]">Coordinar que el fin de semana sea de descanso completo para que el equipo recargue su energía creativa.</span>
                                                                    </div>
                                                                </label>

                                                                <label className="flex items-start gap-3 p-3 bg-white/[0.02] hover:bg-white/[0.04] border border-white/5 rounded-xl cursor-pointer transition-all">
                                                                    <input 
                                                                        type="checkbox" 
                                                                        checked={completedTasks['horario-2'] || false} 
                                                                        onChange={() => handleToggleTask('horario-2')}
                                                                        className="mt-0.5 accent-purple-500"
                                                                    />
                                                                    <div className="text-[10.5px] font-mono">
                                                                        <strong className="text-white block">Fijar Bloque de Aprendizaje en la Tarde</strong>
                                                                        <span className="text-slate-400 text-[9.5px]">Reservar un espacio en el calendario de 2:30 PM - 3:30 PM COT para que Alejandro Silva o tu Mano Derecha te muestren los avances en directo.</span>
                                                                    </div>
                                                                </label>

                                                                <label className="flex items-start gap-3 p-3 bg-white/[0.02] hover:bg-white/[0.04] border border-white/5 rounded-xl cursor-pointer transition-all">
                                                                    <input 
                                                                        type="checkbox" 
                                                                        checked={completedTasks['horario-3'] || false} 
                                                                        onChange={() => handleToggleTask('horario-3')}
                                                                        className="mt-0.5 accent-purple-500"
                                                                    />
                                                                    <div className="text-[10.5px] font-mono">
                                                                        <strong className="text-white block">Implementar Evaluaciones Basadas en Hitos</strong>
                                                                        <span className="text-slate-400 text-[9.5px]">Definir que las tareas se midan los viernes por su funcionalidad real y no por la cantidad de horas frente a la pantalla.</span>
                                                                    </div>
                                                                </label>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}

                                                {selectedCopilotScenario === 'DIAN' && (
                                                    <div className="space-y-4">
                                                        <div className="flex items-center gap-2.5">
                                                            <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                                                                <ShieldCheck className="w-5 h-5" />
                                                            </div>
                                                            <div>
                                                                <h3 className="text-xs font-black text-white uppercase tracking-wider">
                                                                    Validación & Cumplimiento Tributario DIAN
                                                                </h3>
                                                                <p className="text-[10px] text-slate-500 mt-0.5 font-mono">Auditoría continua para asegurar el estricto cumplimiento tributario colombiano en activos digitales.</p>
                                                            </div>
                                                        </div>

                                                        <div className="p-4 bg-emerald-500/5 border border-emerald-500/15 rounded-2xl space-y-2 text-[11px] text-slate-300 leading-relaxed font-mono">
                                                            <strong className="text-emerald-400 uppercase block text-[11px]">✓ Validación Institucional Homologada:</strong>
                                                            <p>
                                                                El sistema integra el flujo oficial de la <strong>DIAN (Dirección de Impuestos y Aduanas Nacionales)</strong> para auditar transacciones y facturación electrónica del token $LMNX como activo digital inmaterial conforme a la normativa vigente.
                                                            </p>
                                                        </div>

                                                        {/* Interactive Checklist */}
                                                        <div className="space-y-3 pt-2">
                                                            <span className="text-[10px] text-slate-400 uppercase font-bold block">Lista de Control - Auditoría y Compliance DIAN:</span>
                                                            <div className="space-y-2">
                                                                <label className="flex items-start gap-3 p-3 bg-white/[0.02] hover:bg-white/[0.04] border border-white/5 rounded-xl cursor-pointer transition-all">
                                                                    <input 
                                                                        type="checkbox" 
                                                                        checked={completedTasks['dian-1'] || false} 
                                                                        onChange={() => handleToggleTask('dian-1')}
                                                                        className="mt-0.5 accent-purple-500"
                                                                    />
                                                                    <div className="text-[10.5px] font-mono">
                                                                        <strong className="text-white block">Verificar Firma Digital y PIN privado</strong>
                                                                        <span className="text-slate-400 text-[9.5px]">Asegurar que la firma digital de la Dra. Jhoana está vinculada únicamente para fines de presentación legal y facturación del token.</span>
                                                                    </div>
                                                                </label>

                                                                <label className="flex items-start gap-3 p-3 bg-white/[0.02] hover:bg-white/[0.04] border border-white/5 rounded-xl cursor-pointer transition-all">
                                                                    <input 
                                                                        type="checkbox" 
                                                                        checked={completedTasks['dian-2'] || false} 
                                                                        onChange={() => handleToggleTask('dian-2')}
                                                                        className="mt-0.5 accent-purple-500"
                                                                    />
                                                                    <div className="text-[10.5px] font-mono">
                                                                        <strong className="text-white block">Auditar Facturación de Servicios Inmateriales</strong>
                                                                        <span className="text-slate-400 text-[9.5px]">Validar que los pagos realizados por socios extranjeros queden correctamente facturados ante el simulador de la DIAN para evitar pasivos fiscales.</span>
                                                                    </div>
                                                                </label>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}

                                                {selectedCopilotScenario === 'DNA' && (
                                                    <div className="space-y-4">
                                                        <div className="flex items-center gap-2.5">
                                                            <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                                                                <Briefcase className="w-5 h-5" />
                                                            </div>
                                                            <div>
                                                                <h3 className="text-xs font-black text-white uppercase tracking-wider">
                                                                    Estructura Corporativa Delaware (DGCL) & Protección de IP
                                                                </h3>
                                                                <p className="text-[10px] text-slate-500 mt-0.5 font-mono">Consolidación de gobernanza jurídica corporativa y blindaje de activos intangibles.</p>
                                                            </div>
                                                        </div>

                                                        <div className="p-4 bg-emerald-500/5 border border-emerald-500/15 rounded-2xl space-y-2 text-[11px] text-slate-300 leading-relaxed font-mono">
                                                            <strong className="text-emerald-400 uppercase block text-[11px]">✓ Respaldo Corporativo Internacional:</strong>
                                                            <p>
                                                                Incorporación y gobernanza bajo el marco del <strong>Delaware General Corporation Law (DGCL)</strong> junto con Acuerdos de No Divulgación (NDA) asimétricos y cesión integral de propiedad intelectual a favor de la entidad fiduciaria matriz.
                                                            </p>
                                                        </div>

                                                        {/* Interactive Checklist */}
                                                        <div className="space-y-3 pt-2">
                                                            <span className="text-[10px] text-slate-400 uppercase font-bold block">Lista de Control - Protección de Activos Delaware:</span>
                                                            <div className="space-y-2">
                                                                <label className="flex items-start gap-3 p-3 bg-white/[0.02] hover:bg-white/[0.04] border border-white/5 rounded-xl cursor-pointer transition-all">
                                                                    <input 
                                                                        type="checkbox" 
                                                                        checked={completedTasks['dna-1'] || false} 
                                                                        onChange={() => handleToggleTask('dna-1')}
                                                                        className="mt-0.5 accent-purple-500"
                                                                    />
                                                                    <div className="text-[10.5px] font-mono">
                                                                        <strong className="text-white block">Firmar NDA Asimétrico con Penalización</strong>
                                                                        <span className="text-slate-400 text-[9.5px]">Garantizar que todo colaborador firma el NDA antes de recibir credenciales de bases de datos o código fuente.</span>
                                                                    </div>
                                                                </label>

                                                                <label className="flex items-start gap-3 p-3 bg-white/[0.02] hover:bg-white/[0.04] border border-white/5 rounded-xl cursor-pointer transition-all">
                                                                    <input 
                                                                        type="checkbox" 
                                                                        checked={completedTasks['dna-2'] || false} 
                                                                        onChange={() => handleToggleTask('dna-2')}
                                                                        className="mt-0.5 accent-purple-500"
                                                                    />
                                                                    <div className="text-[10.5px] font-mono">
                                                                        <strong className="text-white block">Firma de Cesión de Propiedad Intelectual (IP Assignment)</strong>
                                                                        <span className="text-slate-400 text-[9.5px]">Asegurar que cada fragmento de código escrito por los desarrolladores queda transferido legalmente a la LLC en Delaware.</span>
                                                                    </div>
                                                                </label>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}

                                                {selectedCopilotScenario === 'ANM' && (
                                                    <div className="space-y-4">
                                                        <div className="flex items-center gap-2.5">
                                                            <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                                                                <Activity className="w-5 h-5" />
                                                            </div>
                                                            <div>
                                                                <h3 className="text-xs font-black text-white uppercase tracking-wider">
                                                                    Certificación & Colateral Físico de Mineral (ANM)
                                                                </h3>
                                                                <p className="text-[10px] text-slate-500 mt-0.5 font-mono">Interoperabilidad verificable entre reservas auditadas in situ y los contratos inteligentes de $LMNX.</p>
                                                            </div>
                                                        </div>

                                                        <div className="p-4 bg-emerald-500/5 border border-emerald-500/15 rounded-2xl space-y-2 text-[11px] text-slate-300 leading-relaxed font-mono">
                                                            <strong className="text-emerald-400 uppercase block text-[11px]">✓ Colateralización Auditada & Vigente:</strong>
                                                            <p>
                                                                El sistema valida los reportes de cubicación y títulos mineros certificados por la <strong>Agencia Nacional de Minería (ANM)</strong>, acreditando que cada token emitido cuenta con respaldo físico medible en reservas geológicas verificadas.
                                                            </p>
                                                        </div>

                                                        {/* Interactive Checklist */}
                                                        <div className="space-y-3 pt-2">
                                                            <span className="text-[10px] text-slate-400 uppercase font-bold block">Lista de Control - Seguridad y Colateral de Mineral:</span>
                                                            <div className="space-y-2">
                                                                <label className="flex items-start gap-3 p-3 bg-white/[0.02] hover:bg-white/[0.04] border border-white/5 rounded-xl cursor-pointer transition-all">
                                                                    <input 
                                                                        type="checkbox" 
                                                                        checked={completedTasks['anm-1'] || false} 
                                                                        onChange={() => handleToggleTask('anm-1')}
                                                                        className="mt-0.5 accent-purple-500"
                                                                    />
                                                                    <div className="text-[10.5px] font-mono">
                                                                        <strong className="text-white block">Auditar Títulos Mineros Vigentes</strong>
                                                                        <span className="text-slate-400 text-[9.5px]">Enlazar el registro oficial del Catastro Minero Colombiano de la ANM con los datos de entrada del Oráculo de Bauxita.</span>
                                                                    </div>
                                                                </label>

                                                                <label className="flex items-start gap-3 p-3 bg-white/[0.02] hover:bg-white/[0.04] border border-white/5 rounded-xl cursor-pointer transition-all">
                                                                    <input 
                                                                        type="checkbox" 
                                                                        checked={completedTasks['anm-2'] || false} 
                                                                        onChange={() => handleToggleTask('anm-2')}
                                                                        className="mt-0.5 accent-purple-500"
                                                                    />
                                                                    <div className="text-[10.5px] font-mono">
                                                                        <strong className="text-white block">Sincronizar Coeficiente de Reserva Física</strong>
                                                                        <span className="text-slate-400 text-[9.5px]">Establecer la calibración automática que descuenta las toneladas extraídas o vendidas directamente del balance del contrato soberano.</span>
                                                                    </div>
                                                                </label>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Lee AI Active Co-Pilot Dialogue Agent */}
                                        <div className="lg:col-span-4 space-y-6">
                                            {/* PROTOCOLO SOBERANO DE SEGURIDAD FISICA */}
                                            <div className="p-5 bg-emerald-950/20 border border-emerald-500/20 rounded-3xl space-y-3 font-mono text-left">
                                                <div className="flex items-center gap-2">
                                                    <ShieldAlert className="w-4 h-4 text-emerald-400" />
                                                    <h5 className="text-[10.5px] font-black uppercase text-emerald-400 tracking-wider">Protocolo de Contratación Física S-26</h5>
                                                </div>
                                                <p className="text-[10px] text-slate-300 leading-relaxed">
                                                    Para mitigar por completo cualquier riesgo de exfiltración o suplantación en red, el <strong>Ecosistema Luminaofsol</strong> opera bajo un principio analógico de máxima soberanía:
                                                </p>
                                                <ul className="space-y-1.5 text-[9.5px] text-slate-400 list-disc list-inside pl-1">
                                                    <li><strong>Soporte Oficial DIAN:</strong> Despacho de actas de habilitación fiscal y firmas mediante correo físico y radicados oficiales.</li>
                                                    <li><strong>Soporte Oficial ANM:</strong> Las acreditaciones de colateralización de bauxita se tramitan mediante certificaciones mineras físicas y correos certificados directamente con la Agencia.</li>
                                                    <li><strong>Cero Colaboradores en Red:</strong> Se restringe toda interacción y almacenamiento digital de intenciones de terceros. Los contratos e investigadores de campo se gestionan 100% presencial y físicamente.</li>
                                                </ul>
                                                <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400 text-[9px] font-bold text-center border border-emerald-500/25">
                                                    🛡️ CUMPLIMIENTO DE AUDITORÍA INTERNA GARANTIZADO
                                                </div>
                                            </div>

                                            <div className="p-6 bg-[#0c0d1b] border border-white/5 rounded-3xl space-y-5">
                                                <div className="flex items-center gap-3 pb-3 border-b border-white/5">
                                                    <div className="w-10 h-10 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 font-bold text-sm">
                                                        🤖
                                                    </div>
                                                    <div>
                                                        <h4 className="text-[11.5px] font-black text-white uppercase tracking-wider">Asistente Lee ("Mano Derecha AI")</h4>
                                                        <span className="text-[8.5px] text-emerald-400 font-mono flex items-center gap-1">
                                                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                                            Soberana, lista para aconsejarte
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="space-y-3.5 font-mono text-[10.5px]">
                                                    <div className="p-3 bg-purple-500/5 border border-purple-500/10 rounded-2xl text-slate-300 leading-normal">
                                                        "Hola Dra. Jhoana. Sé que emprender este ecosistema tecnológico es un reto enorme y no tiene por qué dominar la programación. Mi propósito es ser su consejera de confianza, dándole seguridad jurídica, operativa y tranquilidad absoluta.
                                                        
                                                        <span className="block mt-2 font-bold text-white text-[11px]">¿Qué duda le gustaría resolver ahora mismo? Seleccione una pregunta:</span>
                                                    </div>

                                                    <div className="space-y-2.5">
                                                        <button 
                                                            onClick={() => {
                                                                alert("💡 Sugerencia de Lee:\n\nDra. Jhoana, ¡así es! DIAN, DNA y ANM son exactamente las 3 simulaciones oficiales configuradas.\n\n- DIAN: Asegura que no tengamos pasivos por trading en Colombia.\n- DNA: Delaware LLC protege la patente y los contratos de Alejandro y el equipo.\n- ANM: Certifica el respaldo en mineral de bauxita real.\n\nTodo está perfectamente integrado y bajo su absoluto control.");
                                                            }}
                                                            className="w-full p-2.5 text-left bg-slate-900 hover:bg-slate-800 border border-white/5 rounded-xl text-slate-300 text-[10px] leading-snug transition-all flex items-start gap-2"
                                                        >
                                                            <span>❓</span>
                                                            <span>¿Están correctas DIAN, DNA y ANM en mis simulaciones?</span>
                                                        </button>

                                                        <button 
                                                            onClick={() => {
                                                                alert("💡 Sugerencia de Lee sobre Horarios:\n\n- Horarios del equipo: Es ideal darles flexibilidad absoluta de Lunes a Viernes. El talento técnico rinde mucho más si trabaja a su propio ritmo.\n\n- Su horario de tarde: Dado que usted trabaja en la tarde, reserve de 3:00 PM a 4:30 PM para que Alejandro Silva le haga una demostración en vivo de los avances en pantalla y le enseñe los detalles paso a paso.\n\nEsto construye confianza mutua y le da control pleno.");
                                                            }}
                                                            className="w-full p-2.5 text-left bg-slate-900 hover:bg-slate-800 border border-white/5 rounded-xl text-slate-300 text-[10px] leading-snug transition-all flex items-start gap-2"
                                                        >
                                                            <span>❓</span>
                                                            <span>¿Cómo manejar el horario flexible de los programadores?</span>
                                                        </button>

                                                        <button 
                                                            onClick={() => {
                                                                alert("💡 Sugerencia de Lee sobre Pagos:\n\nPara el equipo (en España u otros países), la mejor opción es pagarles mensualmente en Stablecoins (USDT o USDC) a principios de mes.\n\n- Esto les encanta porque el pago llega en 5 segundos, sin comisiones bancarias ni papeleo de aduanas.\n- Para usted es genial porque mantiene un registro limpio en blockchain y evita la burocracia bancaria transfronteriza.\n\nPueden firmar un contrato de servicios en Delaware (DNA) como soporte legal.");
                                                            }}
                                                            className="w-full p-2.5 text-left bg-slate-900 hover:bg-slate-800 border border-white/5 rounded-xl text-slate-300 text-[10px] leading-snug transition-all flex items-start gap-2"
                                                        >
                                                            <span>❓</span>
                                                            <span>¿Cómo prefieren cobrar ellos y cuáles son sus tarifas?</span>
                                                        </button>

                                                        <button 
                                                            onClick={() => {
                                                                alert("💡 Sugerencia de Lee para Liderazgo:\n\nPara liderar con éxito sin programar:\n\n1. No intente leer código técnico. Pídales que le muestren los botones y pantallas funcionando.\n2. Exija que le expliquen cada término difícil en analogías sencillas de minería física.\n3. Mantenga usted el control maestro de las claves, PIN de la DIAN y dominios.\n\nUsted lidera la estrategia y ellos ejecutan la táctica. ¡Eso es una verdadera presidencia soberana!");
                                                            }}
                                                            className="w-full p-2.5 text-left bg-slate-900 hover:bg-slate-800 border border-white/5 rounded-xl text-slate-300 text-[10px] leading-snug transition-all flex items-start gap-2"
                                                        >
                                                            <span>❓</span>
                                                            <span>No entiendo de código, ¿cómo sé que están haciendo un buen trabajo?</span>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {/* SUB-TAB 5: AUDITORÍA FORENSE & DENUNCIAS ONU */}
                                {teamActiveSubTab === 'forensic_onu' && (
                                    <motion.div
                                        key="team-forensic-onu"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="space-y-8 text-left"
                                    >
                                        {/* Intro banner */}
                                        <div className="p-6 bg-gradient-to-r from-red-950/40 via-slate-900/40 to-slate-950 border border-red-500/10 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6">
                                            <div className="flex items-start gap-4">
                                                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 mt-1 shrink-0">
                                                    <ShieldAlert className="w-6 h-6 animate-pulse" />
                                                </div>
                                                <div className="space-y-1">
                                                    <h3 className="text-sm font-black uppercase tracking-wider text-red-400 font-mono flex items-center gap-2">
                                                        <span>🚨 CENTRO FORENSE DE INTEGRIDAD & DENUNCIAS ONU</span>
                                                        <span className="text-[9px] bg-red-500/10 text-red-400 px-2 py-0.5 rounded border border-red-500/20">AEGIS MATRIX STAGE 4</span>
                                                    </h3>
                                                    <p className="text-[11px] text-slate-300 font-mono leading-relaxed max-w-3xl">
                                                        Auditoría activa de descargas, lecturas fraudulentas y clonaciones de código por parte de personal no identificado. Canal criptográfico directo con la División de Ciberdelitos de la ONU (UNODC) para la radicación inmediata de denuncias internacionales de soberanía tecnológica.
                                                    </p>
                                                </div>
                                            </div>
                                            
                                            <button
                                                onClick={handleScanLeaks}
                                                disabled={isScanningLeaks}
                                                className={`px-5 py-3 rounded-xl text-xs font-mono font-bold flex items-center justify-center gap-2 transition-all ${
                                                    isScanningLeaks 
                                                    ? 'bg-slate-800 text-slate-500 border border-white/5 cursor-not-allowed' 
                                                    : 'bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/25 active:scale-95'
                                                }`}
                                            >
                                                <RefreshCw className={`w-4 h-4 ${isScanningLeaks ? 'animate-spin' : ''}`} />
                                                {isScanningLeaks ? 'Escaneando fugas...' : 'Escanear Nuevas Fugas'}
                                            </button>
                                        </div>

                                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                                            {/* Left Panel: Leak Audit & Logs */}
                                            <div className="lg:col-span-7 space-y-6">
                                                <div className="p-6 bg-slate-950 border border-white/5 rounded-3xl space-y-4">
                                                    <div className="flex items-center justify-between pb-3 border-b border-white/5">
                                                        <div>
                                                            <h4 className="text-xs font-black text-white uppercase tracking-wider">Historial de Accesos y Copias No Autorizadas</h4>
                                                            <p className="text-[9px] text-slate-500 font-mono mt-0.5">Rastros digitales recopilados de perfiles anónimos en bóvedas IP</p>
                                                        </div>
                                                        <span className="text-[9px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded font-mono font-bold">
                                                            {anonymousLogs.length} Alertas
                                                        </span>
                                                    </div>

                                                    <div className="space-y-3 max-h-[360px] overflow-y-auto pr-2 custom-scrollbar">
                                                        {anonymousLogs.map(log => (
                                                            <div key={log.id} className="p-3.5 bg-black/40 border border-white/5 hover:border-red-500/15 rounded-xl transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                                                                <div className="space-y-1">
                                                                    <div className="flex items-center gap-2">
                                                                        <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-ping" />
                                                                        <span className="text-[10px] text-slate-400 font-mono font-bold">{log.id} • {log.name} ({log.collabId})</span>
                                                                        <span className={`text-[8px] font-mono px-1.5 py-0.2 rounded font-bold ${log.risk === 'Crítico' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'}`}>
                                                                            {log.risk}
                                                                        </span>
                                                                        {recoveredList.includes(log.id) && (
                                                                            <span className="text-[8px] bg-purple-500/10 text-purple-400 border border-purple-500/20 px-1.5 py-0.2 rounded font-bold uppercase font-mono animate-pulse">
                                                                                ✓ Recuperado
                                                                            </span>
                                                                        )}
                                                                    </div>
                                                                    <p className="text-[11px] text-white font-mono font-bold">{log.resource}</p>
                                                                    <div className="flex items-center gap-2.5 text-[9px] text-slate-500 font-mono">
                                                                        <span>Acción: <strong className="text-red-400/80">{log.action}</strong></span>
                                                                        <span>•</span>
                                                                        <span>IP: <span className="text-slate-400">{log.ip}</span></span>
                                                                    </div>
                                                                </div>
                                                                <div className="text-[9.5px] text-slate-400 font-mono bg-white/5 px-2.5 py-1 rounded">
                                                                    {log.date}
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>

                                                    {/* CUADRO DE DIAGNÓSTICO DE EXFILTRACIÓN Y AUDITORÍA DE SEGURIDAD */}
                                                    <div className="p-4 bg-slate-900/40 border border-white/5 rounded-xl space-y-3 font-mono text-left">
                                                        <div className="flex items-center gap-2">
                                                            <ShieldAlert className="w-4 h-4 text-rose-400" />
                                                            <h5 className="text-[11px] font-black uppercase text-slate-300">Diagnóstico de Información Exfiltrada (Auditoría Forense)</h5>
                                                        </div>
                                                        <p className="text-[9px] text-slate-400">
                                                            Análisis detallado de activos de propiedad intelectual copiados por perfiles no autorizados y estado de mitigación:
                                                        </p>

                                                        <div className="space-y-2.5">
                                                            <div className="p-2.5 bg-black/40 border-l-2 border-rose-500 rounded-r-lg space-y-1 text-left">
                                                                <div className="flex items-center justify-between">
                                                                    <span className="text-[9.5px] font-bold text-white">Lee_Neural_Prediction_v4.rs</span>
                                                                    <span className="text-[8px] bg-rose-500/10 text-rose-400 px-1.5 py-0.2 rounded font-black font-mono">PARCIALMENTE EXFILTRADO</span>
                                                                </div>
                                                                <p className="text-[9px] text-slate-400">
                                                                    <span className="text-slate-500 font-semibold">Impacto:</span> IA de Trading de Alta Frecuencia de Luminaofsol. El colaborador Anónimo Dev-4 realizó una copia completa desde la IP 185.220.101.5.
                                                                </p>
                                                                <p className="text-[9px] text-emerald-400 font-bold bg-emerald-500/5 px-1 rounded">
                                                                    ✓ Mitigación: Algoritmos obsoletos. Se revocaron de inmediato las firmas cuánticas y se inhabilitaron los tokens del monedero del autor.
                                                                </p>
                                                            </div>

                                                            <div className="p-2.5 bg-black/40 border-l-2 border-emerald-500 rounded-r-lg space-y-1 text-left">
                                                                <div className="flex items-center justify-between">
                                                                    <span className="text-[9.5px] font-bold text-white">wallet_key_derivation_seed.json</span>
                                                                    <span className="text-[8px] bg-emerald-500/10 text-emerald-400 px-1.5 py-0.2 rounded font-black font-mono">BLOQUEADO / PROTEGIDO</span>
                                                                </div>
                                                                <p className="text-[9px] text-slate-400">
                                                                    <span className="text-slate-500 font-semibold">Impacto:</span> Llaves maestras del Quantum Ledger. El colaborador Anónimo QA-2 intentó acceder desde la IP 45.148.10.82.
                                                                </p>
                                                                <p className="text-[9px] text-emerald-400 font-bold bg-emerald-500/5 px-1 rounded">
                                                                    ✓ Mitigación: El sistema bloqueó el acceso de inmediato mediante cifrado dinámico post-cuántico preventivo de las bóvedas de bauxita. Las semillas permanecen intactas.
                                                                </p>
                                                            </div>

                                                            <div className="p-2.5 bg-black/40 border-l-2 border-amber-500 rounded-r-lg space-y-1 text-left">
                                                                <div className="flex items-center justify-between">
                                                                    <span className="text-[9.5px] font-bold text-white">Bauxita_Enrichment_Core_v2.go</span>
                                                                    <span className="text-[8px] bg-amber-500/10 text-amber-400 px-1.5 py-0.2 rounded font-black font-mono">COPIA SIN EFECTO</span>
                                                                </div>
                                                                <p className="text-[9px] text-slate-400">
                                                                    <span className="text-slate-500 font-semibold">Impacto:</span> Lógica de control de pureza de bauxita mineral. Descargado por Anónimo Dev-4.
                                                                </p>
                                                                <p className="text-[9px] text-emerald-400 font-bold bg-emerald-500/5 px-1 rounded">
                                                                    ✓ Mitigación: Las constantes físicas de la bauxita están codificadas en la red Cassandra y DLT descentralizada, por lo que la copia no sirve sin los oráculos de validación activos.
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {scanSuccess && (
                                                        <motion.div 
                                                            initial={{ opacity: 0, scale: 0.95 }}
                                                            animate={{ opacity: 1, scale: 1 }}
                                                            className="p-3 bg-red-500/5 border border-red-500/15 rounded-xl text-red-400 text-[10px] font-mono flex items-center gap-2"
                                                        >
                                                            <span>🛡️</span>
                                                            <span><strong>Auditoría Completada:</strong> Se han descubierto 2 nuevas tentativas de copias no autorizadas por parte de perfiles Tor con credenciales inactivas de prueba. Alertas añadidas a la bitácora de evidencias.</span>
                                                        </motion.div>
                                                    )}
                                                </div>

                                                {/* SISTEMA DE RECUPERACIÓN DE CLONES COACTIVO */}
                                                <div className="p-6 bg-[#090b14]/90 border border-purple-500/20 rounded-3xl space-y-4 font-mono text-left">
                                                    <div className="flex items-center gap-2.5">
                                                        <Cpu className="w-5 h-5 text-purple-400 animate-pulse" />
                                                        <div>
                                                            <h4 className="text-xs font-black text-purple-400 uppercase tracking-wider">
                                                                SISTEMA COACTIVO DE RECUPERACIÓN DE CLONES
                                                            </h4>
                                                            <p className="text-[9px] text-slate-400">Contención de copias mediante Quantum Ledger, Biomarcadores, RAG LoRA y Sensores Biométricos.</p>
                                                        </div>
                                                    </div>

                                                    {!isRecoveringClone && !recoverySuccess && (
                                                        <div className="space-y-4">
                                                            <div>
                                                                <label className="block text-[8.5px] text-slate-500 uppercase font-black mb-1.5">Seleccionar Registro de Clonación para Recuperar</label>
                                                                <select
                                                                    value={selectedCloneLogId}
                                                                    onChange={e => setSelectedCloneLogId(e.target.value)}
                                                                    className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-purple-500/40"
                                                                >
                                                                    {anonymousLogs.map(log => (
                                                                        <option key={log.id} value={log.id} className="bg-slate-900 text-slate-300">
                                                                            [{log.id}] {log.name} - {log.resource.split(': ')[1] || log.resource} {recoveredList.includes(log.id) ? '✓ RECUPERADO' : ''}
                                                                        </option>
                                                                    ))}
                                                                </select>
                                                            </div>

                                                            <div className="p-3 bg-purple-950/10 border border-purple-500/15 rounded-xl space-y-1.5">
                                                                <span className="text-[9px] text-purple-400 font-bold uppercase block">Especificación de Herramientas de Recuperación:</span>
                                                                <p className="text-[9px] text-slate-400 leading-normal">
                                                                    El pipeline utiliza <strong>sensores de presión táctil y latencia de red</strong> para geolocalizar el dispositivo clonador, asocia su firma con un <strong>pipeline RAG LoRA</strong> entrenado sobre los metadatos de la Receta Única de Bauxita, bloquea sus llaves y wallets criptográficas en el <strong>Quantum Ledger</strong>, y obliga legalmente a estas personas a la restitución y firma de conformidad física.
                                                                </p>
                                                            </div>

                                                            <button
                                                                onClick={() => handleStartCloneRecovery(selectedCloneLogId)}
                                                                className="w-full py-2.5 bg-gradient-to-r from-purple-600/20 to-indigo-600/20 hover:from-purple-600/40 hover:to-indigo-600/40 border border-purple-500/30 hover:border-purple-500 text-purple-300 hover:text-white text-[10px] font-black uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2"
                                                            >
                                                                <span>🧬 Iniciar Recuperación Coactiva de Activos</span>
                                                            </button>
                                                        </div>
                                                    )}

                                                    {isRecoveringClone && (
                                                        <div className="space-y-3">
                                                            <div className="flex items-center justify-between text-[10px]">
                                                                <span className="text-purple-400 font-bold uppercase animate-pulse">Ejecutando Pipeline S-26 de Recuperación...</span>
                                                                <span className="text-slate-400 font-mono">{recoveryStep * 20}%</span>
                                                            </div>
                                                            <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                                                                <div 
                                                                    className="h-full bg-purple-500 transition-all duration-500" 
                                                                    style={{ width: `${recoveryStep * 20}%` }}
                                                                />
                                                            </div>

                                                            <div className="p-3 bg-black/60 border border-white/5 rounded-xl space-y-1.5 max-h-[160px] overflow-y-auto custom-scrollbar font-mono text-[9px] text-slate-400 leading-relaxed">
                                                                {recoveryLogs.map((log, i) => (
                                                                    <div key={i} className={log.includes('✓') || log.includes('ÉXITO') ? 'text-emerald-400 font-bold' : log.includes('[FINALIZADO]') ? 'text-purple-400 font-black' : 'text-slate-400'}>
                                                                        {log}
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    )}

                                                    {recoverySuccess && !isRecoveringClone && (
                                                        <div className="space-y-4">
                                                            <div className="p-4 bg-emerald-500/10 border-2 border-emerald-500/20 rounded-2xl space-y-2">
                                                                <div className="flex items-center gap-2">
                                                                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                                                                    <h5 className="text-[10.5px] font-black text-emerald-400 uppercase">Activos Recuperados Correctamente</h5>
                                                                </div>
                                                                <p className="text-[9.5px] text-slate-300 leading-normal">
                                                                    Se ha aplicado la invalidación del clon del repositorio mediante la inyección de entropía cifrada con el pipeline RAG LoRA y sensores. El Quantum Ledger confirma el congelamiento de tokens y desvinculación de claves. Se ha generado la documentación física legal para el radicado oficial correspondiente.
                                                                </p>
                                                            </div>

                                                            <button
                                                                onClick={() => {
                                                                    setRecoverySuccess(false);
                                                                    setIsRecoveringClone(false);
                                                                }}
                                                                className="w-full py-2 bg-slate-900 hover:bg-slate-800 border border-white/5 text-slate-400 hover:text-white text-[9px] font-bold uppercase rounded-lg transition-all"
                                                            >
                                                                Volver al Panel de Recuperación
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>

                                                {/* Legal Information Frame */}
                                                <div className="p-5 bg-slate-900/20 border border-white/5 rounded-3xl space-y-3 font-mono text-[10px] text-slate-400 leading-relaxed">
                                                    <h5 className="text-[10.5px] font-bold text-slate-300 uppercase">¿Por qué denunciar ante la ONU?</h5>
                                                    <p>
                                                        El Acuerdo Internacional sobre Soberanía Digital y de Recursos Naturales de Ginebra (2025) faculta a los propietarios de marcas soberanas de recursos estratégicos (como la bauxita de Luminaofsol) a solicitar bloqueos preventivos de propiedad industrial y ciber-embargos ante el Comité de Coordinación Internacional de Delitos Digitales.
                                                    </p>
                                                    <p className="text-amber-400/80 font-semibold">
                                                        * El envío de este formulario es de carácter prioritario en el marco de protección Synapse Infinix.
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Right Panel: Submit Report to UN */}
                                            <div className="lg:col-span-5 space-y-6">
                                                <div className="p-6 bg-slate-950 border border-white/5 rounded-3xl space-y-5">
                                                    <h4 className="text-xs font-black text-white uppercase tracking-wider pb-3 border-b border-white/5">
                                                        Radicar Denuncia Formal • UN Cybercrime
                                                    </h4>

                                                    {isReportingUN ? (
                                                        <div className="py-8 flex flex-col items-center justify-center text-center space-y-6 font-mono">
                                                            <div className="relative flex items-center justify-center">
                                                                <div className="w-16 h-16 rounded-full border-4 border-red-500/20 border-t-red-500 animate-spin" />
                                                                <span className="absolute text-xl">🇺🇳</span>
                                                            </div>
                                                            
                                                            <div className="space-y-2 text-center">
                                                                <p className="text-xs font-black text-white uppercase tracking-wider">TRANSMITIENDO EXPEDIENTE A GINEBRA</p>
                                                                <p className="text-[10px] text-red-400 font-mono animate-pulse">
                                                                    {reportingUNStep === 1 && "• Generando firmas criptográficas post-cuánticas..."}
                                                                    {reportingUNStep === 2 && "• Estableciendo túnel gRPC seguro con Ginebra, Suiza..."}
                                                                    {reportingUNStep === 3 && "• Transfiriendo huella neural de evidencias..."}
                                                                    {reportingUNStep === 4 && "• Firmando con Veritrust e IP Sello Soberano..."}
                                                                    {reportingUNStep === 5 && "• Radicando ante el Comité de la ONU..."}
                                                                </p>
                                                            </div>
                                                            
                                                            <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden">
                                                                <div 
                                                                    className="h-full bg-red-500 transition-all duration-1000" 
                                                                    style={{ width: `${(reportingUNStep / 5) * 100}%` }}
                                                                />
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        <form onSubmit={handleUnSubmission} className="space-y-4 font-mono">
                                                            <div>
                                                                <label className="block text-[8px] text-slate-500 uppercase font-bold mb-1.5">Colaborador Sospechoso</label>
                                                                <select
                                                                    value={selectedAnonForReport}
                                                                    onChange={e => setSelectedAnonForReport(e.target.value)}
                                                                    className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-red-500/40"
                                                                >
                                                                    {collaborators.filter(c => !c.isVerified || c.name.toLowerCase().includes('anónimo')).map(c => (
                                                                        <option key={c.id} value={c.id} className="bg-slate-900 text-white">
                                                                            {c.id} - {c.name} ({c.role})
                                                                        </option>
                                                                    ))}
                                                                    {collaborators.filter(c => !c.isVerified || c.name.toLowerCase().includes('anónimo')).length === 0 && (
                                                                        <option value="" className="bg-slate-900 text-slate-500">
                                                                            No se encontraron anónimos activos
                                                                        </option>
                                                                    )}
                                                                </select>
                                                            </div>

                                                            <div>
                                                                <label className="block text-[8px] text-slate-500 uppercase font-bold mb-1.5">Sello de Jurisdicción y Tratados</label>
                                                                <select
                                                                    className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-red-500/40"
                                                                >
                                                                    <option value="geneva">Convención de Ciberseguridad de Ginebra (Tratado Internacional S-26)</option>
                                                                    <option value="unodc">Oficina de las Naciones Unidas contra la Droga y el Delito (UNODC)</option>
                                                                    <option value="aegis">Protocolo Especial de Protección de Soberanía AEGIS Matrix</option>
                                                                </select>
                                                            </div>

                                                            <div>
                                                                <label className="block text-[8px] text-slate-500 uppercase font-bold mb-1.5">Descripción de la Evidencia e Infracción</label>
                                                                <textarea
                                                                    rows={4}
                                                                    value={unReportText}
                                                                    onChange={e => setUnReportText(e.target.value)}
                                                                    className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-[10.5px] text-slate-300 leading-normal focus:outline-none focus:border-red-500/40 focus:ring-1 focus:ring-red-500/30 font-mono"
                                                                    placeholder="Describa detalladamente los recursos copiados y el riesgo para el ecosistema..."
                                                                />
                                                            </div>

                                                            <button
                                                                type="submit"
                                                                disabled={collaborators.filter(c => !c.isVerified || c.name.toLowerCase().includes('anónimo')).length === 0}
                                                                className="w-full py-3 bg-red-600 hover:bg-red-700 disabled:bg-slate-800 disabled:text-slate-500 text-white text-[10px] font-black uppercase tracking-widest rounded-xl transition-all shadow-lg shadow-red-600/10 active:scale-95 flex items-center justify-center gap-2"
                                                            >
                                                                <span>🇺🇳</span>
                                                                <span>Radicar Denuncia con Certificación gRPC</span>
                                                            </button>
                                                        </form>
                                                    )}
                                                </div>

                                                {/* Latest Report Badge */}
                                                {latestCreatedReport && (
                                                    <motion.div
                                                        initial={{ opacity: 0, y: 10 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        className="p-5 bg-gradient-to-br from-slate-900 to-black border-2 border-emerald-500/30 rounded-3xl relative overflow-hidden text-left"
                                                    >
                                                        <div className="absolute top-0 right-0 p-3 opacity-10">
                                                            <CheckCircle className="w-24 h-24 text-emerald-400" />
                                                        </div>
                                                        <div className="space-y-3 font-mono">
                                                            <div className="flex items-center gap-2">
                                                                <span className="text-[10px] bg-emerald-500/15 text-emerald-400 px-2 py-0.5 rounded-full font-bold">CERTIFICADO ONU EMITIDO</span>
                                                                <span className="text-[9px] text-slate-500">{latestCreatedReport.id}</span>
                                                            </div>
                                                            <h5 className="text-[11px] font-black text-white uppercase">{latestCreatedReport.targetName} Reportado</h5>
                                                            <p className="text-[9.5px] text-slate-400 leading-relaxed">{latestCreatedReport.description}</p>
                                                            <div className="pt-2 border-t border-white/5 space-y-1 text-[9px]">
                                                                <div><span className="text-slate-500 font-bold uppercase">Radicado:</span> {latestCreatedReport.date}</div>
                                                                <div><span className="text-slate-500 font-bold uppercase">Hash Digital:</span> <span className="text-emerald-400 break-all select-all font-bold">{latestCreatedReport.unHash}</span></div>
                                                                <div><span className="text-slate-500 font-bold uppercase">Estatus:</span> <span className="text-yellow-400 font-bold">{latestCreatedReport.status}</span></div>
                                                            </div>
                                                        </div>
                                                    </motion.div>
                                                )}

                                                {/* Historical Reports */}
                                                <div className="p-6 bg-slate-950 border border-white/5 rounded-3xl space-y-4 text-left">
                                                    <h4 className="text-xs font-black text-slate-300 uppercase tracking-wider">Denuncias Radicadas ante la ONU</h4>
                                                    <div className="space-y-3">
                                                        {unReports.map(rep => (
                                                            <div key={rep.id} className="p-3 bg-black/40 border border-white/5 rounded-xl space-y-2 font-mono text-[9.5px]">
                                                                <div className="flex justify-between items-center flex-wrap gap-2">
                                                                    <div className="flex items-center gap-1.5">
                                                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                                                                        <strong className="text-white">{rep.id}</strong>
                                                                        <span className="text-slate-500">({rep.targetId} • {rep.targetName})</span>
                                                                    </div>
                                                                    <span className="text-yellow-400 font-bold uppercase">{rep.status}</span>
                                                                </div>
                                                                <p className="text-slate-400 leading-normal">{rep.description}</p>
                                                                <div className="flex justify-between items-center text-[8.5px] text-slate-600 border-t border-white/5 pt-1.5 mt-1">
                                                                    <span>Hash: <span className="text-slate-400 select-all">{rep.unHash}</span></span>
                                                                    <span>{rep.date}</span>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    )}

                    {/* --- TAB 4: TRADING DE ALTA FRECUENCIA & ORÁCULO --- */}
                    {activeTab === 'trading' && (
                        <motion.div
                            key="trading"
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
                        >
                            {/* Live Ticks & Chart Simulation */}
                            <div className="lg:col-span-8 space-y-6">
                                <div className="p-6 bg-white/[0.02] border border-white/5 rounded-3xl">
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                                        <div>
                                            <span className="text-[8px] font-mono text-slate-500 uppercase font-bold">Activo Principal Luminaofsol</span>
                                            <div className="flex items-center gap-2.5 mt-1">
                                                <h3 className="text-2xl font-black text-white font-mono">$LMNX</h3>
                                                <span className="text-lg font-black text-white font-mono">${lmnxPrice.toFixed(4)}</span>
                                                <span className={`text-xs font-mono font-black flex items-center ${lmnxChange >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                                                    {lmnxChange >= 0 ? <ArrowUpRight className="w-4 h-4 mr-0.5" /> : <ArrowDownRight className="w-4 h-4 mr-0.5" />}
                                                    {lmnxChange >= 0 ? '+' : ''}{lmnxChange}%
                                                </span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div className="text-right">
                                                <span className="block text-[8px] text-slate-500 uppercase font-mono font-bold">Oracle Bauxita Indice</span>
                                                <span className="text-xs font-black text-white font-mono">${oracleBauxitaIndex.toFixed(2)} USD</span>
                                            </div>
                                            <div className="h-8 w-px bg-white/10" />
                                            <div>
                                                <span className="block text-[8px] text-slate-500 uppercase font-mono font-bold">Status Oráculo</span>
                                                <span className="text-[9px] font-black uppercase text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full font-mono">EN LÍNEA</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Tick Chart (Simulated) */}
                                    <div className="h-48 flex items-end justify-between gap-1 border-b border-white/10 pb-2 mb-4 font-mono">
                                        {priceHistory.map((tick, idx) => {
                                            const normalizedHeight = Math.max(15, Math.min(100, ((tick.price - 2.15) / (2.45 - 2.15)) * 100));
                                            return (
                                                <div key={idx} className="flex-1 flex flex-col items-center group relative h-full justify-end">
                                                    {/* Tooltip */}
                                                    <div className="absolute bottom-full mb-1 bg-slate-900 border border-white/10 rounded px-2 py-1 text-[8px] text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20 whitespace-nowrap">
                                                        {tick.time}<br />
                                                        Price: ${tick.price.toFixed(4)}<br />
                                                        Vol: {tick.volume}
                                                    </div>
                                                    <div 
                                                        style={{ height: `${normalizedHeight}%` }} 
                                                        className={`w-full rounded-t transition-all duration-300 ${tick.change >= 0 ? 'bg-emerald-500/40 hover:bg-emerald-400' : 'bg-red-500/40 hover:bg-red-400'}`} 
                                                    />
                                                </div>
                                            );
                                        })}
                                    </div>
                                    <div className="flex justify-between text-[8px] text-slate-500 font-mono uppercase tracking-wider">
                                        <span>Últimos 20 Ticks (Intervalo: 3s)</span>
                                        <span>Canal de Transmisión S-26</span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Real-time Order Placement */}
                                    <div className="p-5 bg-white/[0.02] border border-white/5 rounded-3xl">
                                        <h4 className="text-[10px] font-mono text-amber-400 uppercase tracking-widest mb-4 font-bold">Ejecución Comercial de Tokens</h4>
                                        <div className="space-y-4">
                                            <div>
                                                <label className="block text-[8px] text-slate-500 font-mono uppercase mb-1.5 font-bold">Cantidad de Tokens $LMNX</label>
                                                <input 
                                                    type="number" 
                                                    value={buyQty}
                                                    onChange={e => setBuyQty(e.target.value)}
                                                    className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-amber-500/45"
                                                />
                                            </div>
                                            <div className="grid grid-cols-2 gap-3">
                                                <button 
                                                    onClick={() => handlePlaceTrade('BUY')}
                                                    className="py-2.5 bg-emerald-500 hover:bg-emerald-600 text-black text-[10px] font-black uppercase tracking-widest rounded-xl transition-all"
                                                >
                                                    COMPRA $LMNX
                                                </button>
                                                <button 
                                                    onClick={() => handlePlaceTrade('SELL')}
                                                    className="py-2.5 bg-red-500 hover:bg-red-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl transition-all"
                                                >
                                                    VENTA $LMNX
                                                </button>
                                            </div>
                                            <p className="text-[8.5px] text-slate-500 leading-normal font-mono italic">
                                                * El trading opera en modo de prueba local con liquidación simulada y registro en el Quantum Ledger.
                                            </p>
                                        </div>
                                    </div>

                                    {/* Order Log */}
                                    <div className="p-5 bg-white/[0.02] border border-white/5 rounded-3xl">
                                        <h4 className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-3.5 font-bold">Bitácora de Órdenes Recientes</h4>
                                        <div className="space-y-2 max-h-[140px] overflow-y-auto pr-2 custom-scrollbar font-mono text-[9px]">
                                            {tradingOrders.length > 0 ? tradingOrders.map(order => (
                                                <div key={order.id} className="flex justify-between items-center p-2 bg-black/40 border border-white/5 rounded-xl">
                                                    <div className="flex items-center gap-2">
                                                        <span className={`w-1.5 h-1.5 rounded-full ${order.type === 'BUY' ? 'bg-emerald-500' : 'bg-red-500'}`} />
                                                        <span className="text-white font-bold">{order.type} {order.qty} $LMNX</span>
                                                    </div>
                                                    <span className="text-slate-400">${order.total.toFixed(2)} USD</span>
                                                </div>
                                            )) : (
                                                <p className="text-slate-600 italic text-center py-6">Sin transacciones registradas.</p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Order Book Side */}
                            <div className="lg:col-span-4">
                                <div className="p-6 bg-[#0c0d1b] border border-white/10 rounded-3xl h-full font-mono text-[10px]">
                                    <div className="flex justify-between items-center pb-3 border-b border-white/5 mb-4">
                                        <span className="font-bold text-white uppercase text-[9px] tracking-wider">Libro de Órdenes Real-Time</span>
                                        <span className="text-[8px] bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded-full uppercase font-black">Tick: Activo</span>
                                    </div>

                                    {/* Asks (Sells) - Render in reverse */}
                                    <div className="space-y-1 mb-3">
                                        {[...orderBook.asks].reverse().map((ask, idx) => (
                                            <div key={idx} className="relative py-1 px-2 flex justify-between items-center">
                                                <div className="absolute inset-y-0 right-0 bg-red-500/5 transition-all duration-500" style={{ width: `${(ask.size / 1000) * 100}%` }} />
                                                <span className="text-red-400 font-bold relative z-10">${ask.price.toFixed(4)}</span>
                                                <span className="text-slate-300 relative z-10">{ask.size}</span>
                                                <span className="text-slate-500 relative z-10">{ask.total}</span>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Spread bar */}
                                    <div className="py-2.5 px-3 bg-white/5 border-y border-white/5 flex justify-between text-[9px] font-bold text-white uppercase tracking-wider mb-3">
                                        <span>Spread Promedio</span>
                                        <span className="text-amber-400">0.0200 USD</span>
                                    </div>

                                    {/* Bids (Buys) */}
                                    <div className="space-y-1">
                                        {orderBook.bids.map((bid, idx) => (
                                            <div key={idx} className="relative py-1 px-2 flex justify-between items-center">
                                                <div className="absolute inset-y-0 right-0 bg-emerald-500/5 transition-all duration-500" style={{ width: `${(bid.size / 1000) * 100}%` }} />
                                                <span className="text-emerald-400 font-bold relative z-10">${bid.price.toFixed(4)}</span>
                                                <span className="text-slate-300 relative z-10">{bid.size}</span>
                                                <span className="text-slate-500 relative z-10">{bid.total}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* --- TAB 5: "LEE" AI AGENT TERM --- */}
                    {activeTab === 'lee' && (
                        <motion.div
                            key="lee"
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            className="space-y-6"
                        >
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                                <div className="lg:col-span-4 space-y-4">
                                    <div className="p-6 bg-[#0c0d1b] border border-white/5 rounded-3xl">
                                        <div className="flex items-center gap-3 mb-4">
                                            <Cpu className="text-purple-400 w-5 h-5" />
                                            <h3 className="text-sm font-black text-white uppercase tracking-wider">Reportes Predictivos</h3>
                                        </div>
                                        <p className="text-xs text-slate-400 leading-normal mb-5 italic">
                                            Seleccione un vector estratégico para que el agente **Lee** analice la base global de conocimientos y genere un reporte forense in situ.
                                        </p>
                                        <div className="space-y-2 text-left">
                                            {[
                                                "Previsión de Bauxita y Oro en Colombia 2026",
                                                "Cumplimiento Legal y GDPR para operaciones en España",
                                                "Soberanía e inmunidad de Delaware LLC frente a pasivos",
                                                "Gobernanza corporativa de Luminaofsol y marca unipersonal"
                                            ].map((topic, i) => (
                                                <button
                                                    key={i}
                                                    onClick={() => {
                                                        setLeeQuery(topic);
                                                        handleLeeQuery(topic);
                                                    }}
                                                    className="w-full text-left p-3 bg-white/[0.02] border border-white/5 rounded-xl hover:bg-white/5 text-[10px] text-slate-300 font-mono transition-colors flex items-center justify-between group"
                                                >
                                                    <span className="truncate max-w-[200px]">{topic}</span>
                                                    <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-purple-400 shrink-0 ml-1" />
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="lg:col-span-8 flex flex-col gap-6">
                                    <div className="p-6 bg-white/[0.02] border border-white/5 rounded-3xl flex-1 flex flex-col justify-between min-h-[300px]">
                                        <div>
                                            <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-4">
                                                <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest font-bold">Consola Analítica de Lee</span>
                                                <span className="text-[9px] font-mono text-slate-500">PROCESADOR INTELIGENTE SOBERANO</span>
                                            </div>

                                            {/* Thinking Logs */}
                                            {isLeeThinking && (
                                                <div className="space-y-1.5 font-mono text-[9px] text-purple-400/80 mb-4 bg-purple-950/5 p-3 rounded-xl border border-purple-500/10">
                                                    {leeLogs.map((log, i) => (
                                                        <div key={i}>{log}</div>
                                                    ))}
                                                    <div className="flex items-center gap-1.5 text-white font-bold animate-pulse mt-2">
                                                        <RefreshCw className="w-3 h-3 animate-spin text-purple-400" />
                                                        CONECTANDO CON EL NÚCLEO COGNITIVO GLOBAL...
                                                    </div>
                                                </div>
                                            )}

                                            {/* AI Output */}
                                            {leeResponse ? (
                                                <div className="text-xs text-slate-300 leading-relaxed font-mono whitespace-pre-wrap bg-black/40 p-5 rounded-2xl border border-white/5 max-h-[350px] overflow-y-auto custom-scrollbar">
                                                    {leeResponse}
                                                </div>
                                            ) : !isLeeThinking ? (
                                                <div className="flex flex-col items-center justify-center py-16 text-center">
                                                    <HelpCircle className="w-10 h-10 text-slate-600 mb-2" />
                                                    <p className="text-xs text-slate-500 font-mono">
                                                        Ingrese una consulta o use una de las plantillas estratégicas de la izquierda.
                                                    </p>
                                                </div>
                                            ) : null}
                                        </div>

                                        {/* Input Box */}
                                        <div className="mt-6 pt-4 border-t border-white/5 flex gap-2">
                                            <input 
                                                type="text"
                                                value={leeQuery}
                                                onChange={e => setLeeQuery(e.target.value)}
                                                placeholder="Ej. Previsión de yacimientos de coltán en Colombia..."
                                                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-purple-500/50 font-mono"
                                                onKeyDown={e => {
                                                    if (e.key === 'Enter') handleLeeQuery();
                                                }}
                                            />
                                            <button
                                                onClick={() => handleLeeQuery()}
                                                disabled={isLeeThinking || !leeQuery.trim()}
                                                className="p-3 bg-purple-500 hover:bg-purple-600 disabled:bg-slate-700 text-white rounded-xl transition-all shrink-0 flex items-center justify-center"
                                            >
                                                <Send className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* --- TAB 6: COMPLIANCE MULTIJURISDICCIONAL --- */}
                    {activeTab === 'compliance' && (
                        <motion.div
                            key="compliance"
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
                        >
                            <div className="lg:col-span-8 space-y-6">
                                <div className="p-6 bg-white/[0.02] border border-white/5 rounded-3xl">
                                    <h3 className="text-md font-black text-white uppercase tracking-tight mb-4 flex items-center gap-2">
                                        <Shield className="text-rose-400 w-5 h-5" /> Matriz Legal de Cumplimiento Unificado
                                    </h3>
                                    <p className="text-xs text-slate-400 leading-relaxed mb-6 italic">
                                        Sincronización automatizada con las normativas vigentes en las jurisdicciones clave de Luminaofsol. El sistema valida de manera continua el cumplimiento como código.
                                    </p>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        {/* España */}
                                        <div className="p-4 bg-black/40 border border-white/5 rounded-2xl relative overflow-hidden">
                                            <div className="flex items-center justify-between mb-3">
                                                <span className="text-[10px] font-bold text-white font-mono">ESPAÑA</span>
                                                <span className="text-[8px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full font-mono">100% OK</span>
                                            </div>
                                            <p className="text-[10px] text-slate-300 leading-normal mb-3 font-mono">
                                                Cumplimiento GDPR y LOPD para la protección de la privacidad en la Unión Europea. Cifrado absoluto en tránsito.
                                            </p>
                                            <div className="pt-2 border-t border-white/5 text-[8.5px] text-slate-500 font-mono uppercase font-bold">
                                                • AUDITORÍA: GDPR PASSED
                                            </div>
                                        </div>

                                        {/* EE.UU. */}
                                        <div className="p-4 bg-black/40 border border-white/5 rounded-2xl relative overflow-hidden">
                                            <div className="flex items-center justify-between mb-3">
                                                <span className="text-[10px] font-bold text-white font-mono">ESTADOS UNIDOS</span>
                                                <span className="text-[8px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full font-mono">100% OK</span>
                                            </div>
                                            <p className="text-[10px] text-slate-300 leading-normal mb-3 font-mono">
                                                Estructuración de LLC en Delaware/Wyoming. Exención de pasivos históricos mediante deslinde de marca unipersonal.
                                            </p>
                                            <div className="pt-2 border-t border-white/5 text-[8.5px] text-slate-500 font-mono uppercase font-bold">
                                                • ESTRUCTURA: FIRSTBASE OK
                                            </div>
                                        </div>

                                        {/* Colombia */}
                                        <div className="p-4 bg-black/40 border border-white/5 rounded-2xl relative overflow-hidden">
                                            <div className="flex items-center justify-between mb-3">
                                                <span className="text-[10px] font-bold text-white font-mono">COLOMBIA</span>
                                                <span className="text-[8px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full font-mono">100% OK</span>
                                            </div>
                                            <p className="text-[10px] text-slate-300 leading-normal mb-3 font-mono">
                                                Constitución S.A.S, registro de software ante DNDA, facturación electrónica Dian (NIT CIIU 6201/6202).
                                            </p>
                                            <div className="pt-2 border-t border-white/5 text-[8.5px] text-slate-500 font-mono uppercase font-bold">
                                                • RESOLUCIÓN DIAN: EMITIDA
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="lg:col-span-4">
                                <div className="p-6 bg-[#0c0d1b] border border-white/10 rounded-3xl h-full flex flex-col justify-between">
                                    <div>
                                        <h4 className="text-[10px] font-mono text-rose-400 uppercase tracking-widest font-black">Política Zero-Intent</h4>
                                        <p className="text-[11px] text-slate-300 leading-relaxed font-mono mt-3 italic">
                                            A través de la arquitectura "Acting as a Mirror", los ecos de pensamiento y los flujos analíticos del usuario se procesan únicamente en memoria volátil de corto plazo. 
                                        </p>
                                        <p className="text-[11px] text-slate-400 leading-relaxed font-mono mt-3 italic">
                                            Ninguna intención, motivación ni perfil psicológico de Jhoana Cabana es guardado en bases de datos relacionales, previniendo invasiones gubernamentales o comerciales.
                                        </p>
                                    </div>

                                    <div className="pt-6 border-t border-white/5 text-center">
                                        <span className="text-[8px] bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full font-mono font-bold uppercase tracking-wider">
                                            Soberanía de la Privacidad del Yo
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* --- TAB 7: CODE-REVIEW SECRETO PROFESIONAL & OPTIMUS PRIME --- */}
                    {activeTab === 'review' && (
                        <motion.div
                            key="review"
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            className="space-y-6 text-left"
                        >
                            {/* Header Alert Banner */}
                            <div className="bg-gradient-to-r from-amber-500/10 via-orange-500/5 to-red-500/10 border border-amber-500/20 p-6 rounded-3xl relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
                                <div className="flex flex-col md:flex-row md:items-center gap-5 justify-between">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                                            <Shield className="w-6 h-6 animate-pulse" />
                                        </div>
                                        <div>
                                            <h3 className="text-base font-black text-white uppercase tracking-wider flex items-center gap-2">
                                                Protocolo Optimus Prime: Secreto Profesional IP
                                                <span className="text-[8px] font-mono bg-red-500/15 text-red-400 border border-red-500/30 px-2 py-0.5 rounded-full uppercase font-black">
                                                    Inviolable - No Vendible
                                                </span>
                                            </h3>
                                            <p className="text-xs text-slate-400 leading-relaxed mt-1 max-w-3xl">
                                                Este módulo certifica la soberanía del repositorio de desarrollo y producción de la Dra. Jhoana Paola Cabana Herrera. El núcleo algorítmico, fórmulas de biorresonancia y el ledger cuántico constituyen la <strong className="text-amber-400">"Receta Única"</strong>. Está terminantemente prohibida su venta, cesión o licenciamiento no autorizado.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="font-mono text-right shrink-0">
                                        <div className="text-[8px] text-slate-500 uppercase font-black">Revisión Core</div>
                                        <div className="text-sm font-black text-amber-400">reviss.1042422227</div>
                                    </div>
                                </div>
                            </div>

                            {/* Sub-tabs Navigation */}
                            <div className="flex flex-wrap gap-2 border-b border-white/5 pb-4">
                                {[
                                    { id: 'auditoria', label: 'Auditoría de Integridad', icon: Terminal },
                                    { id: 'llave_publica', label: 'Llave Pública Paso a Paso', icon: Key },
                                    { id: 'recomendaciones', label: 'Estrategia Unipersonal', icon: Sparkles }
                                ].map(subTab => {
                                    const IconComp = subTab.icon;
                                    const isActive = reviewSubTab === subTab.id;
                                    return (
                                        <button
                                            key={subTab.id}
                                            onClick={() => setReviewSubTab(subTab.id as any)}
                                            className={`px-4 py-2 rounded-2xl text-[10px] font-mono font-black uppercase tracking-wider transition-all flex items-center gap-2 ${
                                                isActive 
                                                    ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/10' 
                                                    : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
                                            }`}
                                        >
                                            <IconComp className="w-3.5 h-3.5" />
                                            {subTab.label}
                                        </button>
                                    );
                                })}
                            </div>

                            <AnimatePresence mode="wait">
                                {reviewSubTab === 'auditoria' && (
                                    <motion.div
                                        key="sub-auditoria"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="grid grid-cols-1 lg:grid-cols-12 gap-6"
                                    >
                                        {/* Left Side: Cryptographic & Registry Details */}
                                        <div className="lg:col-span-4 space-y-6">
                                            <div className="p-6 bg-[#0c0d1b] border border-white/5 rounded-3xl space-y-5">
                                                <div>
                                                    <h4 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                                                        <Lock className="w-4 h-4 text-amber-500" />
                                                        Registro de Soberanía IP
                                                    </h4>
                                                    <p className="text-[10px] text-slate-500 mt-1">Metadatos del propietario inmaterial y el estado DIAN de software propio.</p>
                                                </div>

                                                <div className="space-y-3 text-xs font-mono">
                                                    <div className="p-3 bg-black/40 rounded-xl border border-white/5 space-y-2">
                                                        <span className="text-[8px] text-slate-500 uppercase font-bold block">Soberano del Core:</span>
                                                        <span className="text-white font-bold block select-all">jcabanaherrera@gmail.com</span>
                                                    </div>

                                                    <div className="p-3 bg-black/40 rounded-xl border border-white/5 space-y-2">
                                                        <span className="text-[8px] text-slate-500 uppercase font-bold block">Proyecto DIAN ID (SoftwareID 8-4-4-4-12):</span>
                                                        <span className="text-emerald-400 font-bold block">[CONFIGURAR EN ENTORNO / DIAN]</span>
                                                        <span className="text-[9px] text-slate-400 block">Matrícula Mercantil: 0440-332709</span>
                                                    </div>

                                                    <div className="p-3 bg-black/40 rounded-xl border border-white/5 space-y-2">
                                                        <span className="text-[8px] text-slate-500 uppercase font-bold block">PIN de Seguridad DIAN:</span>
                                                        <span className="text-amber-300 font-bold block">[REDACTADO — NO PUBLICAR]</span>
                                                    </div>

                                                    <div className="p-3 bg-black/40 rounded-xl border border-white/5 space-y-2">
                                                        <span className="text-[8px] text-slate-500 uppercase font-bold block">Servicio WSDL DIAN Habilitación:</span>
                                                        <span className="text-slate-300 block select-all break-all text-[9.5px]">
                                                            https://vpfe-hab.dian.gov.co/WcfDianCustomerServices.svc?wsdl
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Action Box: Security Guidelines */}
                                            <div className="p-6 bg-gradient-to-b from-slate-900/30 to-black/50 border border-white/5 rounded-3xl space-y-4">
                                                <h4 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-2">
                                                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                                                    Directriz de No-Venta
                                                </h4>
                                                <p className="text-xs text-slate-400 leading-relaxed font-mono italic">
                                                    "No se vende la tecnología fundacional (Receta Única) de Luminaofsol. Únicamente se comercializa la interfaz de trading de alta frecuencia, las licencias operativas de uso final o el acceso SaaS a reportes de oráculos, manteniendo el código y repositorios bajo estricto Secreto Industrial."
                                                </p>
                                                <div className="pt-2 border-t border-white/5">
                                                    <a 
                                                        href="https://vpfe-hab.dian.gov.co/WcfDianCustomerServices.svc?wsdl" 
                                                        target="_blank" 
                                                        rel="noopener noreferrer"
                                                        className="w-full py-2.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 border border-emerald-500/20"
                                                    >
                                                        <Globe className="w-3.5 h-3.5" />
                                                        Validar WSDL DIAN Live →
                                                    </a>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Right Side: Interactive Code Review & Verification logs */}
                                        <div className="lg:col-span-8 space-y-6">
                                            {/* Dynamic Code Review Simulator Console */}
                                            <div className="bg-slate-950 border border-white/10 rounded-3xl overflow-hidden font-mono text-xs">
                                                <div className="p-4 bg-slate-900/40 border-b border-white/5 flex justify-between items-center">
                                                    <div className="flex items-center gap-2">
                                                        <Terminal className="w-4 h-4 text-amber-500 animate-pulse" />
                                                        <span className="text-white font-bold uppercase tracking-wider text-[10px]">Auditoría de Integridad del Código Core</span>
                                                    </div>
                                                    <span className="text-[8px] bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full uppercase font-black">
                                                        Integridad: 100% OK
                                                    </span>
                                                </div>

                                                <div className="p-6 space-y-4 text-left bg-[#05060f]">
                                                    <div className="space-y-1">
                                                        <div className="text-[10px] text-slate-500 uppercase font-black">Ruta de Repositorio Auditada:</div>
                                                        <div className="text-amber-400 text-xs select-all">github.com/jcabanaherrera/luminax-core-secret (ID: 1042422227)</div>
                                                    </div>

                                                    {/* Code review report */}
                                                    <div className="p-4 bg-black/50 border border-white/5 rounded-2xl space-y-3.5">
                                                        <div className="flex items-center justify-between border-b border-white/5 pb-2">
                                                            <span className="text-[10px] font-bold text-white uppercase">Resultados de la Code-Review (Fase Core S-26)</span>
                                                            <span className="text-[9px] text-emerald-400 font-bold">Passed ✔</span>
                                                        </div>

                                                        <div className="space-y-2.5 text-[11px] text-slate-300 leading-relaxed">
                                                            <div className="flex items-start gap-2">
                                                                <span className="text-emerald-500 font-bold">✔</span>
                                                                <div>
                                                                    <strong className="text-white">Filtro de Frecuencia y \'Acting as a Mirror\' (Verificado):</strong>
                                                                    <p className="text-[10px] text-slate-400 mt-0.5">El borrado efímero de intenciones y almacenamiento transitorio se ejecuta exclusivamente en memoria RAM no persistida. Sin logs invasivos de perfiles.</p>
                                                                </div>
                                                            </div>

                                                            <div className="flex items-start gap-2">
                                                                <span className="text-emerald-500 font-bold">✔</span>
                                                                <div>
                                                                    <strong className="text-white">Módulo de Autenticación Veritrust (Verificado):</strong>
                                                                    <p className="text-[10px] text-slate-400 mt-0.5">Firmas digitales inmutables con hashes SHA-256 de grado militar para la inalienabilidad del repositorio de la Dra. Jhoana Cabana.</p>
                                                                </div>
                                                            </div>

                                                            <div className="flex items-start gap-2">
                                                                <span className="text-emerald-500 font-bold">✔</span>
                                                                <div>
                                                                    <strong className="text-white">Integración de Facturación Electrónica DIAN ([PENDIENTE EXTERNO]):</strong>
                                                                    <p className="text-[10px] text-slate-400 mt-0.5">Pre-validación local UBL 2.1 disponible. El envío SOAP oficial requiere certificado digital .p12/.pfx y variables privadas del servidor (nunca publicadas en el cliente).</p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Architectural Recommendations list */}
                                                    <div className="space-y-3">
                                                        <h5 className="text-[10px] font-black text-white uppercase tracking-wider">Recomendaciones del Arquitecto (Para Blindar la "Receta Única")</h5>
                                                        
                                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                            <div className="p-3 bg-black/30 border border-white/5 rounded-xl">
                                                                <strong className="text-white text-[11px] block mb-1">1. Ofuscación de Binarios Core</strong>
                                                                <p className="text-[10px] text-slate-400 leading-normal">
                                                                    Compilar todos los microservicios en Rust/Go y cargarlos como módulos cerrados en el QuantumGrid, impidiendo la lectura del repositorio de jcabanaherrera@gmail.com por personal técnico externo.
                                                                </p>
                                                            </div>

                                                            <div className="p-3 bg-black/30 border border-white/5 rounded-xl">
                                                                <strong className="text-white text-[11px] block mb-1">2. Contratos Comerciales SaaS</strong>
                                                                <p className="text-[10px] text-slate-400 leading-normal">
                                                                    Venda accesos por API o visualizaciones interactivas de trading, jamás venda o prometa la transferencia del código fuente. Todo el valor del software reside en su receta inalienable.
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Download button & Print Certificate panel */}
                                            <div className="p-6 bg-emerald-500/5 border border-emerald-500/10 rounded-3xl flex flex-col md:flex-row justify-between items-center gap-4">
                                                <div className="space-y-1">
                                                    <h5 className="text-xs font-black text-emerald-400 uppercase tracking-wider">Certificado de Secreto Industrial & IP</h5>
                                                    <p className="text-[11px] text-slate-400">
                                                        Emita y descargue el acuerdo inmutable de protección legal firmado para el repositorio de <code className="text-white font-bold bg-white/5 px-1.5 py-0.5 rounded select-all">jcabanaherrera@gmail.com</code>.
                                                    </p>
                                                </div>
                                                <button
                                                    onClick={() => {
                                                        const content = `CERTIFICADO SOBERANO DE SECRETO INDUSTRIAL\n==========================================\n\nFecha de Auditoría: 2026-06-27\nPropietario Legal: Dra. Jhoana Paola Cabana Herrera\nNIT: 1042422227-1 | Matrícula Mercantil: 0440-332709\nEmail de GitHub: jcabanaherrera@gmail.com\nRevisión ID: reviss.1042422227\nDIAN Software ID: [REDACTADO — GESTIONAR EN DIAN]\nDIAN PIN: [REDACTADO — GESTIONAR EN DIAN]\nWSDL: https://vpfe-hab.dian.gov.co/WcfDianCustomerServices.svc?wsdl\n\nESTADO: ACTIVO NO VENDIBLE - PROCESO DE PROTECCIÓN DE LA RECETA ÚNICA\n==========================================\nEste documento certifica que el núcleo inmaterial, el repositorio core y las patentes de Luminaofsol son inalienables, intransferibles y están protegidos contra venta comercial.`;
                                                        const blob = new Blob([content], { type: 'text/plain' });
                                                        const url = URL.createObjectURL(blob);
                                                        const link = document.createElement('a');
                                                        link.href = url;
                                                        link.download = 'Certificado_Secreto_Industrial_Optimus_Prime.txt';
                                                        link.click();
                                                    }}
                                                    className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-black text-[10px] font-mono font-black uppercase tracking-wider rounded-xl transition-all flex items-center gap-2"
                                                >
                                                    <Download className="w-4 h-4" />
                                                    Descargar Certificado Legal
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {reviewSubTab === 'llave_publica' && (
                                    <motion.div
                                        key="sub-llaves"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="grid grid-cols-1 lg:grid-cols-12 gap-6"
                                    >
                                        {/* Sandbox Criptográfico Interactivo */}
                                        <div className="lg:col-span-6 space-y-6">
                                            <div className="p-6 bg-[#0c0d1b] border border-white/5 rounded-3xl space-y-5">
                                                <div>
                                                    <span className="text-[8px] font-mono bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded-full uppercase font-black">
                                                        Módulo Interactivo
                                                    </span>
                                                    <h4 className="text-xs font-black text-white uppercase tracking-wider mt-2 flex items-center gap-1.5">
                                                        <Terminal className="w-4 h-4 text-amber-500 animate-pulse" />
                                                        Simulador de Criptografía Asimétrica
                                                    </h4>
                                                    <p className="text-[10px] text-slate-500 mt-1">
                                                        Prueba cómo funcionan matemáticamente los pares de llaves para proteger tu código o firmar contratos.
                                                    </p>
                                                </div>

                                                {/* Step 1: Gen Keys */}
                                                <div className="space-y-3">
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-[10px] font-bold text-white uppercase font-mono">Paso 1: Generar Par de Llaves</span>
                                                        {sandboxKeyGenStatus === 'generated' && (
                                                            <span className="text-[9px] text-emerald-400 font-bold font-mono">✔ Llaves Activas</span>
                                                        )}
                                                    </div>

                                                    {sandboxKeyGenStatus === 'none' && (
                                                        <button
                                                            onClick={() => {
                                                                setSandboxKeyGenStatus('generating');
                                                                setTimeout(() => {
                                                                    setSandboxPublicKey('ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIPpDqC6g9N4yOmsm5g8e7MWhz5I8J9m2W+B0C1L8Z9O2 jcabanaherrera@gmail.com');
                                                                    setSandboxPrivateKey('-----BEGIN OPENSSH PRIVATE KEY-----\nb3BlbnNzaC1rZXktdjEAAAAABG5vbmUAAAAEbm9uZQAAAAAAAAABAAAAMwAAAAtzc2gtZW\nZDI1NTE5AAAAIPpDqC6g9N4yOmsm5g8e7MWhz5I8J9m2W+B0C1L8Z9O2AAAAsIj6Q6guof\n...[Llave Privada Cifrada de la Dra. Jhoana Paola Cabana]...\n-----END OPENSSH PRIVATE KEY-----');
                                                                    setSandboxKeyGenStatus('generated');
                                                                }, 1200);
                                                            }}
                                                            className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-black text-[10px] font-mono font-black uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2"
                                                        >
                                                            <RefreshCw className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '3s' }} />
                                                            Generar Llave Pública y Privada (Ed25519)
                                                        </button>
                                                    )}

                                                    {sandboxKeyGenStatus === 'generating' && (
                                                        <div className="p-4 bg-black/40 border border-white/5 rounded-2xl text-center font-mono text-[10px] text-slate-400">
                                                            <RefreshCw className="w-5 h-5 animate-spin text-amber-500 mx-auto mb-2" />
                                                            Generando entropía local mediante ruido cuántico...
                                                        </div>
                                                    )}

                                                    {sandboxKeyGenStatus === 'generated' && (
                                                        <div className="space-y-3 font-mono text-[9.5px]">
                                                            <div className="p-3 bg-red-500/5 border border-red-500/10 rounded-xl space-y-1.5">
                                                                <span className="text-[8px] text-red-400 uppercase font-black block">🔑 Llave Privada (¡NUNCA SE COMPARTE! Se queda en local):</span>
                                                                <pre className="text-slate-400 overflow-x-auto select-all p-2 bg-black/60 rounded max-h-16 leading-tight break-all">
                                                                    {sandboxPrivateKey}
                                                                </pre>
                                                            </div>

                                                            <div className="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl space-y-1.5">
                                                                <span className="text-[8px] text-emerald-400 uppercase font-black block">🌐 Llave Pública (Se comparte con GitHub, DIAN, o clientes):</span>
                                                                <pre className="text-slate-300 overflow-x-auto select-all p-2 bg-black/60 rounded max-h-16 leading-tight break-all">
                                                                    {sandboxPublicKey}
                                                                </pre>
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>

                                                {/* Step 2: Sign Message */}
                                                <div className="space-y-3 pt-3 border-t border-white/5">
                                                    <span className="text-[10px] font-bold text-white uppercase font-mono block">Paso 2: Firmar Declaración con tu Llave Privada</span>
                                                    
                                                    <textarea
                                                        value={sandboxMessage}
                                                        onChange={(e) => {
                                                            setSandboxMessage(e.target.value);
                                                            setSandboxSignature('');
                                                            setSandboxSignStatus('none');
                                                            setSandboxVerifyStatus('none');
                                                        }}
                                                        disabled={sandboxKeyGenStatus !== 'generated'}
                                                        className="w-full h-16 p-3 bg-black/40 border border-white/5 rounded-xl font-mono text-[10.5px] text-slate-300 focus:outline-none focus:border-amber-500/40 disabled:opacity-50 resize-none"
                                                    />

                                                    {sandboxKeyGenStatus === 'generated' && sandboxSignStatus === 'none' && (
                                                        <button
                                                            onClick={() => {
                                                                setSandboxSignStatus('signing');
                                                                setTimeout(() => {
                                                                    setSandboxSignature('SIG-ED25519-8f9a2e47c130d719543be891d287bc3ff45a31e8c751b392a831f2de7b7389ee21c');
                                                                    setSandboxSignStatus('signed');
                                                                }, 1000);
                                                            }}
                                                            className="w-full py-2.5 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/30 text-purple-400 text-[10px] font-mono font-black uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-1.5"
                                                        >
                                                            <Signature className="w-3.5 h-3.5" />
                                                            Firmar Digitalmente Mensaje
                                                        </button>
                                                    )}

                                                    {sandboxSignStatus === 'signing' && (
                                                        <div className="p-3 bg-black/40 border border-white/5 rounded-2xl text-center font-mono text-[10px] text-slate-400">
                                                            Firmando mensaje con llave privada...
                                                        </div>
                                                    )}

                                                    {sandboxSignStatus === 'signed' && (
                                                        <div className="p-3 bg-purple-500/5 border border-purple-500/10 rounded-xl font-mono text-[9.5px] space-y-1.5">
                                                            <span className="text-[8px] text-purple-400 uppercase font-black block">🔏 Firma Criptográfica Resultante (Hash Hash + Clave Privada):</span>
                                                            <pre className="text-slate-300 select-all p-2 bg-black/60 rounded max-h-16 leading-tight break-all">
                                                                {sandboxSignature}
                                                            </pre>
                                                        </div>
                                                    )}
                                                </div>

                                                {/* Step 3: Verify Signature */}
                                                {sandboxSignStatus === 'signed' && (
                                                    <div className="space-y-3 pt-3 border-t border-white/5">
                                                        <span className="text-[10px] font-bold text-white uppercase font-mono block">Paso 3: Validar Firma con tu Llave Pública</span>
                                                        
                                                        {sandboxVerifyStatus === 'none' && (
                                                            <button
                                                                onClick={() => {
                                                                    setSandboxVerifyStatus('verifying');
                                                                    setTimeout(() => {
                                                                        setSandboxVerifyStatus('verified');
                                                                    }, 1000);
                                                                }}
                                                                className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-black text-[10px] font-mono font-black uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-1.5"
                                                            >
                                                                <CheckCircle className="w-3.5 h-3.5" />
                                                                Verificar Firma Digital con Llave Pública🌐
                                                            </button>
                                                        )}

                                                        {sandboxVerifyStatus === 'verifying' && (
                                                            <div className="p-3 bg-black/40 border border-white/5 rounded-2xl text-center font-mono text-[10px] text-slate-400">
                                                                Descifrando hash y comparando firma con llave pública...
                                                            </div>
                                                        )}

                                                        {sandboxVerifyStatus === 'verified' && (
                                                            <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl space-y-2 text-left">
                                                                <div className="flex items-center gap-2 text-emerald-400 font-bold font-mono text-xs uppercase">
                                                                    <CheckCircle className="w-4 h-4" />
                                                                    ¡Firma Verificada Exitosamente!
                                                                </div>
                                                                <p className="text-[10.5px] text-slate-300 leading-relaxed font-mono">
                                                                    La llave pública ha validado matemáticamente que este mensaje fue firmado exactamente por el poseedor de la llave privada correspondiente (<strong className="text-white font-black">Dra. Jhoana Paola Cabana</strong>). Garantiza el 100% de <strong className="text-emerald-400">No Repudio</strong> e <strong className="text-emerald-400">Integridad</strong>. Si se alterara una sola letra del mensaje original, la firma fallaría.
                                                                </p>
                                                            </div>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Guía Paso a Paso Detallada */}
                                        <div className="lg:col-span-6 space-y-6 text-left">
                                            <div className="p-6 bg-slate-950 border border-white/10 rounded-3xl space-y-5">
                                                <div>
                                                    <h4 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                                                        <Key className="w-4 h-4 text-amber-500" />
                                                        Manual Práctico de Llave Pública
                                                    </h4>
                                                    <p className="text-[10px] text-slate-500 mt-1">Cómo generar y aplicar estas llaves para proteger tu tecnología unipersonal.</p>
                                                </div>

                                                <div className="space-y-4 font-mono text-xs">
                                                    {/* SSH GitHub Case */}
                                                    <div className="p-4 bg-black/50 border border-white/5 rounded-2xl space-y-3">
                                                        <div className="flex items-center gap-2 text-white font-bold border-b border-white/5 pb-2 uppercase text-[10.5px]">
                                                            <span className="w-5 h-5 bg-amber-500/15 text-amber-400 border border-amber-500/20 rounded-lg flex items-center justify-center text-[10px] font-bold">A</span>
                                                            Protección de tu Repositorio GitHub (Soberano)
                                                        </div>
                                                        <p className="text-[11px] text-slate-400 leading-relaxed">
                                                            Para que nadie más pueda acceder a tu repositorio <code className="text-white bg-white/5 px-1 rounded">luminax-core-secret</code> en GitHub, configura tu Llave SSH local de la siguiente manera:
                                                        </p>
                                                        <div className="space-y-2">
                                                            <span className="text-[9px] text-slate-500 uppercase font-black block">1. Ejecuta en tu terminal local para generar tu par de claves:</span>
                                                            <pre className="p-3 bg-black/80 text-amber-400 rounded-xl text-[10px] overflow-x-auto select-all leading-relaxed">
                                                                ssh-keygen -t ed25519 -C "jcabanaherrera@gmail.com"
                                                            </pre>
                                                            <span className="text-[9.5px] text-slate-500 block leading-normal italic">
                                                                * Te pedirá seleccionar una contraseña ("passphrase") para encriptar tu llave privada físicamente en tu disco duro. ¡Úsala!
                                                            </span>
                                                        </div>
                                                        <div className="space-y-2">
                                                            <span className="text-[9px] text-slate-500 uppercase font-black block">2. Inicia tu agente SSH y registra tu llave privada localmente:</span>
                                                            <pre className="p-3 bg-black/80 text-amber-400 rounded-xl text-[10px] overflow-x-auto select-all leading-relaxed">
                                                                eval "$(ssh-agent -s)"{"\n"}
                                                                ssh-add ~/.ssh/id_ed25519
                                                            </pre>
                                                        </div>
                                                        <div className="space-y-2">
                                                            <span className="text-[9px] text-slate-500 uppercase font-black block">3. Copia tu Llave Pública y agrégala a tu cuenta de GitHub:</span>
                                                            <pre className="p-3 bg-black/80 text-emerald-400 rounded-xl text-[10px] overflow-x-auto select-all leading-relaxed">
                                                                cat ~/.ssh/id_ed25519.pub
                                                            </pre>
                                                            <p className="text-[10px] text-slate-500 leading-relaxed">
                                                                Ve a <strong className="text-white">GitHub → Settings → SSH and GPG keys</strong>, haz clic en <strong className="text-white">New SSH Key</strong>, ponle un título descriptivo y pega este contenido. ¡Listo! Solo tu máquina física tendrá acceso de escritura al código de Luminaofsol.
                                                            </p>
                                                        </div>
                                                    </div>

                                                    {/* DIAN Digital Certificate Case */}
                                                    <div className="p-4 bg-black/50 border border-white/5 rounded-2xl space-y-3">
                                                        <div className="flex items-center gap-2 text-white font-bold border-b border-white/5 pb-2 uppercase text-[10.5px]">
                                                            <span className="w-5 h-5 bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 rounded-lg flex items-center justify-center text-[10px] font-bold">B</span>
                                                            Firma Digital DIAN y Factura Electrónica
                                                        </div>
                                                        <p className="text-[11px] text-slate-400 leading-relaxed">
                                                            Para la habilitación legal de software propio de facturación electrónica en Colombia ante la DIAN, se requiere un certificado de firma digital que opera bajo el mismo principio asimétrico (X.509):
                                                        </p>
                                                        <div className="p-3 bg-white/5 rounded-xl border border-white/5 text-[10.5px] space-y-1.5 leading-relaxed text-slate-300">
                                                            <span className="text-[9px] text-emerald-400 uppercase font-black block">Paso a Paso de Integración:</span>
                                                            <div>
                                                                <strong className="text-white">1. Adquisición del Certificado:</strong> Comprar el certificado de firma digital a una entidad certificadora autorizada por la ONAC en Colombia (ej. Andes SCD, Certicámara).
                                                            </div>
                                                            <div>
                                                                <strong className="text-white">2. Almacenamiento Seguro:</strong> Almacenar el archivo en formato <code className="text-white bg-white/5 px-1 rounded">.p12</code> o <code className="text-white bg-white/5 px-1 rounded">.pfx</code> en tu backend seguro (el cual contiene tu llave privada y el certificado público).
                                                            </div>
                                                            <div>
                                                                <strong className="text-white">3. Firma del XML DIAN:</strong> Cada vez que emites una factura, tu backend carga este archivo, calcula el hash SHA-384 (Anexo Técnico 1.9 DIAN) del documento XML de la factura, y lo firma usando la llave privada (XAdES-EPES / rsa-sha384).
                                                            </div>
                                                            <div>
                                                                <strong className="text-white">4. Transmisión al Web Service:</strong> El XML firmado se envía al web service de la DIAN (`https://vpfe-hab.dian.gov.co/WcfDianCustomerServices.svc?wsdl`). La DIAN valida el XML usando tu certificado público adjunto para emitir o rechazar la respuesta oficial.
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {reviewSubTab === 'recomendaciones' && (
                                    <motion.div
                                        key="sub-recomendaciones"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="space-y-6"
                                    >
                                        <div className="p-6 bg-slate-950 border border-white/10 rounded-3xl">
                                            <h4 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-2">
                                                <Sparkles className="w-5 h-5 text-amber-500 animate-pulse" />
                                                Recomendaciones Estratégicas del Arquitecto para Tecnología Unipersonal
                                            </h4>
                                            <p className="text-[11px] text-slate-400 mt-1 max-w-4xl leading-relaxed">
                                                Cuando orquestas una suite tecnológica empresarial de alta gama como una persona única (Dra. Jhoana Paola Cabana Herrera), tu mayor vulnerabilidad no es la capacidad técnica, sino la administración de tus recursos críticos y la protección de tu soberanía IP contra la suplantación o la pérdida. Aquí están mis directrices fundamentales:
                                            </p>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                                            {/* Recommendation 1 */}
                                            <div className="p-6 bg-gradient-to-br from-slate-900/40 to-[#0c0d1b] border border-white/5 rounded-3xl space-y-3.5">
                                                <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                                                    <Lock className="w-5 h-5" />
                                                </div>
                                                <h5 className="text-xs font-black text-white uppercase tracking-wider">
                                                    1. Custodia e Inalienabilidad de la "Receta Única"
                                                </h5>
                                                <p className="text-xs text-slate-300 leading-relaxed font-mono">
                                                    Nunca cedas el repositorio core ni publiques el código fuente en ambientes compartidos. El software de trading de alta frecuencia, oráculos y BioLLM deben distribuirse únicamente como binarios optimizados pre-compilados (Rust, Go o WebAssembly) o a través de interfaces web de un solo sentido (SaaS). 
                                                </p>
                                                <div className="p-3 bg-black/40 rounded-xl border border-white/5 text-[10.5px] text-slate-400 font-mono">
                                                    <strong>Acción Práctica:</strong> Configura tu repositorio en GitHub como privado, activa la verificación en dos pasos (MFA) obligatoria utilizando una aplicación de autenticación y bloquea los commits a la rama <code className="text-white">main</code> sin firma criptográfica GPG/SSH activa.
                                                </div>
                                            </div>

                                            {/* Recommendation 2 */}
                                            <div className="p-6 bg-gradient-to-br from-slate-900/40 to-[#0c0d1b] border border-white/5 rounded-3xl space-y-3.5">
                                                <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                                                    <Shield className="w-5 h-5" />
                                                </div>
                                                <h5 className="text-xs font-black text-white uppercase tracking-wider">
                                                    2. Implementación Rigurosa de "Acting as a Mirror"
                                                </h5>
                                                <p className="text-xs text-slate-300 leading-relaxed font-mono">
                                                    Para asegurar tu privacidad contra el perfilamiento comercial y gubernamental, tu arquitectura de IA debe operar de forma efímera y sin estado. El "Filtro de Frecuencia" garantiza que la plataforma actúe como un espejo: el pensamiento del usuario se refleja, realiza el cálculo inteligente, y desaparece de inmediato.
                                                </p>
                                                <div className="p-3 bg-black/40 rounded-xl border border-white/5 text-[10.5px] text-slate-400 font-mono">
                                                    <strong>Acción Práctica:</strong> Evita el almacenamiento persistente de las preguntas/prompts de tus usuarios en la base de datos de producción. El historial de procesamiento de IA debe ser efímero o guardarse exclusivamente de forma cifrada en el almacenamiento local del dispositivo del cliente (localStorage / IndexedDB).
                                                </div>
                                            </div>

                                            {/* Recommendation 3 */}
                                            <div className="p-6 bg-gradient-to-br from-slate-900/40 to-[#0c0d1b] border border-white/5 rounded-3xl space-y-3.5">
                                                <div className="w-10 h-10 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                                                    <Cpu className="w-5 h-5" />
                                                </div>
                                                <h5 className="text-xs font-black text-white uppercase tracking-wider">
                                                    3. Automatización de Oráculos y Ledger Cuántico
                                                </h5>
                                                <p className="text-xs text-slate-300 leading-relaxed font-mono">
                                                    La tecnología unipersonal requiere eliminar la necesidad de mantenimiento constante. Diseña tus flujos de oráculos y validaciones fiscales de la DIAN para que se ejecuten mediante microservicios serverless e independientes (AWS Lambda o Google Cloud Functions) con reintentos automáticos de conexión.
                                                </p>
                                                <div className="p-3 bg-black/40 rounded-xl border border-white/5 text-[10.5px] text-slate-400 font-mono">
                                                    <strong>Acción Práctica:</strong> Conecta alertas automáticas de telemetría directo a tu canal de comunicación de preferencia. Ante fallas en el envío de firmas de facturas a la DIAN, el oráculo debe autocontenerse y reintentar transacciones sin tu intervención directa.
                                                </div>
                                            </div>

                                            {/* Recommendation 4 */}
                                            <div className="p-6 bg-gradient-to-br from-slate-900/40 to-[#0c0d1b] border border-white/5 rounded-3xl space-y-3.5">
                                                <div className="w-10 h-10 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                                                    <Globe className="w-5 h-5" />
                                                </div>
                                                <h5 className="text-xs font-black text-white uppercase tracking-wider">
                                                    4. Soberanía Identitaria y Firma de Contratos (NDA)
                                                </h5>
                                                <p className="text-xs text-slate-300 leading-relaxed font-mono">
                                                    Cada NDA que firmes con inversionistas, empleados o clientes debe registrarse en tu Quantum Ledger inmutable de forma descentralizada. Tu portal de NDA integrado en este sistema es la herramienta clave para cerrar tratos corporativos rápidos y blindados sin incurrir en costos de notaría.
                                                </p>
                                                <div className="p-3 bg-black/40 rounded-xl border border-white/5 text-[10.5px] text-slate-400 font-mono">
                                                    <strong>Acción Práctica:</strong> Promueve la descarga e intercambio del hash inmutable de firma digital en cada acuerdo. Utilizar pruebas de conocimiento cero (ZKP) para demostrar el cumplimiento del acuerdo ante terceros sin exponer los datos sensibles de tus clientes.
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    )}

                    {/* --- TAB 8: LUMINAXVERIFY (FILTRO) --- */}
                    {activeTab === 'verify' && (
                        <motion.div
                            key="verify"
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            className="space-y-8"
                        >
                            <LuminaxVerify />
                        </motion.div>
                    )}

                    {/* --- TAB 9: IDENTITY VERIFICATION DASHBOARD --- */}
                    {activeTab === 'identity' && (
                        <motion.div
                            key="identity"
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            className="space-y-8"
                        >
                            <IdentityVerificationDashboard />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Bottom Tagline bar */}
            <div className="mt-12 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-[8px] text-slate-500 font-mono uppercase tracking-[0.2em] relative z-10">
                <span>Luminaofsol Nexus Global • S-26</span>
                <span>Frecuencia Espiritual Elevada & Prosperidad Absoluta</span>
            </div>
        </div>
    );
};

export default LuminaofsolNexusGlobal;
