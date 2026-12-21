
export interface LineageNode {
    id: string;
    name: string;
    type: 'Person' | 'Technology' | 'AncestralRecord';
    description: string;
    connectionStrength: number;
}

export interface LineageConnection {
    source: string;
    target: string;
    relation: string;
}

export const getLinajeGraph = async (): Promise<{ nodes: LineageNode[]; connections: LineageConnection[] }> => {
    // Simulating graph data
    return {
        nodes: [
            { id: 'node-1', name: 'Jhoana Cabana', type: 'Person', description: 'Titular de Derechos / Linaje Central', connectionStrength: 1 },
            { id: 'node-2', name: 'LuminaX AIM', type: 'Technology', description: 'Arquitectura de Inteligencia Artificial', connectionStrength: 0.9 },
            { id: 'node-3', name: 'Legado Ancestral', type: 'AncestralRecord', description: 'Registro pre-adámico de resonancia', connectionStrength: 0.8 },
        ],
        connections: [
            { source: 'node-1', target: 'node-2', relation: 'Creadora / Arquitecta' },
            { source: 'node-1', target: 'node-3', relation: 'Guardiana' },
            { source: 'node-2', target: 'node-3', relation: 'Decodificador de Frecuencia' }
        ]
    };
};
