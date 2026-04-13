import { z } from 'zod';

// 1. Core Status Enum
export const ServerStatusSchema = z.enum(['Online', 'Overloaded', 'Scaling', 'Offline']);

// 2. Main Entity Schema
export const ServerSchema = z.object({
    id: z.string().uuid(),
    name: z.string().min(3),
    cpuUsage: z.number().min(0).max(100),
    memoryUsage: z.number().min(0).max(100),
    status: ServerStatusSchema,
    region: z.string().min(1),
});

// 3. Inferred TypeScript Types
export type ServerStatus = z.infer<typeof ServerStatusSchema>;
export type Server = z.infer<typeof ServerSchema>;

// 4. API Response DTOs
export const FleetResponseSchema = z.array(ServerSchema);
export type FleetResponse = z.infer<typeof FleetResponseSchema>;