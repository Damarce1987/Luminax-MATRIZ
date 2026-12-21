
export interface ProjectMetric {
    id: string;
    category: 'Finance' | 'Technology' | 'Legal' | 'Science';
    indicator: string;
    value: string;
    status: 'Stable' | 'Optimization' | 'Ready';
    scientificValidation: string;
}

export const getProjectIntegrityMetrics = async (): Promise<ProjectMetric[]> => {
    return [
        {
            id: 'metric-001',
            category: 'Technology',
            indicator: 'IA System Architecture',
            value: 'Cloud Native / Firebase / Gemini Pro 1.5',
            status: 'Ready',
            scientificValidation: 'Rigor técnico basado en procesamiento de lenguaje natural y bases de datos NoSQL escalables.'
        },
        {
            id: 'metric-002',
            category: 'Legal',
            indicator: 'Compliance Framework',
            value: 'International IP & Privacy Standards',
            status: 'Stable',
            scientificValidation: 'Protocolos de protección de datos alineados con normativas globales y soberanía de autoría.'
        },
        {
            id: 'metric-003',
            category: 'Finance',
            indicator: 'Asset Digitalization Integrity',
            value: 'Verified Record Keeping',
            status: 'Ready',
            scientificValidation: 'Sistemas de auditoría inmutable para el seguimiento de activos y capital simbólico.'
        },
        {
            id: 'metric-004',
            category: 'Science',
            indicator: 'Scientific & Geological Research',
            value: 'Applied Data Analysis',
            status: 'Optimization',
            scientificValidation: 'Uso de algoritmos predictivos para la identificación de depósitos minerales y recursos naturales.'
        }
    ];
};
