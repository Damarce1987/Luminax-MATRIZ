import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db, auth } from './firebaseInit';
import { handleFirestoreError, OperationType } from './firestoreErrorHandler';
import { logAuditAction } from './auditService';

export interface GovernanceDeclaration {
    declaredBy: string; // Jhoana Cabana Herrera
    cc: string; // 1042422227
    status: 'Autonomous' | 'Under Audit' | 'Locked';
    timestamp: any;
    legalJurisdiction: string;
    focusAreas: string[];
    operationalZone: string;
    startDate: string;
}

export interface GovernanceSystemState {
    mirrorAuditActive: boolean;
    privacyFrequencyLevel: 'Low' | 'Medium' | 'High';
    regulatoryVaultStatus: 'Synced' | 'Pending' | 'Locked';
    activeComplianceFrameworks: string[];
}

const GOVERNANCE_DOC_ID = 'official_declaration';
const SYSTEM_STATE_DOC_ID = 'system_state';
const PATH = 'system_governance';

export const getGovernanceDeclaration = async (): Promise<GovernanceDeclaration> => {
    const defaultDeclaration: GovernanceDeclaration = {
        declaredBy: 'JHOANA PAOLA CABANA HERRERA',
        cc: '1042422227-1',
        status: 'Autonomous',
        timestamp: null,
        legalJurisdiction: 'Global / Colombia Compliance (DIAN Verificado • RUT Actividades: 6201, 7210, 4791)',
        focusAreas: ['Software Dev (6201)', 'R&D Theoretical (7210)', 'Digital Commerce (4791)', 'Quantum AI', 'Bio-Tech', 'Mineral Discovery SaaS'],
        operationalZone: 'Barranquilla, Atlántico, Colombia (Sovereign Tech Hub)',
        startDate: '2026-03'
    };

    try {
        const docRef = doc(db, PATH, GOVERNANCE_DOC_ID);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return docSnap.data() as GovernanceDeclaration;
        }
        return defaultDeclaration;
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        if (message.includes('offline')) {
            console.warn("[LuminaX]: Client offline. Using cached/default governance declaration.");
            return defaultDeclaration;
        }
        handleFirestoreError(error, OperationType.GET, PATH);
        return defaultDeclaration;
    }
};

export const getGovernanceSystemState = async (): Promise<GovernanceSystemState> => {
    const defaultState: GovernanceSystemState = {
        mirrorAuditActive: true,
        privacyFrequencyLevel: 'High',
        regulatoryVaultStatus: 'Synced',
        activeComplianceFrameworks: ['ISO-27001', 'GDPR', 'Compliance ANNA-Sic']
    };

    try {
        const docRef = doc(db, PATH, SYSTEM_STATE_DOC_ID);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return docSnap.data() as GovernanceSystemState;
        }
        return defaultState;
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        if (message.includes('offline')) {
            console.warn("[LuminaX]: Client offline. Using cached/default governance state.");
            return defaultState;
        }
        handleFirestoreError(error, OperationType.GET, PATH);
        return defaultState;
    }
};

export const setGovernanceDeclaration = async (declaration: Omit<GovernanceDeclaration, 'timestamp'>): Promise<void> => {
    try {
        const docRef = doc(db, PATH, GOVERNANCE_DOC_ID);
        await setDoc(docRef, { 
            ...declaration, 
            timestamp: serverTimestamp() 
        });
        await logAuditAction('UPDATE_GOVERNANCE', PATH, GOVERNANCE_DOC_ID, `Status updated to ${declaration.status}`);
    } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, PATH);
        throw error;
    }
};
