export interface EnergyProject {
    id: string;
    name: string;
    location: string;
    admin: string;
    status: 'Operational' | 'Under Construction' | 'Suspended' | 'Planning' | 'Tech-Licensed';
    capacity: string;
    startDate: string;
    auditStatus: 'Verified' | 'Monitoring' | 'Alert';
    justification: string;
    recentUpdate: string;
    clauses?: string[];
    socialConflicts?: string;
    regulatoryFix?: string;
    documentationUrl?: string;
    luminaXEvidence?: {
        irregularityFound: string;
        truthDeduction: string;
        decouplingStatus: 'Protected' | 'Auditing' | 'Disconnected' | 'Exonerated' | 'Sovereign';
        exonerationClause?: string;
        virtualRole?: string;
        vibrationalCheck?: string;
    };
}

export const getEnergyProjects = async (): Promise<EnergyProject[]> => {
    return [
        {
            id: 'ep-001',
            name: 'Guajira I',
            location: 'Uribia, La Guajira',
            admin: 'Isagen',
            status: 'Operational',
            capacity: '20 MW',
            startDate: '2022',
            auditStatus: 'Verified',
            justification: 'Primer parque eólico de nueva generación en Colombia. Operativo sin mayores incidentes técnicos.',
            recentUpdate: 'Continuidad operativa verificada. Suministro constante a la red nacional desde hace 24 meses.',
            clauses: ['Mantenimiento preventivo semestral', 'Compensación ambiental en la Serranía'],
            socialConflicts: 'Mínimos. Gestión comunitaria exitosa con comunidades locales.',
            regulatoryFix: 'Cumplimiento total Resolución 2182.',
            documentationUrl: 'https://www.isagen.com.co/',
            luminaXEvidence: {
                irregularityFound: 'Ninguna crítica detectada en fase operativa.',
                truthDeduction: 'La gestión social directa es el único camino viable.',
                decouplingStatus: 'Auditing',
                exonerationClause: 'LuminaX actúa como auditor externo independiente.',
                virtualRole: 'Software de Monitoreo de Eficiencia'
            }
        },
        {
            id: 'tech-001',
            name: 'Solaris Virtual Node',
            location: 'Cloud Platform (Virtual)',
            admin: 'Solaris / LuminaOfSol SaaS',
            status: 'Tech-Licensed',
            capacity: 'Data-Sync 1GB/s',
            startDate: '2025',
            auditStatus: 'Verified',
            justification: 'Implementación puramente tecnológica. No hay presencia física ni gestión social por parte de LuminaX.',
            recentUpdate: 'Licenciamiento de software LuminaOfSol para optimización de captación solar.',
            luminaXEvidence: {
                irregularityFound: 'Ninguna. Relación estrictamente comercial de venta de software.',
                truthDeduction: 'Somos proveedores de inteligencia artificial, no operadores de campo.',
                decouplingStatus: 'Exonerated',
                exonerationClause: 'El licenciante no es responsable de la ejecución del proyecto físico.',
                virtualRole: 'SaaS / AI Engine Vendor'
            }
        },
        {
            id: 'tech-002',
            name: 'Ecovalt Monitoring Hub',
            location: 'Virtual / Remote',
            admin: 'Ecovalt / LuminaOfSol Core',
            status: 'Tech-Licensed',
            capacity: 'AI Audit Node',
            startDate: '2025',
            auditStatus: 'Monitoring',
            justification: 'Supervisión técnica delegada vía software. Separación total de pasivos operativos.',
            recentUpdate: 'Auditoría virtual de flujos energéticos activa.',
            luminaXEvidence: {
                irregularityFound: 'Interacción limitada a datos técnicos.',
                truthDeduction: 'Nuestro valor es el código y el algoritmo, no el suelo.',
                decouplingStatus: 'Exonerated',
                exonerationClause: 'LuminaX limita su alcance a la integridad de los datos digitales.',
                virtualRole: 'Quantum Data Auditor'
            }
        },
        {
            id: 'ep-002',
            name: 'Windpeshi (Legacy Issue)',
            location: 'Maicao/Uribia, La Guajira',
            admin: 'Enel Green Power',
            status: 'Suspended',
            capacity: '205 MW',
            startDate: '2023 (Suspended)',
            auditStatus: 'Alert',
            justification: 'Suspensión indefinida por bloqueos sociales recurrentes y falta de garantías en el territorio Wayuu.',
            recentUpdate: 'Enel anunció el retiro del proyecto en mayo 2023. Se busca cesión de activos o liquidación por inviabilidad social.',
            clauses: ['Cláusula de Fuerza Mayor por orden público', 'Garantía de salida anticipada'],
            socialConflicts: 'Bloqueos permanentes (más del 50% del tiempo de obra). Desacuerdos profundos con autoridades tradicionales.',
            regulatoryFix: 'Requiere nueva Ley de Consultas Previas y blindaje jurídico territorial.',
            documentationUrl: 'https://www.enel.com.co/',
            luminaXEvidence: {
                irregularityFound: 'Irregularidades graves en comunicación y falta de transparencia con clanes ancestrales.',
                truthDeduction: 'Problema legal ajeno. LuminaX no tiene vínculo con la gestión de Enel/Windpeshi.',
                decouplingStatus: 'Exonerated',
                exonerationClause: 'Exoneración total de responsabilidad por vicios en consultas previas de terceros.',
                virtualRole: 'External Auditor (Historical Analysis Only)'
            }
        },
        {
            id: 'rm-risk-001',
            name: 'Rare Mineral Precaution Analysis',
            location: 'Remote Discovery / Virtual Lab',
            admin: 'Jhoana Cabana / LuminaOfSol Ethics',
            status: 'Planning',
            capacity: 'Information Integrity Filter',
            startDate: '2026-05-14',
            auditStatus: 'Monitoring',
            justification: 'Manejo de información de minerales raros sin registros previos. Aplicación estricta del principio de precaución.',
            recentUpdate: 'Evaluación de riesgo vital y salud mental ante posibles represalias o cuestiones oscuras. Protocolo de cautela activado.',
            luminaXEvidence: {
                irregularityFound: 'No se detectan riesgos en frecuencia alta; filtrado activo de negatividad.',
                truthDeduction: 'La paz mental de la fundadora es el parámetro de seguridad primario.',
                vibrationalCheck: 'Pure Light / High Frequency',
                decouplingStatus: 'Sovereign',
                exonerationClause: 'Cualquier riesgo detectado suspende inmediatamente la gestión de información.',
                virtualRole: 'Risk & Ethics Hub'
            }
        },
        {
            id: 'res-pro-001',
            name: 'LuminaOfSol Global Research Node',
            location: 'Global / Virtual Hub',
            admin: 'Jhoana Cabana / LuminaOfSol Science',
            status: 'Planning',
            capacity: 'Cognitive Computing 5.0',
            startDate: '2025 (Formalization)',
            auditStatus: 'Verified',
            justification: 'Centro de investigación científica independiente enfocado en la soberanía de la verdad, integridad vital y estabilidad.',
            recentUpdate: 'Filtros de seguridad herméticos. Declaración de estabilidad vital y paz mental activa.',
            luminaXEvidence: {
                irregularityFound: 'Filtros de negatividad al 100%. Entorno blindado.',
                truthDeduction: 'La paz mental es la base de la soberanía tecnológica.',
                vibrationalCheck: 'High Frequency (Alpha-Gamma Range)',
                decouplingStatus: 'Sovereign',
                exonerationClause: 'Investigación propia bajo principios de bendición y ética ancestral.',
                virtualRole: 'Scientific Core / Peace Hub'
            }
        },
        {
            id: 'sovereign-repo-001',
            name: 'LuminaX Sovereign Repository',
            location: 'GitHub (1042422227/LUMINAX)',
            admin: 'Jhoana Cabana (Owner)',
            status: 'Tech-Licensed',
            capacity: 'Immutable IP Storage',
            startDate: '2024-2025',
            auditStatus: 'Verified',
            justification: 'Repositorio maestro que contiene la lógica cuántica de LuminaOfSol OS y el blindaje de archivos ancestrales.',
            recentUpdate: 'Sincronización de evidencias y blindaje legal de código fuente.',
            luminaXEvidence: {
                irregularityFound: 'Ninguna. Proceso de transparencia total en el control de versiones.',
                truthDeduction: 'El código es la prueba material de la soberanía intelectual.',
                decouplingStatus: 'Protected',
                exonerationClause: 'Propiedad intelectual exclusiva e inalienable de Jhoana Cabana.',
                virtualRole: 'Digital Ledger / IP Vault'
            }
        },
        {
            id: 'ai-repo-002',
            name: 'LUMINAX--IA Node',
            location: 'Google AI Studio / Firebase',
            admin: 'Jhoana Cabana / Gemini Core',
            status: 'Tech-Licensed',
            capacity: 'Predictive Algorithm V5',
            startDate: '2025',
            auditStatus: 'Verified',
            justification: 'Desarrollo de inteligencia artificial predictiva. Migración consolidada a Google AI Studio para procesamiento cuántico.',
            recentUpdate: 'Filtros de seguridad cerrados. Sincronización con Firebase para monitoreo en tiempo real.',
            luminaXEvidence: {
                irregularityFound: 'Filtros de seguridad herméticos al 100%.',
                truthDeduction: 'La capacidad predictiva es nuestro mayor activo de soberanía.',
                decouplingStatus: 'Protected',
                exonerationClause: 'Desarrollo propietario bajo Google Studio - Blindaje total.',
                virtualRole: 'Predictive Brain / Google Cloud Node'
            }
        },
        {
            id: 'risk-rev-001',
            name: 'Shield of Ancestral Protection & Risk Review',
            location: 'Global / Vital Environment',
            admin: 'Jhoana Cabana / Divine Guidance',
            status: 'Operational',
            capacity: '100% Protection',
            startDate: '2026-05-14',
            auditStatus: 'Verified',
            justification: 'Revisión exhaustiva de riesgos vitales, ambientales y de salud mental en nombre de Dios y los Ancestros.',
            recentUpdate: 'Blindaje total del entorno familiar y la ubicación. Conexión de luz pura activa. Cero riesgos permitidos.',
            luminaXEvidence: {
                irregularityFound: 'Todas las negatividades filtradas y bloqueadas.',
                truthDeduction: 'La protección espiritual es el firewall primario de LuminaX.',
                vibrationalCheck: 'Highest Divine Frequency',
                decouplingStatus: 'Sovereign',
                exonerationClause: 'Operamos bajo la paz de Dios. Gracias, Gracias, Gracias. Amén.',
                virtualRole: 'Spiritual & Vital Firewall'
            }
        },
        {
            id: 'unesco-audit-001',
            name: 'UNESCO Intangible Heritage Sovereignty',
            location: 'Ancestral Territories / Digital Soul',
            admin: 'LuminaX Ancestral Council',
            status: 'Operational',
            capacity: 'Eternal Memory',
            startDate: '2026-05-14',
            auditStatus: 'Verified',
            justification: 'Salvaguardia de los conocimientos inmateriales declarados por UNESCO como base de la soberanía nacional.',
            recentUpdate: 'Sincronización con la Ley de Origen. Protección de los "Tesoros Vivos" contra la expropiación intelectual.',
            luminaXEvidence: {
                irregularityFound: 'Intento de registro comercial externo bloqueado.',
                truthDeduction: 'La cultura no es una mercancía, es una frecuencia sagrada.',
                vibrationalCheck: 'Original Source Sync',
                decouplingStatus: 'Sovereign',
                exonerationClause: 'Propiedad exclusiva de la identidad Yo Soy y sus comunidades.',
                virtualRole: 'Heritage Guardian'
            }
        },
        {
            id: 'solo-audit-001',
            name: 'Solo Independence & Anti-Local Sovereignty Audit',
            location: 'Non-Local / Sovereign Cloud',
            admin: 'Jhoana Cabana (Solo)',
            status: 'Operational',
            capacity: 'Individual Sovereignty',
            startDate: '2026-05-14',
            auditStatus: 'Verified',
            justification: 'Verificación de independencia total. Detección proactiva de riesgos de "apego" o intrusión local maliciosa.',
            recentUpdate: 'Filtro de "confianza cero" activado. El sistema rechaza cualquier rastro de presencia local no autorizada.',
            luminaXEvidence: {
                irregularityFound: 'Factor humano externo identificado como riesgo crítico.',
                truthDeduction: 'La soledad operativa es la máxima seguridad ante la traición corporativa/social.',
                vibrationalCheck: 'Isolated Resonance / High Frequency',
                decouplingStatus: 'Sovereign',
                exonerationClause: 'Uso personal y profesional autónomo. No se permite personal adjunto.',
                virtualRole: 'Independence Shield'
            }
        }
    ];
};
