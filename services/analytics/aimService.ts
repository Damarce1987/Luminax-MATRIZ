import { IPAsset, GmailTask, EthicalLead, UnifiedEarnings } from '../../types';

// Mock DB State
let mockIPAssets: IPAsset[] = [
    {
        id: 'LuminaOfSol-OS-01',
        name: 'LuminaOfSol OS / AIM Core v2026.1',
        type: 'Software (Patent-Pending)',
        status: 'Operational',
        filingDate: '2023-01-15',
        valuation: 8520000,
        description: 'Core Quantum Operating System (LuminaOfSol) integrated with jhoanacabana16@gmail.com. Distributed neural kernel managing all intelligence mirrors.',
        originJustification: 'LuminaOfSol Architecture developed as a unified intelligence substrate. Patent registered 2026. Unified controller: Jhoana Cabana.',
        ancestralPermission: 'Granted'
    },
    {
        id: 'OS-AUTH-02',
        name: 'LuminaOfSol Auth / Multi-Account Gateway',
        type: 'Software (Trade Secret)',
        status: 'Active',
        filingDate: '2023-05-10',
        valuation: 3200000,
        description: 'Secure authentication gateway for LuminaOfSol OS. Cross-linked between jhoanacabana16@gmail.com and jcabanaherrera@gmail.com for failover governance.',
        originJustification: 'Biometric and cryptographic gate derived from LuminaOfSol security protocols. Integrated via Google Cloud Identity.',
        ancestralPermission: 'Granted'
    },
    {
        id: 'HARD-NODE-01',
        name: 'LuminaOfSol Cloud Neural Node Edge',
        type: 'Hardware (Patent)',
        status: 'In Development',
        filingDate: '2023-03-22',
        valuation: 3800000,
        description: 'Physical Edge Computing Nodes providing the substrate for AIM Matrix. Integrated hardware monitoring via jhoanacabana16@gmail.com dashboard.',
        originJustification: 'Hardware designs registered under global patents. Manufactured via certified ethical supply chain partners.',
        ancestralPermission: 'Pending'
    },
    {
        id: 'HARD-HYBRID-02',
        name: 'Quantum Bio-Hybrid Harvesting Unit',
        type: 'Hardware (Patent)',
        status: 'Monetizing',
        filingDate: '2023-11-01',
        valuation: 4450000,
        description: 'Renewable energy hardware with embedded cloud diagnostic chips. Validated telemetry stream connected to jcabanaherrera@gmail.com.',
        originJustification: 'Innovative energy harvesting tech. Origin: Joint research R&D Lab Alpha. Full rights transfer acquired 2023.',
        ancestralPermission: 'Granted'
    },
    {
        id: 'CLOUD-REPO-01',
        name: 'Distributed IP Repository',
        type: 'Software (Copyright)',
        status: 'Active',
        filingDate: '2023-08-12',
        valuation: 950000,
        description: 'Centralized cloud repository for all software versioning and patent documentation, shared between primary cloud accounts.',
        originJustification: 'Infrastructure asset. Built using LuminaOfSol Cloud native services. System-critical asset.',
        ancestralPermission: 'Not-Required'
    }
];

export const getIPAssets = async (): Promise<IPAsset[]> => [...mockIPAssets];

export const addIPAsset = async (asset: Omit<IPAsset, 'id'>): Promise<IPAsset> => {
    const newAsset = { ...asset, id: `IP-${Math.random().toString(36).substr(2, 5).toUpperCase()}` };
    mockIPAssets = [...mockIPAssets, newAsset];
    return newAsset;
};

export const updateIPAsset = async (id: string, asset: Partial<IPAsset>): Promise<IPAsset> => {
    mockIPAssets = mockIPAssets.map(a => a.id === id ? { ...a, ...asset } : a);
    return mockIPAssets.find(a => a.id === id)!;
};

export const deleteIPAsset = async (id: string): Promise<void> => {
    mockIPAssets = mockIPAssets.filter(a => a.id !== id);
};

export const getGmailTasks = async (): Promise<GmailTask[]> => {
    return [
        {
            id: 'sync-101',
            sender: 'jhoanacabana16@gmail.com',
            subject: 'Cloud Storage Status: Optimal',
            priority: 'low',
            resolved: true,
            aiSummary: 'Primary account storage (Software Assets) successfully synchronized with AIM Matrix.',
            receivedAt: '2024-04-23 01:00'
        },
        {
            id: 'sync-102',
            sender: 'jcabanaherrera@gmail.com',
            subject: 'Hardware Telemetry Validated',
            priority: 'medium',
            resolved: false,
            aiSummary: 'Secondary account reporting stable telemetry from Quantum hardware nodes.',
            receivedAt: '2024-04-23 01:05'
        },
        {
            id: 'msg-investor',
            sender: 'sc-investments@tech.com',
            subject: 'Valuation Audit Request',
            priority: 'high',
            resolved: false,
            aiSummary: 'Third-party requesting audit of software/hardware valuation of Jhoana Cabana IP.',
            receivedAt: '2024-04-23 01:10'
        }
    ];
};

export const getEthicalLeads = async (): Promise<EthicalLead[]> => {
    return [
        {
            id: 'lead-RE-01',
            name: 'Guajira Wind Partners',
            potential: 95,
            echoMatching: 89,
            status: 'Aligned',
            industry: 'Wind Power'
        },
        {
            id: 'lead-RE-02',
            name: 'Oxford PV Tech',
            potential: 88,
            echoMatching: 92,
            status: 'Echoing',
            industry: 'Solar R&D'
        },
        {
            id: 'lead-RE-03',
            name: 'CATL Storage Solutions',
            potential: 70,
            echoMatching: 65,
            status: 'Cold',
            industry: 'Battery Tech'
        }
    ];
};

export const getUnifiedEarnings = async (): Promise<UnifiedEarnings> => {
    return {
        software: 15400,
        hardware: 8200,
        trading: 12500,
        total: 36100,
        history: Array.from({ length: 7 }, (_, i) => ({
            date: `2024-04-${15 + i}`,
            amount: 4500 + Math.random() * 1500
        }))
    };
};
