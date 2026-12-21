
import { TradingPlatformStatus, CampaignTransaction, FoundationEntity, Collaborator, CampaignProcedure } from '../types';

// Mock LuminaOfSol Trading Data
let tradingStatus: TradingPlatformStatus = {
    platformName: "LuminaOfSol AI-Trading",
    dailyVolume: 1250000,
    activeTraders: 842,
    netProfit: 45000,
    charityAllocationPercentage: 15, // 15% of profits go to the campaign
    marketStatus: 'Open'
};

// Mock Financial Ledger (Income from Trading, Expenses for Foundations)
const ledger: CampaignTransaction[] = [
    { id: 'TRX-001', date: '2023-10-25', type: 'Income', category: 'Trading Yield', amount: 6750, description: 'LuminaOfSol Daily Allocation', location: 'Global' },
    { id: 'TRX-002', date: '2023-10-26', type: 'Expense', category: 'Legal/Foundation', amount: 2000, description: 'Colombia Foundation Registration Fees', location: 'Colombia' },
    { id: 'TRX-003', date: '2023-10-26', type: 'Income', category: 'Trading Yield', amount: 5200, description: 'LuminaOfSol Daily Allocation', location: 'Global' },
    { id: 'TRX-004', date: '2023-10-27', type: 'Expense', category: 'Medical Supplies', amount: 3500, description: 'BioLLM Hybrid Pilot Kits', location: 'USA' },
    { id: 'TRX-005', date: '2023-10-28', type: 'Income', category: 'Donation', amount: 10000, description: 'Private Donor - Tech Sector', location: 'USA' },
];

const foundations: FoundationEntity[] = [
    {
        country: 'Colombia',
        status: 'Active',
        fundsAllocated: 25000,
        activeProjects: ['Guajira Wind Node Sync', 'Barranquilla Bio-Hub Setup', 'Remote Medical Outreach'],
        director: 'Jhoana Cabana'
    },
    {
        country: 'USA',
        status: 'Setup Phase',
        fundsAllocated: 15000,
        activeProjects: ['Cloud Integrity Audit 2024', '501(c)(3) Registration', 'Partner Acquisition'],
        director: 'Pending Appointment'
    }
];

const collaborators: Collaborator[] = [
    { id: 'COL-01', name: 'Dr. Elena Rostova', role: 'Bio-Ethics Advisor', organization: 'Global Health Alliance', type: 'Official', status: 'Active' },
    { id: 'COL-02', name: 'Marcus Chen', role: 'FinTech Lead', organization: 'LuminaOfSol Systems', type: 'Official', status: 'Active' },
    { id: 'COL-03', name: 'Jhoana Cabana', role: 'Founder & IP Holder', organization: 'LuminaX Group', type: 'Official', status: 'Active' },
    { id: 'COL-04', name: 'Carlos Rodriguez', role: 'Regional Coordinator', organization: 'Barranquilla Gov', type: 'Partner', status: 'Nominated' },
    { id: 'COL-05', name: 'Sarah Jenkins', role: 'Logistics Head', organization: 'LogiGlobal', type: 'Official', status: 'Nominated' }
];

const pendingProcedures: CampaignProcedure[] = [
    { id: 'PROC-01', name: 'Campaign Launch Notarization', cost: 1200, status: 'Pending Payment', description: 'Official legalization of campaign start documents.' },
    { id: 'PROC-02', name: 'BioLLM Safety Certification', cost: 4500, status: 'Pending Payment', description: 'Required for medical kit distribution.' },
    { id: 'PROC-03', name: 'Foundation Bank Account Setup', cost: 500, status: 'Paid', description: 'Initial deposit and setup fees.' },
];

// Simulation of trading activity
setInterval(() => {
    // Fluctuate volume and profit
    const change = (Math.random() - 0.5) * 2000;
    tradingStatus.dailyVolume += change * 10;
    tradingStatus.netProfit += change;
    
    // Occasionally add a new transaction based on profit
    if (Math.random() > 0.9) {
        const yieldAmount = Math.floor(tradingStatus.netProfit * (tradingStatus.charityAllocationPercentage / 100));
        ledger.unshift({
            id: `TRX-${Date.now()}`,
            date: new Date().toISOString().split('T')[0],
            type: 'Income',
            category: 'Trading Yield',
            amount: yieldAmount,
            description: 'LuminaOfSol Real-time Allocation',
            location: 'Global'
        });
    }
}, 3000);

export const getTradingStatus = async (): Promise<TradingPlatformStatus> => {
    return Promise.resolve({ ...tradingStatus });
};

export const getCampaignLedger = async (): Promise<CampaignTransaction[]> => {
    return Promise.resolve([...ledger]);
};

export const getFoundations = async (): Promise<FoundationEntity[]> => {
    return Promise.resolve([...foundations]);
};

export const getCollaborators = async (): Promise<Collaborator[]> => {
    return Promise.resolve([...collaborators]);
};

export const getProcedures = async (): Promise<CampaignProcedure[]> => {
    return Promise.resolve([...pendingProcedures]);
};

export const payProcedure = async (id: string): Promise<boolean> => {
    const proc = pendingProcedures.find(p => p.id === id);
    if (proc && proc.status === 'Pending Payment') {
        proc.status = 'Paid';
        // Add expense to ledger
        ledger.unshift({
            id: `TRX-PAY-${Date.now()}`,
            date: new Date().toISOString().split('T')[0],
            type: 'Expense',
            category: 'Administrative',
            amount: proc.cost,
            description: `Payment: ${proc.name}`,
            location: 'Global'
        });
        return Promise.resolve(true);
    }
    return Promise.resolve(false);
};

export const confirmAppointment = async (id: string): Promise<boolean> => {
    const col = collaborators.find(c => c.id === id);
    if (col && col.status === 'Nominated') {
        col.status = 'Active';
        return Promise.resolve(true);
    }
    return Promise.resolve(false);
}

export const campaignTools = {
    get_trading_status: getTradingStatus,
    get_campaign_finances: getCampaignLedger,
};
