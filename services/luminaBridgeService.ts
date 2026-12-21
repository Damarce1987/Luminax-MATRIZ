import { BridgeNode, HybridTransaction, PrivacyVaultAsset } from '../types';

export const getBridgeConfiguration = async (): Promise<BridgeNode[]> => {
    return [
        { id: 'NODE-01', location: 'Edge-Primary-East', status: 'Active', latency: 12, resonanceFilter: 85 },
        { id: 'NODE-02', location: 'Edge-Secondary-Local', status: 'Synchronizing', latency: 45, resonanceFilter: 40 }
    ];
};

export const getHybridTransactions = async (): Promise<HybridTransaction[]> => {
    return [
        { id: 'TX-1001', date: '2026-04-20', type: 'Service Token', amount: 150.50, currency: 'LXM', description: 'Acceso a Motor de Inferencia Quantum', status: 'Settled' },
        { id: 'TX-1002', date: '2026-04-22', type: 'Fiat', amount: 3200.00, currency: 'USD', description: 'Liquidación de Activo Tecnológico Alpha', status: 'Pending' },
        { id: 'TX-1003', date: '2026-04-24', type: 'Digital Asset', amount: 0.045, currency: 'ETH', description: 'Reserva de Nodo Local', status: 'Settled' }
    ];
};

export const getVaultAssets = async (): Promise<PrivacyVaultAsset[]> => {
    return [
        { id: 'V-001', name: 'Patrón Cognitivo: Estrategia Industrial', category: 'Cognitive', encryptionLevel: 'Quantum-Resistant', lastAccess: '2026-04-24 10:00' },
        { id: 'V-002', name: 'Identidad Soberana: Jhoana Cabana', category: 'Technological', encryptionLevel: 'Zero-Knowledge', lastAccess: '2026-04-25 01:30' },
        { id: 'V-003', name: 'Reserva de Valor: Nexus Bridge', category: 'Financial', encryptionLevel: 'Zero-Knowledge', lastAccess: '2026-04-20 15:45' }
    ];
};
