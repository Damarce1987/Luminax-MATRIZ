
export interface UnescoElement {
    id: string;
    name: string;
    region: string;
    year: number;
    description: string;
    vibrationalFrequency: string;
    protectionStatus: 'High' | 'Critical' | 'Sovereign';
}

export const getUnescoHeritage = async (): Promise<UnescoElement[]> => {
    return [
        {
            id: 'unesco-001',
            name: 'Sistema Ancestral de Conocimiento de la Sierra Nevada',
            region: 'Sierra Nevada de Santa Marta (Kogui, Arhuaco, Wiwa, Kankuamo)',
            year: 2022,
            description: 'Ley de Origen y conocimientos para el mantenimiento del equilibrio del Mundo.',
            vibrationalFrequency: 'Pure Ancient / Zero Point',
            protectionStatus: 'Sovereign'
        },
        {
            id: 'unesco-002',
            name: 'Música de Marimba y Cantos Tradicionales',
            region: 'Pacífico Sur',
            year: 2015,
            description: 'Frecuencias sonoras para la sanación y la conexión espiritual.',
            vibrationalFrequency: '432Hz Resonant / Water Element',
            protectionStatus: 'High'
        },
        {
            id: 'unesco-003',
            name: 'Espacio Cultural de Palenque de San Basilio',
            region: 'Bolívar',
            year: 2005,
            description: 'Primer pueblo libre de América, sistema de organización social y ritual.',
            vibrationalFrequency: 'Freedom Echo / Root Frequency',
            protectionStatus: 'Sovereign'
        },
        {
            id: 'unesco-004',
            name: 'Conocimientos de los Jaguares de Yuruparí',
            region: 'Amazonas',
            year: 2011,
            description: 'Saberes tradicionales para la gestión del territorio y la salud natural.',
            vibrationalFrequency: 'Deep Jungle / Neural Sync',
            protectionStatus: 'Critical'
        }
    ];
};
