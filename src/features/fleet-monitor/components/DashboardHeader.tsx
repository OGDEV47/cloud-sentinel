interface DashboardHeaderProps {
    totalCount: number;
    overloadedCount: number;
    onRefresh: () => void;
    isRefreshing: boolean;
}

export const DashboardHeader = ({
    totalCount,
    overloadedCount,
    onRefresh,
    isRefreshing,
}: DashboardHeaderProps) => {
    const healthPercentage = totalCount === 0
        ? 100
        : Math.round(((totalCount - overloadedCount) / totalCount) * 100);

    return (
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 pb-6 border-b border-gray-200">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-gray-900">Cloud Sentinel</h1>
                <p className="text-sm text-gray-500 mt-1">
                    Global fleet telemetry and compute orchestration.
                </p>

                {/* Macro Health Indicator */}
                <div className="flex items-center gap-3 mt-4">
                    <span className="text-3xl font-black tracking-tighter text-gray-900">
                        {healthPercentage}%
                    </span>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-gray-900 uppercase tracking-wider">
                            System Health
                        </span>
                        <span className="text-xs text-gray-500">
                            {overloadedCount} of {totalCount} nodes degraded
                        </span>
                    </div>
                </div>
            </div>

            <button
                onClick={onRefresh}
                disabled={isRefreshing}
                className="mt-6 md:mt-0 flex items-center justify-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
                <svg
                    className={`w-4 h-4 mr-2 text-gray-500 ${isRefreshing ? 'animate-spin' : ''}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                {isRefreshing ? 'Syncing...' : 'Sync Telemetry'}
            </button>
        </header>
    );
};