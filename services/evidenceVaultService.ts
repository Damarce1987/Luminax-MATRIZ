
export interface EvidenceItem {
    id: string;
    title: string;
    description: string;
    timestamp: string;
    encrypted: boolean;
}

export const getEvidenceItems = async (): Promise<EvidenceItem[]> => {
    return [
        { id: '1', title: 'Legal Log A', description: 'Encrypted administrative log', timestamp: '2026-05-08', encrypted: true }
    ];
};
