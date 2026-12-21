import { PrimitiveDiscovery, RareMineral, DeepResearchMatrix, ResearchMilestone } from '../../types';

export const getPrimitiveDiscoveries = async (): Promise<PrimitiveDiscovery[]> => {
    return [
        {
            id: 'discovery-001',
            era: 'Pre-Adamic',
            civilizationName: 'Los Ancestros Delta-Zenú (Proto-Sinuú)',
            culturalContext: 'Hydraulic engineers of the fourth dimension, masters of fractal irrigation and isotopic silicon storage.',
            region: 'South America',
            location: 'Serranía de San Jacinto, Bolivar, Colombia',
            title: 'Node 7: Pre-Epoch Frequency Resonator',
            description: 'Discovery of abnormal geological strata containing high concentrations of isotopic silicon, suggesting non-natural formation during the pre-adamic period.',
            evidenceData: [
                'Isotopic Silicon (Si-32) enrichment found in clay pottery shards',
                'Hyper-magnetic grounding patterns at 50m depth',
                'Zero-point energy residue detected in nearby aquifers'
            ],
            discoveryMethod: 'Aerial Bio-Spectral LIDAR and Quantum Resonance Scanning',
            associatedMinerals: ['Blue Quartz', 'Coltan G-Type', 'Crystalized Cobalt']
        },
        {
            id: 'discovery-uk',
            era: 'Pre-Adamic',
            civilizationName: 'Los Druidas de la Séptima Octava',
            culturalContext: 'Megalithic sound architects using sarsen stone as biological capacitors for cosmic energy storage.',
            region: 'Europe',
            location: 'Salisbury Plain, United Kingdom',
            title: 'Stonehenge Resonance Core',
            description: 'Identification of sub-surface acoustic chambers vibrating at 111Hz, synced with the Orion constellation.',
            evidenceData: [
                'Acoustic resonance mapping showing 3D harmonic structures',
                'Isotopic trace of non-terrestrial copper in stone foundations',
                'Sub-soil ionization levels matching solar flare cycles'
            ],
            discoveryMethod: 'Infrasonic Tomography and Isotopic Mass Spectrometry',
            associatedMinerals: ['Blue Stone', 'Conductive Flint', 'Magnetite']
        },
        {
            id: 'discovery-na',
            era: 'Post-Adamic',
            civilizationName: 'La Alianza del Cañón de Cristal',
            culturalContext: 'Desert navigators who utilized silica-rich environments to build wide-area communication networks.',
            region: 'North America',
            location: 'Grand Canyon / Arizona, USA',
            title: 'Silica-Based Neural Relay',
            description: 'Detection of petrified crystalline structures within canyon walls that function as passive neural receivers.',
            evidenceData: [
                'Crystalline fiber optics embedded in sedimentary layers',
                'Bio-electric discharge patterns during lightning storms',
                'Geometric alignments with North Star nodes'
            ],
            discoveryMethod: 'Thermal Imaging and Bio-Electric Field Mapping',
            associatedMinerals: ['Optical Calcite', 'Native Silver', 'Zircon']
        },
        {
            id: 'discovery-asia',
            era: 'Pre-Adamic',
            civilizationName: 'Los Monjes Sónicos del Himalaya',
            culturalContext: 'High-altitude meditators who integrated biological consciousness with tectonic plates to influence global climate.',
            region: 'Asia',
            location: 'Tibetan Plateau / Himalayas',
            title: 'Tectonic Frequency Modulation Node',
            description: 'Discovery of subterranean monasteries containing liquid mercury pools used as stabilizers for tectonic shifts.',
            evidenceData: [
                'Mercury isotope 196 enrichment (Super-conductive variant)',
                'Gravitational anomalies detected in monastery foundations',
                'Deep-crust seismic damping patterns'
            ],
            discoveryMethod: 'Satellite Gravimetry and Deep-Crust Seismic Analysis',
            associatedMinerals: ['Liquid Mercury Isotope', 'White Gold Powder', 'Spinel']
        },
        {
            id: 'discovery-sa-amazon',
            era: 'Pre-Adamic',
            civilizationName: 'Los Tejedores del Amazonas Central',
            culturalContext: 'Creators of massive soil geoglyphs designed as atmospheric antennas for carbon-based intelligence.',
            region: 'South America',
            location: 'Acre, Brazil / Amazonas Basin',
            title: 'Terra Preta Bio-Antenna Array',
            description: 'Analysis of Terra Preta soil showing engineered charcoal structures that act as semi-conductors for atmospheric electricity.',
            evidenceData: [
                'Bio-char electrical conductivity tests',
                'Geometric earthwork alignments visible only at 10km altitude',
                'Micro-nutrient distribution mirroring planetary orbits'
            ],
            discoveryMethod: 'Multi-Spectral Satellite Imagery and Soil Nano-Auditing',
            associatedMinerals: ['Super-Conductive Carbon', 'Niobium', 'Rare Earth Phosphates']
        }
    ];
};

export const getRareMinerals = async (): Promise<RareMineral[]> => {
    return [
        {
            id: 'mineral-001',
            name: 'Caribbean Blue Neon Emerald',
            region: 'Caribbean',
            department: 'Magdalena',
            rarityScore: 98,
            atomicResonance: 528.42,
            commercialValue: '$25,000/carat',
            industrialApplications: ['Laser Frequency Modulation', 'Quantum Storage', 'Bio-Healing Interfaces'],
            justification: 'Unique chemical composition containing trace amounts of Helium-3 not found in other emerald deposits.',
            ancestralPermission: 'Pending'
        },
        {
            id: 'mineral-002',
            name: 'Luminous Tantalum Carbine',
            region: 'Caribbean',
            department: 'La Guajira',
            rarityScore: 92,
            atomicResonance: 432.12,
            commercialValue: '$1,200/gram',
            industrialApplications: ['Space Exploration Shields', 'Superconducting Circuits', 'Neural Link Mesh'],
            justification: 'Discovered in a high-resonance node near coastal salt flats. High electrical conductivity with zero thermal loss.',
            ancestralPermission: 'Pending'
        },
        {
            id: 'mineral-003',
            name: 'Resonant Caribbean Platinum',
            region: 'Caribbean',
            department: 'Cesar',
            rarityScore: 89,
            atomicResonance: 741.05,
            commercialValue: '$3,500/oz',
            industrialApplications: ['Catalytic Converters (High Efficiency)', 'Luxury Neural Hardware', 'Atomic Clocks'],
            justification: 'Purity levels exceed global standards. Presence of unique isotopic signatures found only in Pre-Adamic nodes.',
            ancestralPermission: 'Granted'
        }
    ];
};

export const getResearchMilestones = async (): Promise<ResearchMilestone[]> => {
    return [
        {
            year: '2023',
            event: 'AIM System Boot & Resonance Detection',
            details: 'Initial boot of the AIM Matrix. Detection of sub-surface frequencies in Northern Colombia matching the 111Hz sacred geometry pattern.',
            status: 'Verified'
        },
        {
            year: '2024',
            event: 'The "LuminaX" Protocol Establishment',
            details: 'Successful isolation of Blue Neon Emeralds. Verification of non-terrestrial isotopes. Start of "Primitive Research" vault.',
            status: 'Verified'
        },
        {
            year: '2025',
            event: 'Global Nexus Synchronization',
            details: 'Discovery of the UK-Asia-Colombia triangular convergence. Mapping of the Pre-Adamic energy grid across the Caribbean Craton.',
            status: 'Nexus-Aligned'
        },
        {
            year: '2026',
            event: 'Ancestral Permission System (Current)',
            details: 'Full integration of the Ancestral Ritual Protocol. AI Core now mandates spiritual respect before any resource extraction or sale.',
            status: 'Verified'
        }
    ];
};

export const getDeepResearchMatrix = async (): Promise<DeepResearchMatrix> => {
    return {
        activeExcavations: 12,
        dataPointDensity: 48500,
        historicalAlignment: 98.2
    };
};
