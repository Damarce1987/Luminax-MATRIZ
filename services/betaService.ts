
import { BioMetric, GeoSpatialPoint, GenoCorrelation, QuantumState } from '../types';

// Mock Data for BioLLM Hybrid
const bioMetrics: BioMetric[] = [
    { 
        id: 'BIO-01', 
        name: 'Alpha Synth Lab',
        metric: 'Synthetic Enzyme Efficiency', 
        value: 94.2, 
        unit: '%', 
        status: 'stable',
        procedures: [
            { name: 'Biosafety Level 3 Inspection', status: 'Pending' },
            { name: 'Waste Disposal Audit', status: 'Approved' }
        ],
        licenses: [
            { name: 'NIH Research Grant 2024', expiryDate: '2025-05-10' }
        ],
        ipProjects: [
            {
                title: 'Plastic-Eating Enzyme V2',
                description: 'Modified protein structure accelerating PET plastic degradation by 200%.',
                status: 'R&D'
            }
        ]
    },
    { 
        id: 'BIO-02', 
        name: 'Core Bioreactor B',
        metric: 'Core Temp Stability', 
        value: 37.5, 
        unit: '°C', 
        status: 'optimizing',
        procedures: [
            { name: 'Thermal Sensor Calibration', status: 'In Progress' }
        ],
        licenses: [
            { name: 'Industrial Bio-Processing Permit', expiryDate: '2024-11-20' }
        ],
        ipProjects: [
            {
                title: 'Self-Regulating Thermal Gel',
                description: 'Patent for a biological gel that absorbs excess heat during reaction spikes.',
                status: 'Filed'
            }
        ]
    },
    { 
        id: 'BIO-03', 
        name: 'Molecular Binding Unit',
        metric: 'Binding Rate Ops', 
        value: 1200, 
        unit: 'ops/sec', 
        status: 'stable',
        procedures: [
            { name: 'Data Privacy Review (Genomic)', status: 'Approved' },
            { name: 'Staff Cert Renewal', status: 'Pending' }
        ],
        licenses: [],
        ipProjects: [
            {
                title: 'Rapid DNA Sequencer Bridge',
                description: 'Interface hardware allowing real-time binding analysis via AI.',
                status: 'Granted'
            }
        ]
    },
];

// Mock Data for GEO IA
const geoPoints: GeoSpatialPoint[] = [
    { 
        id: 'GEO-US', 
        region: 'North America Hub', 
        coordinates: [40.7128, -74.0060], 
        activityLevel: 'high',
        procedures: [
            { name: 'Export Control Audit', status: 'In Progress' },
            { name: 'Zoning Variance Request', status: 'Pending' }
        ],
        licenses: [
            { name: 'ISO 9001 Certification', expiryDate: '2024-12-31' },
            { name: 'Federal Energy Operator', expiryDate: '2025-06-15' }
        ],
        ipProjects: [
            { 
                title: 'Quantum-V3 Inverter Topology', 
                description: 'Patent pending for a novel noiseless switching architecture that reduces thermal output by 40%.', 
                status: 'Filed' 
            }
        ]
    },
    { 
        id: 'GEO-EU', 
        region: 'Euro Zone Alpha', 
        coordinates: [52.5200, 13.4050], 
        activityLevel: 'medium',
        procedures: [
            { name: 'GDPR Data Compliance', status: 'Approved' },
            { name: 'Grid Injection Permit', status: 'In Progress' }
        ],
        licenses: [
            { name: 'EU Green Label', expiryDate: '2024-09-20' }
        ],
        ipProjects: [
            { 
                title: 'Bio-Algae Energy Capture', 
                description: 'Proprietary method of integrating organic algae films with standard photovoltaic silicon to increase low-light efficiency.', 
                status: 'R&D' 
            }
        ]
    },
    { 
        id: 'GEO-AS', 
        region: 'Pacific Rim Node', 
        coordinates: [35.6762, 139.6503], 
        activityLevel: 'high',
        procedures: [
            { name: 'Facility Expansion Permit', status: 'Pending' }
        ],
        licenses: [
            { name: 'Safety Inspector Cert', expiryDate: '2024-11-01' },
            { name: 'Import/Export Duty Waiver', expiryDate: '2025-01-01' }
        ],
        ipProjects: [
            { 
                title: 'Solid State Battery Electrolyte', 
                description: 'Exclusive license for a ceramic-based electrolyte reducing fire risk in high-density storage units.', 
                status: 'Granted' 
            }
        ]
    },
];

// Mock Data for GenoLink
const genoCorrelations: GenoCorrelation[] = [
    { id: 'LNK-01', sourceNode: 'Inventory: Solar Cells', targetNode: 'Bio: Silicon Algae', strength: 0.89, type: 'substrate' },
    { id: 'LNK-02', sourceNode: 'Market: Energy Storage', targetNode: 'Bio: Ionic Gel', strength: 0.75, type: 'market_link' },
    { id: 'LNK-03', sourceNode: 'Process: Cooling', targetNode: 'Bio: Enzyme X7', strength: 0.92, type: 'enzyme' },
];

// Mock Data for LuminaX Quantum Hybrid
const quantumState: QuantumState = {
    id: 'Q-LUMINAX-HYBRID-V1',
    status: 'Online',
    activeQubits: 512,
    coherenceTime: '850 µs',
    currentTask: 'Optimization of BioLLM Protein Folding Sequences',
    load: 78,
    owner: 'Jhoana Cabana'
};

export const getBioMetrics = async (): Promise<BioMetric[]> => {
    return Promise.resolve([...bioMetrics]);
};

export const getGeoData = async (): Promise<GeoSpatialPoint[]> => {
    return Promise.resolve([...geoPoints]);
};

export const getGenoLinks = async (): Promise<GenoCorrelation[]> => {
    return Promise.resolve([...genoCorrelations]);
};

export const getQuantumState = async (): Promise<QuantumState> => {
    return Promise.resolve({...quantumState});
};

export const betaTools = {
    get_bio_metrics: getBioMetrics,
    get_geo_data: getGeoData,
    get_geno_links: getGenoLinks,
    get_quantum_state: getQuantumState
};