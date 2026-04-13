import { useState, useEffect, useCallback } from 'react';
import { type Server } from '../types/fleet.types';
import { fleetService } from '../services/fleet.service';

export const useTheme = () => {
    const [isDark, setIsDark] = useState<boolean>(() => {
        // Check local storage or system preference on initial load
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('theme');
            if (saved) return saved === 'dark';
            return window.matchMedia('(prefers-color-scheme: dark)').matches;
        }
        return false;
    });

    useEffect(() => {
        const root = window.document.documentElement;
        if (isDark) {
            root.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            root.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [isDark]);

    const toggleTheme = () => setIsDark(!isDark);

    return { isDark, toggleTheme };
};

export const useFleet = () => {
    const [servers, setServers] = useState<Server[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<Error | null>(null);

    const fetchFleet = useCallback(async () => {
        try {
            setIsLoading(true);
            setError(null);
            const data = await fleetService.getFleet();
            setServers(data);
        } catch (err) {
            setError(err instanceof Error ? err : new Error('Failed to fetch fleet data.'));
        } finally {
            setIsLoading(false);
        }
    }, []);

    // Initial load
    useEffect(() => {
        fetchFleet();
    }, [fetchFleet]);

    /**
     * Orchestrates the optimistic UI update and the backend mutation.
     */
    const handleScaleServer = async (serverId: string) => {
        // 1. Optimistic Update: Instantly transition UI to 'Scaling'
        setServers((currentServers) =>
            currentServers.map((server) =>
                server.id === serverId ? { ...server, status: 'Scaling' } : server
            )
        );

        try {
            // 2. Await the actual service mutation (2-second simulated delay)
            const scaledServer = await fleetService.scaleServer(serverId);

            // 3. Commit: Replace the optimistic state with the verified backend response
            setServers((currentServers) =>
                currentServers.map((server) =>
                    server.id === serverId ? scaledServer : server
                )
            );
        } catch (err) {
            // 4. Rollback: If the network request fails, restore state from the source of truth
            await fetchFleet();
            throw err; // Bubble the error up so the UI can trigger a toast/alert
        }
    };

    return {
        servers,
        isLoading,
        error,
        scaleServer: handleScaleServer,
        refresh: fetchFleet,
    };
};