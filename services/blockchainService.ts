export interface BlockchainTx {
    hash: string;
    from: string;
    to: string;
    amount: number;
    currency: 'USD' | 'LUMX' | 'COP';
    status: 'success' | 'pending' | 'failed';
    gasUsed: number;
    timestamp: string;
    blockNumber: number;
    type: 'Royalty Contract' | 'Intellectual Property Fee' | 'Sovereign Node Payout';
}

export interface NetworkStatus {
    blockHeight: number;
    gasPriceGwei: number;
    activeNodes: number;
    syncProgress: number;
    rpcStatus: 'online' | 'congested' | 'offline';
}

/**
 * Obtiene el lote inicial de transacciones de regalías registradas en la blockchain.
 */
export const getInitialRoyaltyTxs = (): BlockchainTx[] => {
    return [
        {
            hash: "0x77FA28C91B77A01B2E3C4D5E6F789D426C1122D4",
            from: "LuminaOfSol Delaware LLC",
            to: "Jhoana Cabana Enclave Secure",
            amount: 8420.00,
            currency: 'USD',
            status: 'success',
            gasUsed: 21000,
            timestamp: "Hace 2 minutos",
            blockNumber: 4210984,
            type: 'Royalty Contract'
        },
        {
            hash: "0x88BC39DAEE77B08C3F5D6C789D4A6E245F1122A1",
            from: "Sovereign Node Node-Beta6",
            to: "LuminaX Reserve Fund",
            amount: 320.50,
            currency: 'LUMX',
            status: 'success',
            gasUsed: 45000,
            timestamp: "Hace 10 minutos",
            blockNumber: 4210981,
            type: 'Sovereign Node Payout'
        },
        {
            hash: "0x91DC40EA88A110CF44D5E7F789D4B6C25C1122C2",
            from: "Colombia Legal Unit",
            to: "LuminaOfSol Delaware LLC (Licensing CIIU 6201)",
            amount: 15431800,
            currency: 'COP',
            status: 'success',
            gasUsed: 31250,
            timestamp: "Hace 25 minutos",
            blockNumber: 4210977,
            type: 'Intellectual Property Fee'
        },
        {
            hash: "0x12EA50DA99B220DF55E6F8F789D4C6C35D1122D3",
            from: "Wise USD Depot",
            to: "Dian Compliance Enclave",
            amount: 1250.00,
            currency: 'USD',
            status: 'success',
            gasUsed: 21800,
            timestamp: "Hace 1 hora",
            blockNumber: 4210940,
            type: 'Intellectual Property Fee'
        }
    ];
};

/**
 * Genera de forma segura una transacción aleatoria simulada de regalías que imita una llamada Web3 RPC en tiempo real.
 */
export const generateIncomingBlockchainTx = (currentBlock: number): BlockchainTx => {
    const randomVal = Math.random();
    let amount = 100 + Math.random() * 1200;
    let currency: 'USD' | 'LUMX' | 'COP' = 'USD';
    let type: 'Royalty Contract' | 'Intellectual Property Fee' | 'Sovereign Node Payout' = 'Royalty Contract';
    let from = 'Global Distributor Enclave';

    if (randomVal > 0.65) {
        amount = Math.floor(450000 + Math.random() * 2500000);
        currency = 'COP';
        type = 'Intellectual Property Fee';
        from = 'Siigo Local Integration Hub';
    } else if (randomVal > 0.3) {
        amount = parseFloat((12 + Math.random() * 65).toFixed(2));
        currency = 'LUMX';
        type = 'Sovereign Node Payout';
        from = 'Vertex AI Node-Alpha';
    }

    const rawHash = '0x' + Array.from({ length: 40 }, () => 
        Math.floor(Math.random() * 16).toString(16)
    ).join('').toUpperCase();

    return {
        hash: rawHash,
        from,
        to: "Jhoana Cabana Enclave Secure",
        amount,
        currency,
        status: 'success',
        gasUsed: Math.floor(21000 + Math.random() * 18000),
        timestamp: "Justo ahora",
        blockNumber: currentBlock + 1,
        type
    };
};

/**
 * Monitorea el estado general de la red blockchain LuminaX Muisca Chain.
 */
export const fetchNetworkStatus = async (): Promise<NetworkStatus> => {
    return {
        blockHeight: 4210984,
        gasPriceGwei: parseFloat((18 + Math.random() * 15).toFixed(1)),
        activeNodes: 12,
        syncProgress: 100,
        rpcStatus: 'online'
    };
};
