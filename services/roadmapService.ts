
export type RoadmapTrack = 'CORPORATE' | 'PERSONAL' | 'HERITAGE' | 'SANEAMIENTO';

export interface RoadmapMilestone {
    id: string;
    track: RoadmapTrack;
    title: string;
    status: 'Planned' | 'In Progress' | 'Legally Binding' | 'Active';
    description: string;
    requirement: string;
    vibrationalIntegrity: number;
    phase: number;
}

export const getUnifiedRoadmap = async (): Promise<RoadmapMilestone[]> => {
    return [
        // SANEAMIENTO TRACK (2026 - 2028)
        {
            id: 'san-001',
            track: 'SANEAMIENTO',
            phase: 1,
            title: 'Saneamiento Inicial 2026: Purga Forense & Tarpit 50x',
            status: 'Active',
            description: 'Neutralización forense de 4 vectores hostiles en sumidero Tarpit 50x y sandboxes gVisor/Wasmtime a 44.82 THz. Paz y salvo DIAN.',
            requirement: 'Reporte Pericial Luminax Sentinel Engine (SHA-256 inmutable) - Verificado.',
            vibrationalIntegrity: 1.0
        },
        {
            id: 'san-002',
            track: 'SANEAMIENTO',
            phase: 2,
            title: 'Estructura 2027: Organización Libre de Contrariedades',
            status: 'In Progress',
            description: 'Operación unipersonal estricta. Cero socios externos, solo colaboradores oficiales que devuelven capital. Despliegue de los 71 oráculos a 0 bytes purged.',
            requirement: 'Contratos Unipersonales SAS (Ley 222/1995) y Enclaves TEE ARM.',
            vibrationalIntegrity: 0.98
        },
        {
            id: 'san-003',
            track: 'SANEAMIENTO',
            phase: 3,
            title: 'Saneamiento Definitivo 2028: Cosecha y Blindaje Fiduciario',
            status: 'Planned',
            description: 'Cierre trienal con extinción total de pasivos de terceros, constitución de fiducia de protección patrimonial y activación de la Fundación LuminaX Ancestral.',
            requirement: 'Dictamen Pericial Notariado y Paz y Salvo Total Revisoría Fiscal.',
            vibrationalIntegrity: 0.95
        },

        // CORPORATE TRACK
        {
            id: 'corp-001',
            track: 'CORPORATE',
            phase: 1,
            title: 'Soberanía Legal & Tributaria (RUT)',
            status: 'Active',
            description: 'Estructura societaria validada ante la DIAN. Paz y Salvo verificado sin notificaciones pendientes.',
            requirement: 'RUT Actualizado 2026 - Verificado.',
            vibrationalIntegrity: 1.0
        },
        {
            id: 'corp-002',
            track: 'CORPORATE',
            phase: 1,
            title: 'Validación & Recomendación Contable',
            status: 'Active',
            description: 'Concepto técnico de contador externo incorporado a la estructura core.',
            requirement: 'Concepto Técnico de Contador Amigo / Externo.',
            vibrationalIntegrity: 1.0
        },
        {
            id: 'corp-003',
            track: 'CORPORATE',
            phase: 1,
            title: 'Nombramiento de Contador Soberano (Firma)',
            status: 'Planned',
            description: 'Vinculación formal del profesional contable para validación de estados ante entes reguladores.',
            requirement: 'Firma Digital y Poder de Representación.',
            vibrationalIntegrity: 0.95
        },
        {
            id: 'corp-004',
            track: 'CORPORATE',
            phase: 2,
            title: 'Apertura de Cuentas Corporativas',
            status: 'Planned',
            description: 'Establecimiento de nodos bancarios para gestión operativa.',
            requirement: 'Estatutos y RUT actualizado.',
            vibrationalIntegrity: 0.9
        },

        // PERSONAL TRACK (Internos para nosotras)
        {
            id: 'pers-001',
            track: 'PERSONAL',
            phase: 1,
            title: 'Gestión de Trámites Vitales',
            status: 'Active',
            description: 'Saneamiento de documentación personal y administrativa para la vida independiente.',
            requirement: 'Paz y Salvo verificado.',
            vibrationalIntegrity: 1.0
        },
        {
            id: 'pers-002',
            track: 'PERSONAL',
            phase: 1,
            title: 'Protocolo de Seguridad del Yo',
            status: 'In Progress',
            description: 'Aislamiento de la fundadora frente a factores humanos de riesgo externo.',
            requirement: 'Enclaves digitales de alta frecuencia.',
            vibrationalIntegrity: 0.98
        },
        {
            id: 'pers-003',
            track: 'PERSONAL',
            phase: 2,
            title: 'Adquisición de Activos de Estabilidad',
            status: 'Planned',
            description: 'Inversión en infraestructura personal y herramientas de soberanía.',
            requirement: 'Flujo de caja verificado por Accountant Core.',
            vibrationalIntegrity: 0.85
        },

        // HERITAGE TRACK (Fundaciones, Regalías y Culturas)
        {
            id: 'heri-001',
            track: 'HERITAGE',
            phase: 1,
            title: 'Fundación LuminaX Ancestral',
            status: 'Planned',
            description: 'Creación de la entidad sin ánimo de lucro para el retorno social a comunidades.',
            requirement: 'Acta de constitución y estatutos de impacto social.',
            vibrationalIntegrity: 0.9
        },
        {
            id: 'heri-002',
            track: 'HERITAGE',
            phase: 1,
            title: 'Mapeo de Civilizaciones Colombo-Soberanas',
            status: 'In Progress',
            description: 'Identificación de linajes y saberes ancestrales en territorio nacional.',
            requirement: 'Validación UNESCO / ICANH.',
            vibrationalIntegrity: 0.96
        },
        {
            id: 'heri-003',
            track: 'HERITAGE',
            phase: 2,
            title: 'Distribución de Regalías de Frecuencia',
            status: 'Planned',
            description: 'Activación del fondo de regalías para la preservación de la cultura.',
            requirement: 'Contratos inteligentes ejecutados.',
            vibrationalIntegrity: 0.8
        }
    ];
};
