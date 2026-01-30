import * as contrib from 'blessed-contrib';
import { Widgets } from 'blessed';
import { getSystemStats, formatBytes } from '../services/systemStats';

export interface SystemMonitorWidgets {
  cpuGauge: contrib.Widgets.DonutElement;
  memGauge: contrib.Widgets.DonutElement;
  updateInterval: NodeJS.Timeout;
}

function getColor(percentage: number): string {
  if (percentage < 50) return 'green';
  if (percentage < 80) return 'yellow';
  return 'red';
}

export function createSystemMonitor(
  grid: contrib.grid,
  row: number,
  col: number
): SystemMonitorWidgets {
  const cpuGauge = grid.set(row, col, 2, 3, contrib.donut, {
    label: ' CPU Usage ',
    radius: 10,
    arcWidth: 3,
    remainColor: 'black',
    yPadding: 2,
    border: {
      type: 'line',
      fg: 'cyan'
    }
  });

  const memGauge = grid.set(row, col + 3, 2, 3, contrib.donut, {
    label: ' Memory Usage ',
    radius: 10,
    arcWidth: 3,
    remainColor: 'black',
    yPadding: 2,
    border: {
      type: 'line',
      fg: 'cyan'
    }
  });

  async function update() {
    try {
      const stats = await getSystemStats();

      cpuGauge.setData([
        { percent: stats.cpuUsage / 100, label: `${stats.cpuUsage}%`, color: getColor(stats.cpuUsage) }
      ]);

      const memLabel = `${stats.memoryUsage}% (${formatBytes(stats.memoryUsed)}/${formatBytes(stats.memoryTotal)})`;
      memGauge.setData([
        { percent: stats.memoryUsage / 100, label: `${stats.memoryUsage}%`, color: getColor(stats.memoryUsage) }
      ]);

      (cpuGauge.screen as Widgets.Screen).render();
    } catch (error) {
      // Silently handle errors
    }
  }

  // Initial update
  update();

  // Update every 2 seconds
  const updateInterval = setInterval(update, 2000);

  return { cpuGauge, memGauge, updateInterval };
}
