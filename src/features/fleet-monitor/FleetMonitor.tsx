import { useState, useMemo } from 'react';
import { useFleet } from './hooks/useFleet';
import { DashboardHeader } from './components/DashboardHeader';
import { FilterBar, type FilterOption } from './components/FilterBar';
import { ServerGrid } from './components/ServerGrid';

export const FleetMonitor = () => {
    // 1. Server State (from our custom hook)
    const { servers, isLoading, error, scaleServer, refresh } = useFleet();

    // 2. Local UI State
    const [searchQuery, setSearchQuery] = useState('');
    const [currentFilter, setCurrentFilter] = useState<FilterOption>('All');

    // 3. Derived State (Memoized to prevent unnecessary recalculations)
    const overloadedCount = useMemo(() =>
        servers.filter(s => s.status === 'Overloaded').length,
        [servers]);

    const filteredServers = useMemo(() => {
        return servers.filter((server) => {
            const matchesSearch = server.name.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesFilter = currentFilter === 'All' || server.status === currentFilter;
            return matchesSearch && matchesFilter;
        });
    }, [servers, searchQuery, currentFilter]);

    // 4. Render Pipeline
    return (
        <main className="min-h-screen bg-white text-gray-900 selection:bg-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">

                <DashboardHeader
                    totalCount={servers.length}
                    overloadedCount={overloadedCount}
                    onRefresh={refresh}
                    isRefreshing={isLoading}
                />

                <FilterBar
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    currentFilter={currentFilter}
                    onFilterChange={setCurrentFilter}
                    overloadedCount={overloadedCount}
                />

                <ServerGrid
                    servers={filteredServers}
                    isLoading={isLoading}
                    error={error}
                    onScale={scaleServer}
                />

            </div>
        </main>
    );
};