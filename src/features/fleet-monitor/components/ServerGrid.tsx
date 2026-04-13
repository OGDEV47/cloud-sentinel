import { type Server } from '../types/fleet.types';
import { ServerCard } from './ServerCard';

interface ServerGridProps {
    servers: Server[];
    isLoading: boolean;
    error: Error | null;
    onScale: (id: string) => void;
}

export const ServerGrid = ({ servers, isLoading, error, onScale }: ServerGridProps) => {
    // ---------------------------------------------------------------------------
    // 1. ERROR STATE
    // ---------------------------------------------------------------------------
    if (error) {
        return (
            <div className="p-6 bg-rose-50 border border-rose-200 rounded-xl text-center">
                <h3 className="text-sm font-semibold text-rose-800 mb-1">Fleet Telemetry Failed</h3>
                <p className="text-sm text-rose-600">{error.message}</p>
            </div>
        );
    }

    // ---------------------------------------------------------------------------
    // 2. LOADING STATE (Skeleton UI)
    // ---------------------------------------------------------------------------
    if (isLoading) {
        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {Array.from({ length: 8 }).map((_, idx) => (
                    <div key={`skeleton-${idx}`} className="flex flex-col p-5 bg-white border border-gray-100 rounded-xl shadow-sm animate-pulse h-[220px]">
                        <div className="flex justify-between mb-5">
                            <div className="space-y-2">
                                <div className="w-24 h-4 bg-gray-200 rounded" />
                                <div className="w-16 h-3 bg-gray-100 rounded" />
                            </div>
                            <div className="w-16 h-6 bg-gray-200 rounded-full" />
                        </div>
                        <div className="space-y-4 mb-6">
                            <div className="w-full h-8 bg-gray-100 rounded" />
                            <div className="w-full h-8 bg-gray-100 rounded" />
                        </div>
                        <div className="mt-auto w-full h-9 bg-gray-200 rounded-lg" />
                    </div>
                ))}
            </div>
        );
    }

    // ---------------------------------------------------------------------------
    // 3. EMPTY STATE
    // ---------------------------------------------------------------------------
    if (servers.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center p-12 bg-gray-50 border border-gray-200 border-dashed rounded-xl">
                <svg className="w-12 h-12 text-gray-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                </svg>
                <h3 className="text-sm font-semibold text-gray-900 mb-1">No servers found</h3>
                <p className="text-sm text-gray-500">The current filter criteria matched no active nodes in the fleet.</p>
            </div>
        );
    }

    // ---------------------------------------------------------------------------
    // 4. DATA STATE (Responsive Grid)
    // ---------------------------------------------------------------------------
    return (
        <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            role="region"
            aria-label="Server Fleet Grid"
        >
            {servers.map((server) => (
                <ServerCard
                    key={server.id}
                    server={server}
                    onScale={onScale}
                />
            ))}
        </div>
    );
};