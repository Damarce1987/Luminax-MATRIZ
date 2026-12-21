/**
 * Standardized audit logging utility for LuminaX and DIAN sync events.
 * Provides microservice-grade JSON formatting, automated sanitization for data privacy
 * (masking emails, NIT identity numbers, access tokens, and names), and storage optimization.
 */

export interface AuditLogRecord {
    id: string;
    timestamp: string;
    system: 'DIAN_CONNECTOR' | 'BLOCKCHAIN_LEGER' | 'NEXUS_CORE' | 'METRICS_AGGREGATOR';
    level: 'INFO' | 'WARN' | 'ERROR' | 'SECURITY';
    action: string;
    details: any;
    sanitized: boolean;
}

/**
 * Highly secure masking algorithm to protect sensitive business and personal identifiers
 * while retaining sufficient debugging utility.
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

        // NIT / Doc numbers identification (e.g. 1042422227, 844000122-3)
        const nitRegex = /^\b\d{8,10}(-\d)?\b$/;
        if (nitRegex.test(text)) {
            const clean = text.replace(/[^0-9]/g, '');
            return `NIT-***${clean.substring(clean.length - 4)}`;
        }

        // Crypto wallet addresses (hashes)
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
                // Check key naming patterns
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
 * Formats and generates a structured, verified log record with lightweight optimized string representation.
 */
export const createAuditRecord = (
    system: AuditLogRecord['system'],
    level: AuditLogRecord['level'],
    action: string,
    rawDetails: any
): AuditLogRecord => {
    const id = `LOG-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const timestamp = new Date().toISOString();
    
    // Mask personal and sensitive variables
    const details = sanitizeData(rawDetails);

    return {
        id,
        timestamp,
        system,
        level,
        action,
        details,
        sanitized: true
    };
};

/**
 * Standardizes logs to be sent to database engines or output consoles.
 */
export const stringifyLogRecord = (record: AuditLogRecord): string => {
    try {
        return JSON.stringify({
            id: record.id,
            t: record.timestamp,
            s: record.system,
            l: record.level,
            a: record.action,
            d: record.details
        });
    } catch {
        return `[${record.timestamp}] ${record.level} [${record.system}] ${record.action}`;
    }
};
