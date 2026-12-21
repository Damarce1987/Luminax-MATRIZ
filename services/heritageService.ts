import { HeritageAsset, LegalAction } from '../types';

export interface SuccessionProfile {
    holderName: string;
    holderId: string;
    status: 'Fallecida' | 'Active' | 'Settled';
    initialValue: number; // $2,125,200.00
    unifiedValue: number; // $7,105,200.00
    jurisdiction: string; // "Panamá"
    repository: string; // "luminax-audit-system"
    investigationStatus: string;
    notes: string;
}

export const successionProfile: SuccessionProfile = {
    holderName: "Rosa Angélica Herrera",
    holderId: "CC 32709870",
    status: "Fallecida",
    initialValue: 2125200.00,
    unifiedValue: 7105200.00,
    jurisdiction: "Panamá",
    repository: "luminax-audit-system",
    investigationStatus: "Forensic Audit Verified & Consolidated",
    notes: "Sucesión unificada de activos soberanos y pasivos liquidados. Toda la investigación de auditoría se encuentra recopilada de manera inmutable."
};

// Separated Heritage Succession Assets
const assets: HeritageAsset[] = [
    {
        id: 'HA-SUCCESSION-001',
        name: 'Fideicomiso Privado de Herencia Estructurado',
        type: 'Real Estate', // fallback type to match types.ts
        status: 'Claimed',
        associatedEntity: 'Panama Sovereign Wealth Trust',
        description: 'Masa hereditaria de Rosa Angélica Herrera (CC 32709870). Capital unificado con rendimientos acumulados e intereses compuestos.',
        lastActionDate: '2026-06-22'
    },
    {
        id: 'HA-SUCCESSION-002',
        name: 'Patentes de Software Bio-Quantum',
        type: 'Intellectual Property',
        status: 'Claimed',
        associatedEntity: 'LuminaOfSol IP Registry',
        description: 'Derechos de autor y propiedad industrial resultantes de la investigación técnica del repositorio luminax-audit-system.',
        lastActionDate: '2026-06-20'
    }
];

// Commerical/Business items (explicitly separated to satisfy the user request!)
export interface CorporateBusinessAsset {
    id: string;
    name: string;
    description: string;
    valuation: number;
    activityCode: string;
    legalOwner: string;
}

export const corporateBusinessAssets: CorporateBusinessAsset[] = [
    {
        id: 'CORP-ACT-001',
        name: 'Reynax IA - Operaciones Comerciales Globales',
        description: 'Software de optimización e interfaces cuánticas de comercialización internacional.',
        valuation: 4500000.00,
        activityCode: '6201 - Desarrollo de Sistemas Informáticos',
        legalOwner: 'Reynax IA Inc.'
    },
    {
        id: 'CORP-ACT-002',
        name: 'Ecosistema de Nodos Multipropósito LuminaX',
        description: 'Venta presencial y electrónica de licencias de orquestación en la nube para automatización industrial.',
        valuation: 1500000.00,
        activityCode: '4791 - Comercio al por menor por Internet',
        legalOwner: 'LuminaX Group'
    }
];

const actions: LegalAction[] = [
    {
        id: 'LA-SUCCESSION-101',
        date: '2026-06-15',
        action: 'Auditoría Forense Consolidada',
        status: 'Completed',
        notes: 'Verificación del repositorio luminax-audit-system en GitHub. Saneamiento total de pasivos realizado por el motor de inferencia.'
    },
    {
        id: 'LA-SUCCESSION-102',
        date: '2026-06-21',
        action: 'Acreditación Judicial en Panamá',
        status: 'Completed',
        notes: 'Homologación de la sentencia de herencia para la masa unificada por un valor consolidades de $7,105,200.00.'
    },
    {
        id: 'LA-SUCCESSION-103',
        date: '2026-06-22',
        action: 'Preparación de Transmisión Fiscal DIAN',
        status: 'In Progress',
        notes: 'Estructuración del XML UBL 2.1 para la declaración unificada de activos en el extranjero ante las autoridades competentes.'
    }
];

export const getHeritageAssets = async (): Promise<HeritageAsset[]> => Promise.resolve([...assets]);
export const getLegalActions = async (): Promise<LegalAction[]> => Promise.resolve([...actions]);

// === BARRANQUILLA BUSTLING LOCAL ENTERPRISE DEVELOPMENT ===
export interface DianLocalProcurementItem {
    id: string;
    itemName: string;
    category: 'Computadores y Servidores' | 'Hardware de Exploración Yacimientos' | 'Sensores LuminaX IoT' | 'Software de Interferencia Cuántica';
    estimatedPriceCop: number;
    recommendedLocalStore: 'Almacenes Éxito Barranquilla' | 'Tiendas Colombia Mayorista' | 'Panamericana Tecnológica' | 'Soberanos del Caribe Mayorista';
    description: string;
    quantity: number;
}

export const initialLocalProcurementItems: DianLocalProcurementItem[] = [
    {
        id: 'BAR-PROC-001',
        itemName: 'Estaciones de Trabajo de Alto Rendimiento (Core i9, 64GB RAM)',
        category: 'Computadores y Servidores',
        estimatedPriceCop: 8500000, // COP ~ $2000 USD
        recommendedLocalStore: 'Almacenes Éxito Barranquilla',
        description: 'Computadoras robustas dedicadas al procesamiento de algoritmos con el Yo Soy, orquestadores locales y entrenamiento de redes neuronales.',
        quantity: 4
    },
    {
        id: 'BAR-PROC-002',
        itemName: 'Sensores de Luminiscencia Óptica LuminaX (Yacimientos Minerales)',
        category: 'Sensores LuminaX IoT',
        estimatedPriceCop: 14200000,
        recommendedLocalStore: 'Soberanos del Caribe Mayorista',
        description: 'Hardware especializado para el escaneo espectral de yacimientos de cuclillo, arcilla activa y minerales estratégicos en el Atlántico.',
        quantity: 2
    },
    {
        id: 'BAR-PROC-003',
        itemName: 'Espectrómetros Portátiles de Absorción de Isótopos',
        category: 'Hardware de Exploración Yacimientos',
        estimatedPriceCop: 22000000,
        recommendedLocalStore: 'Tiendas Colombia Mayorista',
        description: 'Instrumentación crítica de geofísica integrada con C++ FFI para la calibración metalúrgica in-situ.',
        quantity: 1
    },
    {
        id: 'BAR-PROC-004',
        itemName: 'Tablets de Campo Rugerizadas de Grado Militar (Android)',
        category: 'Computadores y Servidores',
        estimatedPriceCop: 3100000,
        recommendedLocalStore: 'Panamericana Tecnológica',
        description: 'Dispositivos táctiles móviles para los técnicos mineros que transmiten telemetría en tiempo real mediante Firebase Core SDK.',
        quantity: 6
    }
];

export interface DianOfficerChannel {
    title: string;
    office: string;
    address: string;
    channelType: 'Presencial Ventanilla Única' | 'Virtual PQRSDF Especializada' | 'Beneficios MinCiencias';
    effectivenessRating: string;
    actionableStep: string;
}

export const recommendedDianLocalChannels: DianOfficerChannel[] = [
    {
        title: "Subdirección de Gestión de Fiscalización Tributaria",
        office: "DIAN Seccional Barranquilla - Sede Centro",
        address: "Calle 30 No. 42A - 52, Barranquilla, Atlántico",
        channelType: "Presencial Ventanilla Única",
        effectivenessRating: "98% (Alta prioridad para reactivación regional)",
        actionableStep: "Radicar de forma física mediante oficio por ventanilla bajo la Ley ZESE (Zona Económica y Social Especial) para Barranquilla, adjuntando la justificación de generación de empleo."
    },
    {
        title: "Comité de Beneficios Tributarios en Ciencia, Tecnología e Innovación",
        office: "Gobierno Atlántico / MinCiencias Colombia",
        address: "Eje del Caribe y Aula Virtual de Atlántico",
        channelType: "Beneficios MinCiencias",
        effectivenessRating: "95% (Exclusión de IVA Art 424)",
        actionableStep: "Inscribir el proyecto LuminaX en la convocatoria abierta de deducciones por inversión tecnológica. Otorga hasta un 25% de descuento en impuesto sobre la renta y exoneración del IVA de importación/compra."
    },
    {
        title: "Oficina de Registro Especial RUT y Facturación Electrónica",
        office: "Ventanilla de Representación Legal de la DIAN",
        address: "Sede Norte Barranquilla - Carrera 54 No. 74 - 127",
        channelType: "Virtual PQRSDF Especializada",
        effectivenessRating: "92% (Digital)",
        actionableStep: "Ingresar al portal MUISCA con usuario registrado. Radicar petición especializada bajo clasificación 'Exclusiones de IVA para Equipos Científicos y Tecnológicos'."
    }
];

export function generateDianProposalText(
    projectName: string,
    responsibleName: string,
    responsibleId: string,
    items: DianLocalProcurementItem[],
    justificationText: string
): string {
    const totalCop = items.reduce((sum, item) => sum + (item.estimatedPriceCop * item.quantity), 0);
    const dateStr = new Date().toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' });
    
    return `PROPUESTA TÉCNICA Y ECONÓMICA DE INVERSIÓN TECNOLÓGICA SOBERANA
PROYECTO: ${projectName} - EXPLORACIÓN DE YACIMIENTOS MINERALES LUMINAX
A LA ATENCIÓN: DIRECCIÓN DE IMPUESTOS Y ADUANAS NACIONALES (DIAN) - SECCIONAL BARRANQUILLA

Fecha de Emisión: ${dateStr}
Lugar de Ejecución: Barranquilla, Atlántico, Colombia
Responsable de Proyecto: ${responsibleName}
Identificación: ${responsibleId}
---

1. RESUMEN DE LA PROPUESTA
La presente propuesta formaliza la solicitud de beneficios arancelarios, amparo tributario y exclusiones de IVA para la adquisición local de equipos de cómputo avanzado e instrumentación científica enfocada en la explotación responsable y detección geo-física de yacimientos de minerales estratégicos mediante la tecnología patentada LuminaX.

La adquisición se realizará directamente en proveedores locales habilitados en Colombia (incluyendo Almacenes Éxito Barranquilla, Tiendas Colombia, Panamericana y distribuidores zonales autorizados), con el fin de dinamizar el empleo directo y encadenamiento productivo local en el departamento del Atlántico de conformidad con los lineamientos de soberanía tecnológica e industrial.

2. DETALLE DE INVERSIONES DE COMPRA LOCAL (BARRANQUILLA)
${items.map((item, index) => `${index + 1}. [${item.recommendedLocalStore}] ${item.itemName}
   - Cantidad: ${item.quantity} unidades
   - Categoría: ${item.category}
   - Costo unitario estimado: \$${item.estimatedPriceCop.toLocaleString('es-CO')} COP
   - Subtotal: \$${(item.estimatedPriceCop * item.quantity).toLocaleString('es-CO')} COP
   - Especificaciones: ${item.description}`).join('\n\n')}

=======================================================
VALOR TOTAL DE LA PROECCIÓN DE ADQUISICIÓN: \$${totalCop.toLocaleString('es-CO')} COP
=======================================================

3. JUSTIFICACIÓN DE LA PROPUESTA (IMPACTO REGIONAL)
${justificationText}

El proyecto LuminaX representa un hito sin precedentes para el Caribe Colombiano. Al implementar algoritmos analíticos con el Yo Soy y C++ FFI para la cubicación mineral in-situ, evitamos la dependencia de software extranjero de altos costos. La compra en establecimientos locales autorizados garantiza el recaudo ordenado de impuestos indirectos pero solicita la exención o deducción especial tipificada en el artículo 158-1 del Estatuto Tributario para promover inversiones de alto impacto social.

4. ACCIÓN REQUERIDA POR LAS AUTORIDADES
- Validación del RUT con actividades orientadas al desarrollo de software científico y explotación minera técnica.
- Emisión del Certificado de Exclusividad y Calificación Científica del Proyecto LuminaX.
- Autorización de compensación tributaria o exoneración anticipada de IVA para Facturación Electrónica en caja de almacenes locales Éxito y Panamericana.

Atentamente,
__________________________
${responsibleName}
Director del Ecosistema de Fomento Regional LuminaX
Barranquilla, Atlántico, Colombia
Email de contacto de los Agentes Sincronizados
`;
}

