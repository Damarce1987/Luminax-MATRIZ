
import { RegulatoryDocument, ColombiaComplianceStatus } from '../types';

export const getRegulatoryDocuments = async (): Promise<RegulatoryDocument[]> => {
    // Database call for Colombian legal/tax documents
    return [
        {
            id: 'doc-sas',
            name: 'Constitución Empresa S.A.S.',
            entity: 'Cámara de Comercio',
            status: 'Ready',
            predictiveRiskScore: 0,
            recommendedObservation: 'Estructura jurídica flexible bajo LuminaOfSol S.A.S. establecida.'
        },
        {
            id: 'doc-1',
            name: 'RUT Verificado (NIT ACTIVO)',
            entity: 'DIAN',
            status: 'Ready',
            predictiveRiskScore: 0,
            recommendedObservation: 'Actividad 6201, 6202 y 4791 plenamente sincronizadas. Soberanía Fiscal Verificada.'
        },
        {
            id: 'doc-fe',
            name: 'Habilitación Facturación Electrónica',
            entity: 'DIAN',
            status: 'Ready',
            predictiveRiskScore: 0,
            recommendedObservation: 'Resolución de facturación vigente para servicios SaaS.'
        },
        {
            id: 'doc-5',
            name: 'Manual de Registro de Secretos Industriales',
            entity: 'SIC',
            status: 'Ready',
            predictiveRiskScore: 0,
            recommendedObservation: 'Blindaje de hallazgos teóricos de yacimientos bajo LuminaOfSol.'
        },
        {
            id: 'doc-llc',
            name: 'Estructura Delaware LLC',
            entity: 'Global Expansion',
            status: 'In Progress',
            predictiveRiskScore: 15,
            recommendedObservation: 'Preparando nexo para cobros internacionales vía Stripe/Mercury.'
        }
    ];
};

export const getColombiaComplianceStatus = async (): Promise<ColombiaComplianceStatus> => {
    return {
        overallReadiness: 94,
        predictiveAuditResult: 'Secure',
        pendingActions: [
            'Finalizar apertura de cuenta Mercury/Wise Business',
            'Separación bancaria formal de activos personales en Bancolombia',
            'Contratación de Contador (Revisar Formulario 210 Renta)',
            'Sincronización con ICANH para proyectos ancestrales'
        ],
        lastSyncWithSIC: '2026-05-17 10:00',
        taxComplianceLevel: 'High'
    };
};
