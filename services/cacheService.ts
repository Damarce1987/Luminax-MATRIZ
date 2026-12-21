
/**
 * LuminaX Cache & Traffic Manager
 * Handles automatic data persistence and API traffic optimization.
 */

interface CacheEntry<T> {
    data: T;
    timestamp: number;
    expiry: number;
}

const DEFAULT_EXPIRY = 1000 * 60 * 30; // 30 minutes

export const cacheService = {
    set: <T>(key: string, data: T, expiry: number = DEFAULT_EXPIRY) => {
        try {
            const entry: CacheEntry<T> = {
                data,
                timestamp: Date.now(),
                expiry
            };
            localStorage.setItem(`lx_cache_${key}`, JSON.stringify(entry));
        } catch (e) {
            console.warn("[LuminaX Cache] Failed to save:", e);
        }
    },

    get: <T>(key: string): T | null => {
        try {
            const stored = localStorage.getItem(`lx_cache_${key}`);
            if (!stored) return null;

            const entry: CacheEntry<T> = JSON.parse(stored);
            const isExpired = Date.now() - entry.timestamp > entry.expiry;

            if (isExpired) {
                localStorage.removeItem(`lx_cache_${key}`);
                return null;
            }

            return entry.data;
        } catch (e) {
            return null;
        }
    },

    clear: () => localStorage.clear(),

    /**
     * Navigation History Tracker
     */
    trackNavigation: (path: string) => {
        const history = cacheService.getHistory();
        const filtered = history.filter(p => p !== path);
        const newHistory = [path, ...filtered].slice(0, 15);
        localStorage.setItem('lx_nav_history', JSON.stringify(newHistory));
    },

    getHistory: (): string[] => {
        const stored = localStorage.getItem('lx_nav_history');
        return stored ? JSON.parse(stored) : [];
    }
};
