export interface MineralisAsset {
    id: string;
    name: string;
    type: 'Rare Mineral' | 'Geoglyph' | 'Data Artifact' | 'Tectonic Node';
    regulatoryStatus: 'Compliant' | 'Pending' | 'Under Review';
    geospatialCoord: [number, number];
    isotopes?: {
        delta30Si: number;
        enrichment?: string;
    };
    archaeologicalHorizon?: string;
    ancestralPermission: 'Granted' | 'Pending' | 'None';
    seismicFrequency?: string;
    isRegistered?: boolean;
    riskLevel?: 'Low' | 'Medium' | 'High' | 'Delicate';
}

export const getMineralisAssets = async (): Promise<MineralisAsset[]> => {
    return [
        { 
            id: 'm-001', 
            name: 'Esmeralda de Frecuencia Delta', 
            type: 'Rare Mineral', 
            regulatoryStatus: 'Compliant', 
            geospatialCoord: [5.7, -73.5],
            isotopes: { delta30Si: -1.2 },
            archaeologicalHorizon: 'Proto-Sinuú (6000 a.C.)',
            ancestralPermission: 'Granted',
            isRegistered: true,
            riskLevel: 'Low'
        },
        { 
            id: 'm-003', 
            name: 'Mineral Raro X-00 (No Registrado)', 
            type: 'Rare Mineral', 
            regulatoryStatus: 'Under Review', 
            geospatialCoord: [6.1, -74.2],
            isotopes: { delta30Si: 4.8, enrichment: 'Unknown Pattern' },
            archaeologicalHorizon: 'Deep Crust Anomaly',
            ancestralPermission: 'Pending',
            isRegistered: false,
            riskLevel: 'Delicate'
        },
        { 
            id: 'm-002', 
            name: 'Geoglifo Sónico Central', 
            type: 'Geoglyph', 
            regulatoryStatus: 'Pending', 
            geospatialCoord: [3.4, -62.2],
            archaeologicalHorizon: 'Delta-Zenú Hidráulico',
            ancestralPermission: 'Pending',
            isRegistered: true,
            riskLevel: 'Medium'
        },
        {
            id: 'a-001',
            name: 'Anomalía de Silicio Isotópico',
            type: 'Data Artifact',
            regulatoryStatus: 'Under Review',
            geospatialCoord: [5.8, -73.6],
            isotopes: { delta30Si: 2.5, enrichment: 'Artificial ^28Si > 99.9%' },
            ancestralPermission: 'None',
            isRegistered: true,
            riskLevel: 'High'
        },
        {
            id: 't-001',
            name: 'Himalayan Tectonic Modulation Node',
            type: 'Tectonic Node',
            regulatoryStatus: 'Under Review',
            geospatialCoord: [31.5, 80.0],
            seismicFrequency: 'Deep-Crust Resonant (0.01 - 2.5 Hz)',
            ancestralPermission: 'Pending',
            isRegistered: true,
            riskLevel: 'Medium'
        }
    ];
};
