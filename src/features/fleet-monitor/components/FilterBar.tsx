import { type ServerStatus } from '../types/fleet.types';

export type FilterOption = ServerStatus | 'All';

interface FilterBarProps {
    searchQuery: string;
    onSearchChange: (query: string) => void;
    currentFilter: FilterOption;
    onFilterChange: (status: FilterOption) => void;
    overloadedCount: number;
}

export const FilterBar = ({
    searchQuery,
    onSearchChange,
    currentFilter,
    onFilterChange,
    overloadedCount,
}: FilterBarProps) => {
    const options: FilterOption[] = ['All', 'Online', 'Overloaded', 'Scaling', 'Offline'];

    return (
        <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center mb-8 p-1.5 bg-gray-50/50 border border-gray-200 rounded-xl">

            {/* 1. High-Precision Search Axis */}
            <div className="relative w-full md:w-72">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search servers by name..."
                    className="w-full py-2 pl-9 pr-4 text-sm bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-shadow placeholder:text-gray-400"
                />
            </div>

            {/* 2. Status Segmented Control */}
            <div className="flex p-1 space-x-1 bg-gray-100/80 border border-gray-200 rounded-lg w-full md:w-auto overflow-x-auto hide-scrollbar">
                {options.map((option) => {
                    const isSelected = currentFilter === option;
                    const isOverloadedTab = option === 'Overloaded';
                    const hasOverloadedServers = isOverloadedTab && overloadedCount > 0;

                    return (
                        <button
                            key={option}
                            onClick={() => onFilterChange(option)}
                            className={`
                relative flex items-center justify-center px-4 py-1.5 text-sm font-medium rounded-md transition-all duration-200 whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-black
                ${isSelected
                                    ? 'bg-white text-gray-900 shadow-sm ring-1 ring-gray-200/50'
                                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200/50'
                                }
              `}
                        >
                            {option}

                            {/* Proactive Metric Badge for Overloaded State */}
                            {hasOverloadedServers && (
                                <span className="ml-2 flex items-center justify-center min-w-[20px] h-5 px-1.5 text-[10px] font-bold text-rose-700 bg-rose-100 rounded-full">
                                    {overloadedCount}
                                </span>
                            )}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};