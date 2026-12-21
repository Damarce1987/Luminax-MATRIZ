import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, auth } from './firebaseInit';
import { handleFirestoreError, OperationType } from './firestoreErrorHandler';

export type FeedbackType = 'bug' | 'suggestion' | 'improvement' | 'other';
export type FeedbackSeverity = 'low' | 'medium' | 'high' | 'critical';

export interface UserFeedback {
    userId?: string;
    userEmail?: string;
    type: FeedbackType;
    severity: FeedbackSeverity;
    message: string;
    context?: string;
    assignedOwner?: string;
}

export const submitFeedback = async (feedback: UserFeedback): Promise<string> => {
    const feedbackPath = 'feedback';
    try {
        const docRef = await addDoc(collection(db, feedbackPath), {
            ...feedback,
            userId: auth.currentUser?.uid || null,
            userEmail: auth.currentUser?.email || null,
            timestamp: serverTimestamp(),
            status: 'new'
        });
        return docRef.id;
    } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, feedbackPath);
        throw error;
    }
};
