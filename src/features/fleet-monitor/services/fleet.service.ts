import { type Server, FleetResponseSchema, ServerSchema } from '../types/fleet.types';

// ==========================================
// MOCK DATA SEED
// ==========================================
const MOCK_FLEET: Server[] = [
    { id: '11111111-1111-4111-a111-111111111111', name: 'prod-web-01', cpuUsage: 45, memoryUsage: 60, status: 'Online', region: 'us-east-1' },
    { id: '22222222-2222-4222-a222-222222222222', name: 'prod-web-02', cpuUsage: 92, memoryUsage: 88, status: 'Overloaded', region: 'us-east-1' },
    { id: '33333333-3333-4333-a333-333333333333', name: 'prod-db-01', cpuUsage: 12, memoryUsage: 35, status: 'Online', region: 'eu-central-1' },
    { id: '44444444-4444-4444-a444-444444444444', name: 'prod-db-02', cpuUsage: 95, memoryUsage: 91, status: 'Overloaded', region: 'eu-central-1' },
    { id: '55555555-5555-4555-a555-555555555555', name: 'worker-queue-01', cpuUsage: 25, memoryUsage: 40, status: 'Online', region: 'ap-northeast-1' },
    { id: '66666666-6666-4666-a666-666666666666', name: 'worker-queue-02', cpuUsage: 88, memoryUsage: 76, status: 'Overloaded', region: 'ap-northeast-1' },
    { id: '77777777-7777-4777-a777-777777777777', name: 'cache-redis-01', cpuUsage: 8, memoryUsage: 95, status: 'Online', region: 'us-west-2' },
    { id: '88888888-8888-4888-a888-888888888888', name: 'edge-proxy-01', cpuUsage: 100, memoryUsage: 99, status: 'Offline', region: 'global' },
    { id: '99999999-9999-4999-a999-999999999999', name: 'analytics-olap', cpuUsage: 65, memoryUsage: 50, status: 'Online', region: 'us-east-2' },
    { id: 'aaaaaaaa-aaaa-4aaa-aaaa-aaaaaaaaaaaa', name: 'ml-inference-01', cpuUsage: 15, memoryUsage: 22, status: 'Online', region: 'us-east-1' },
];

// Mutable state to simulate backend persistence during the session
let currentFleetState = [...MOCK_FLEET];

// Utility: Simulate network latency
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// ==========================================
// SERVICE METHODS
// ==========================================
export const fleetService = {

    /**
     * Fetches the current state of the server fleet.
     */
    async getFleet(): Promise<Server[]> {
        await delay(600); // Base network latency simulation

        // Parse through Zod to ensure our mock data respects the contract
        return FleetResponseSchema.parse(currentFleetState);
    },

    /**
     * Triggers a scaling event for a specific server.
     * Enforces the 2-second async delay before returning the 'Online' resolution.
     */
    async scaleServer(serverId: string): Promise<Server> {
        const serverIndex = currentFleetState.findIndex(s => s.id === serverId);
        if (serverIndex === -1) throw new Error(`Server ${serverId} not found`);

        const targetServer = currentFleetState[serverIndex];

        if (targetServer.status === 'Scaling') {
            throw new Error(`Server ${targetServer.name} is already scaling`);
        }

        // 1. Simulate the heavy background job (2 seconds)
        await delay(2000);

        // 2. Resolve the state (Load drops, status returns to Online)
        const scaledServer: Server = {
            ...targetServer,
            status: 'Online',
            cpuUsage: Math.floor(targetServer.cpuUsage * 0.4), // 60% drop in CPU load
            memoryUsage: Math.floor(targetServer.memoryUsage * 0.6), // 40% drop in Memory load
        };

        // 3. Persist in our mock "database"
        currentFleetState[serverIndex] = scaledServer;

        return ServerSchema.parse(scaledServer);
    }
};