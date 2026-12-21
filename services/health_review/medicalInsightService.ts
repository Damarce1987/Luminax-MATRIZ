export const getMedicalInsights = async (focus: 'Oncology' | 'Virology') => {
    // Simulación de análisis médico
    return {
        focus,
        insights: [
            { id: 1, formula: 'L-NEX-01', impact: 'High' },
            { id: 2, formula: 'V-PRO-99', impact: 'Critical' }
        ]
    };
};
