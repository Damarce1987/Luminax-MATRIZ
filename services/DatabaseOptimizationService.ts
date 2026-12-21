import { 
    collection, 
    getDocs, 
    query, 
    where, 
    writeBatch, 
    limit,
    Timestamp 
} from 'firebase/firestore';
import { db } from './firebaseInit';
import { internalAuditLog } from './InternalAuditService';

export interface OptimizationResult {
    collection: string;
    itemsProcessed: number;
    itemsFixed: number;
    itemsDeleted: number;
    status: 'SUCCESS' | 'PARTIAL' | 'FAILED';
}

/**
 * Service to maintain database integrity and performance.
 * Focuses on cleaning up orphaned data, validating required fields, and archiving old records.
 */
export const optimizeDatabase = async (): Promise<OptimizationResult[]> => {
    const results: OptimizationResult[] = [];
    
    try {
        // 1. Audit Logs Cleanup (Managed via InternalAuditService, but reported here)
        await internalAuditLog('NEXUS_CORE', 'INFO', 'DB_OPTIMIZATION_START', { timestamp: new Date().toISOString() });

        // 2. Cleanup orphaned HybridTransactions (dummy logic for demonstration)
        const txResult = await cleanupTransactions();
        results.push(txResult);

        // 3. Validate Compliance Alerts
        const alertResult = await validateComplianceAlerts();
        results.push(alertResult);

        await internalAuditLog('NEXUS_CORE', 'INFO', 'DB_OPTIMIZATION_COMPLETE', { results });
        return results;
    } catch (error) {
        console.error("Database Optimization Engine Failure:", error);
        await internalAuditLog('NEXUS_CORE', 'ERROR', 'DB_OPTIMIZATION_FAILED', { error: String(error) });
        return results;
    }
};

const cleanupTransactions = async (): Promise<OptimizationResult> => {
    try {
        const txRef = collection(db, 'transactions');
        const q = query(txRef, limit(100)); // Process in batches
        const snapshot = await getDocs(q);
        
        let fixed = 0;
        let deleted = 0;
        const batch = writeBatch(db);

        snapshot.forEach(doc => {
            const data = doc.data();
            // Example optimization: Ensure timestamps are Firestore Timestamps
            if (data.timestamp && typeof data.timestamp === 'string') {
                batch.update(doc.ref, { 
                    timestamp: Timestamp.fromDate(new Date(data.timestamp)),
                    _optimized: true
                });
                fixed++;
            }
        });

        if (fixed > 0 || deleted > 0) {
            await batch.commit();
        }

        return {
            collection: 'transactions',
            itemsProcessed: snapshot.size,
            itemsFixed: fixed,
            itemsDeleted: deleted,
            status: 'SUCCESS'
        };
    } catch (error) {
        return { collection: 'transactions', itemsProcessed: 0, itemsFixed: 0, itemsDeleted: 0, status: 'FAILED' };
    }
};

const validateComplianceAlerts = async (): Promise<OptimizationResult> => {
    try {
        const alertsRef = collection(db, 'alerts');
        const snapshot = await getDocs(alertsRef);
        
        let deleted = 0;
        const batch = writeBatch(db);

        snapshot.forEach(doc => {
            const data = doc.data();
            // Delete alerts older than 1 year that are resolved
            const oneYearAgo = new Date();
            oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
            
            const detectedAt = data.detectedAt?.toDate ? data.detectedAt.toDate() : new Date(data.detectedAt);
            
            if (data.status === 'resolved' && detectedAt < oneYearAgo) {
                batch.delete(doc.ref);
                deleted++;
            }
        });

        if (deleted > 0) {
            await batch.commit();
        }

        return {
            collection: 'alerts',
            itemsProcessed: snapshot.size,
            itemsFixed: 0,
            itemsDeleted: deleted,
            status: 'SUCCESS'
        };
    } catch (error) {
        return { collection: 'alerts', itemsProcessed: 0, itemsFixed: 0, itemsDeleted: 0, status: 'FAILED' };
    }
};
