export interface Transaction {
    id: string;
    description: string;
    amount: number;
    type: 'INCOME' | 'EXPENSE' | 'TAX';
    status: 'PENDING' | 'RECONCILED';
}

export const getFinancialSummary = async () => {
    // Simulación de conciliación financiera en tiempo real
    return {
        totalIncome: 1250000,
        totalExpenses: 450000,
        pendingTaxes: 85000,
        transactions: [
            { id: 'tx_1', description: 'Servicio Nube Cuántica', amount: -200000, type: 'EXPENSE', status: 'RECONCILED' },
            { id: 'tx_2', description: 'Financiamiento LuminaOfSol', amount: 800000, type: 'INCOME', status: 'RECONCILED' },
            { id: 'tx_3', description: 'Impuesto Territorial', amount: -85000, type: 'TAX', status: 'PENDING' }
        ]
    };
};
