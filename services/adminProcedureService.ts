
export interface AdminProcedure {
    id: string;
    name: string;
    type: 'SIC' | 'ANE' | 'Notary';
    deadline: string;
    status: 'Pending' | 'InProgress' | 'Completed';
}

export const getProcedures = async (): Promise<AdminProcedure[]> => {
    return [
        { id: '1', name: 'SIC Trademark Filing', type: 'SIC', deadline: '2026-06-01', status: 'InProgress' },
        { id: '2', name: 'ANE Spectrum License', type: 'ANE', deadline: '2026-07-15', status: 'Pending' }
    ];
};
