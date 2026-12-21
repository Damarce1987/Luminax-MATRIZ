import { doc, setDoc, serverTimestamp, collection, query, where, getDocs, deleteDoc, writeBatch } from 'firebase/firestore';
import { db, auth } from './firebaseInit';
import { handleFirestoreError, OperationType } from './firestoreErrorHandler';

export interface AuditLogRecord {
    id?: string;
    timestamp: any;
    userId: string;
    system: 'DIAN_CONNECTOR' | 'BLOCKCHAIN_LEGER' | 'NEXUS_CORE' | 'METRICS_AGGREGATOR' | 'SECURITY_VAULT' | 'AI_ORCHESTRATOR';
    level: 'INFO' | 'WARN' | 'ERROR' | 'SECURITY';
    action: string;
    details: any;
    sanitized: boolean;
}

/**
 * Highly secure masking algorithm to protect sensitive business and personal identifiers.
 */
export const sanitizeData = (data: any): any => {
    if (data === null || data === undefined) return data;

    if (typeof data === 'string') {
        const text = data.trim();

        // Email regex pattern matching
        const emailRegex = /^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/;
        if (emailRegex.test(text)) {
            const [local, domain] = text.split('@');
            const hiddenLocal = local.length > 2 ? local[0] + '*'.repeat(local.length - 2) + local[local.length - 1] : '*'.repeat(local.length);
            return `${hiddenLocal}@${domain}`;
        }

        // NIT / Doc numbers identification
        const nitRegex = /^\b\d{8,10}(-\d)?\b$/;
        if (nitRegex.test(text)) {
            const clean = text.replace(/[^0-9]/g, '');
            return `NIT-***${clean.substring(clean.length - 4)}`;
        }

        // Crypto wallet addresses
        if (text.startsWith('0x') && text.length > 15) {
            return `${text.substring(0, 6)}...${text.substring(text.length - 4)}`;
        }

        // Bearer / Token variables
        if (/bearer|token|secret|password|key/i.test(text) && text.length > 10) {
            return 'MASKED_SECURE_TOKEN';
        }

        return data;
    }

    if (Array.isArray(data)) {
        return data.map(item => sanitizeData(item));
    }

    if (typeof data === 'object') {
        const sanitizedObj: any = {};
        for (const key in data) {
            if (Object.prototype.hasOwnProperty.call(data, key)) {
                if (/email|correo|nit|identification|documento|address|token|key|password|jwt|auth|signature/i.test(key)) {
                    if (typeof data[key] === 'string') {
                        sanitizedObj[key] = sanitizeData(data[key]);
                    } else if (typeof data[key] === 'number') {
                        sanitizedObj[key] = `ID-***${String(data[key]).substring(String(data[key]).length - 3)}`;
                    } else {
                        sanitizedObj[key] = 'PROTECTED_SENSITIVE_FIELD';
                    }
                } else {
                    sanitizedObj[key] = sanitizeData(data[key]);
                }
            }
        }
        return sanitizedObj;
    }

    return data;
};

/**
 * Persists a standardized audit log into Firestore.
 */
export const internalAuditLog = async (
    system: AuditLogRecord['system'],
    level: AuditLogRecord['level'],
    action: string,
    rawDetails: any
): Promise<void> => {
    if (!auth.currentUser) return;

    try {
        const logId = `LOG-${Date.now()}-${auth.currentUser.uid.substring(0, 5)}`;
        const logRef = doc(db, 'audit_logs', logId);
        
        const details = sanitizeData(rawDetails);

        await setDoc(logRef, {
            userId: auth.currentUser.uid,
            system,
            level,
            action,
            details,
            sanitized: true,
            timestamp: serverTimestamp()
        });
    } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, 'audit_logs');
        console.error("Critical Failure in Internal Audit Engine:", error);
    }
};

/**
 * Data Cleaning Service: Removes old logs to optimize database storage.
 * Standard retention policy: 30 days.
 */
export const cleanupOldLogs = async (retentionDays: number = 30): Promise<number> => {
    try {
        const cutoff = new Date();
        cutoff.setDate(cutoff.getDate() - retentionDays);
        
        const logsRef = collection(db, 'audit_logs');
        const q = query(logsRef, where('timestamp', '<', cutoff));
        const querySnapshot = await getDocs(q);
        
        let deletedCount = 0;
        const batch = writeBatch(db);
        
        querySnapshot.forEach((doc) => {
            batch.delete(doc.ref);
            deletedCount++;
        });
        
        if (deletedCount > 0) {
            await batch.commit();
        }
        
        return deletedCount;
    } catch (error) {
        console.error("Audit Cleanup Failed:", error);
        return 0;
    }
};
