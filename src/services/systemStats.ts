import * as si from 'systeminformation';
import { SystemStats } from '../types';

export async function getSystemStats(): Promise<SystemStats> {
  const [cpuLoad, memory] = await Promise.all([
    si.currentLoad(),
    si.mem()
  ]);

  return {
    cpuUsage: Math.round(cpuLoad.currentLoad),
    memoryUsage: Math.round((memory.used / memory.total) * 100),
    memoryTotal: memory.total,
    memoryUsed: memory.used
  };
}

export function formatBytes(bytes: number): string {
  const gb = bytes / (1024 * 1024 * 1024);
  return `${gb.toFixed(1)} GB`;
}
