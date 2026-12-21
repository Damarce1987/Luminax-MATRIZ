import { z } from 'zod';

export const PaleoTechSchema = z.object({
    id: z.string(),
    site: z.string(),
    type: z.string(),
    conductivity: z.string().optional(),
    function: z.string().optional(),
    resonance: z.string().optional(),
    throughput: z.string().optional(),
});

export const BioElectricMappingSchema = z.object({
    atmosphericModulation: z.string(),
    carbonIntelligence: z.string(),
    biomassPyrolysis: z.string(),
    soilSubstrateAnalysis: z.string(),
});

export const TelemetrySchema = z.object({
    project: z.string(),
    lastSync: z.string().datetime(),
    paleoTechArrays: z.array(PaleoTechSchema),
    sensors: z.array(z.object({
        id: z.string(),
        type: z.string(),
        value: z.number(),
        unit: z.string(),
        status: z.string(),
        detail: z.string(),
    })),
    efficiency: z.number(),
    bioElectricMapping: BioElectricMappingSchema,
    resonantSimulations: z.record(z.string(), z.string()),
    sovereignShield: z.record(z.string(), z.string()),
    roadmap: z.array(z.object({
        step: z.number(),
        task: z.string(),
        status: z.string(),
    })),
    infrastructure: z.record(z.string(), z.string()),
    operationalStatus: z.string(),
});

export type TelemetryData = z.infer<typeof TelemetrySchema>;

export const HealthShieldSchema = z.object({
    project: z.string(),
    tagline: z.string(),
    auditStatus: z.object({
        epsEndpointsMapped: z.number(),
        activeLeaksDetected: z.number(),
        integrityScore: z.number(),
    }),
    biomedicalIoT: z.array(z.object({
        deviceId: z.string(),
        subject: z.string(),
        heartRate: z.number(),
        oxygenSaturation: z.number(),
        status: z.string(),
    })),
    privacyEnclave: z.object({
        confidentialComputing: z.string(),
        ephemeralEchos: z.string(),
        sovereignIdentity: z.string(),
    }),
    roadmap: z.array(z.object({
        step: z.number(),
        task: z.string(),
        status: z.string(),
    })),
});

export type HealthShieldData = z.infer<typeof HealthShieldSchema>;

export const SovereignAssetSchema = z.object({
    project: z.string(),
    tagline: z.string(),
    assetAudit: z.object({
        cryptoAssets: z.number(),
        hardwareValue: z.number(),
        mineralReserves: z.number(),
        ledgerStatus: z.string(),
    }),
    customsCompliance: z.object({
        ocrProcessing: z.string(),
        manualDocsOrchestrated: z.number(),
        jurisdiction: z.string(),
    }),
    royaltyEngine: z.object({
        activeSmartContracts: z.number(),
        nextReinvestmentDate: z.string(),
        projectedYield2026: z.string(),
    }),
    globalJurisdiction: z.object({
        llcStatus: z.string(),
        provider: z.string(),
        taxCompliance: z.string(),
    }),
    privacyStatus: z.object({
        homomorphicEncryption: z.string(),
        zeroKnowledgeProofs: z.string(),
        edgeProcessing: z.string(),
    }),
    roadmap: z.array(z.object({
        step: z.number(),
        task: z.string(),
        status: z.string(),
    })),
});

export type SovereignAssetData = z.infer<typeof SovereignAssetSchema>;

export const validateTelemetry = (data: unknown): TelemetryData => {
    return TelemetrySchema.parse(data);
};

export const validateHealthShield = (data: unknown): HealthShieldData => {
    return HealthShieldSchema.parse(data);
};

export const validateSovereignAsset = (data: unknown): SovereignAssetData => {
    return SovereignAssetSchema.parse(data);
};

export interface SafeInternalValidationResult<T> {
    ok: boolean;
    estado_validacion: 'verificado_tecnico' | 'rechazado_incompleto';
    data?: T;
    campos_afectados: string[];
    detalle: string;
}

export function safeValidateSchema<T>(schema: z.ZodType<T>, data: unknown, schemaName: string): SafeInternalValidationResult<T> {
    const parsed = schema.safeParse(data);
    if (parsed.success) {
        return {
            ok: true,
            estado_validacion: 'verificado_tecnico',
            data: parsed.data,
            campos_afectados: [],
            detalle: `Esquema ${schemaName} validado de forma determinista sin autollenado.`
        };
    }
    const campos = parsed.error.issues.map((issue) => issue.path.join('.') || 'root');
    return {
        ok: false,
        estado_validacion: 'rechazado_incompleto',
        campos_afectados: campos,
        detalle: `Esquema ${schemaName} incompleto o inconsistente (${campos.join(', ')}). Enviado a cuarentena sin valores por defecto.`
    };
}

export {
    validateRegistroDeterminista,
    runCanaryIsolationSuite,
    type RegistroEstandarLumina,
    type DeterministicValidationResult,
    type QuarantineEntry
} from './deterministicValidatorService';

