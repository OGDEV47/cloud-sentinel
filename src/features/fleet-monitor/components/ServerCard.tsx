import { type Server } from '../types/fleet.types';

interface ServerCardProps {
    server: Server;
    onScale: (id: string) => void;
}

export const ServerCard = ({ server, onScale }: ServerCardProps) => {
    const isScaling = server.status === 'Scaling';
    const isOffline = server.status === 'Offline';

    // UI mapping for statuses to keep the render block clean
    const getStatusBadge = () => {
        switch (server.status) {
            case 'Online':
                return 'bg-emerald-50 text-emerald-700 border-emerald-200';
            case 'Overloaded':
                return 'bg-rose-50 text-rose-700 border-rose-200';
            case 'Scaling':
                return 'bg-blue-50 text-blue-700 border-blue-200 animate-pulse';
            case 'Offline':
                return 'bg-gray-50 text-gray-600 border-gray-200';
            default:
                return 'bg-gray-50 text-gray-600';
        }
    };

    // Helper to visually flag danger zones in the progress bars
    const getMetricColor = (value: number) =>
        value >= 90 ? 'bg-rose-500' : 'bg-gray-900';

    return (
        <div className="flex flex-col p-5 bg-white border border-gray-200 rounded-xl shadow-sm transition-shadow hover:shadow-md">

            {/* 1. Header & Status */}
            <div className="flex items-start justify-between mb-5">
                <div>
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{server.name}</h3>
                    <p className="text-xs font-medium text-gray-500 mt-0.5">{server.region}</p>
                </div>
                <span className={`px-2.5 py-1 text-[11px] font-semibold tracking-wide uppercase border rounded-full ${getStatusBadge()}`}>
                    {server.status}
                </span>
            </div>

            {/* 2. Telemetry Metrics */}
            <div className="space-y-4 mb-6">
                <div>
                    <div className="flex justify-between text-xs mb-1.5">
                        <span className="font-medium text-gray-600">CPU Usage</span>
                        <span className="font-medium text-gray-900">{server.cpuUsage}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                        <div
                            className={`h-full rounded-full transition-all duration-500 ease-out ${getMetricColor(server.cpuUsage)}`}
                            style={{ width: `${server.cpuUsage}%` }}
                        />
                    </div>
                </div>

                <div>
                    <div className="flex justify-between text-xs mb-1.5">
                        <span className="font-medium text-gray-600">Memory Allocation</span>
                        <span className="font-medium text-gray-900">{server.memoryUsage}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div
                            className={`h-full rounded-full transition-all duration-500 ease-out ${getMetricColor(server.memoryUsage)}`}
                            style={{ width: `${server.memoryUsage}%` }}
                        />
                    </div>
                </div>
            </div>

            {/* 3. Action Boundary */}
            <button
                onClick={() => onScale(server.id)}
                disabled={isScaling || isOffline}
                aria-label={isScaling ? `Scaling ${server.name}` : `Scale up ${server.name}`}
                className="mt-auto w-full py-2 px-4 text-sm font-medium rounded-lg transition-colors bg-black text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200 disabled:bg-gray-100 disabled:text-gray-400 disabled:border disabled:border-gray-200 dark:disabled:bg-gray-800 dark:disabled:text-gray-500 dark:disabled:border-gray-700"
            >
                {isScaling ? 'Scaling...' : 'Scale Up'}
            </button>

        </div>
    );
};