import { internalAuditLog } from './InternalAuditService';

/**
 * @deprecated Use internalAuditLog from './InternalAuditService' instead.
 * Maintaining for backward compatibility.
 */
export const logAuditAction = async (
    actionType: string,
    entity: string,
    entityId: string,
    details: string
): Promise<void> => {
    // Mapping old simple log to new structured log
    await internalAuditLog(
        'NEXUS_CORE',
        'INFO',
        actionType,
        { entity, entityId, details }
    );
};
