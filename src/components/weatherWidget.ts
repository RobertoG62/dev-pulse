import * as blessed from 'blessed';
import * as contrib from 'blessed-contrib';
import { fetchWeather } from '../services/weatherApi';

export interface WeatherWidgetElements {
  box: blessed.Widgets.BoxElement;
  updateInterval: NodeJS.Timeout;
  refresh: () => Promise<void>;
}

export function createWeatherWidget(
  grid: contrib.grid,
  row: number,
  col: number,
  colSpan: number = 3
): WeatherWidgetElements {
  const box = grid.set(row, col, 2, colSpan, blessed.box, {
    label: ' Weather ',
    tags: true,
    border: {
      type: 'line',
      fg: 'blue'
    },
    style: {
      fg: 'white',
      border: {
        fg: 'blue'
      }
    },
    padding: {
      left: 1,
      right: 1,
      top: 0
    },
    valign: 'middle'
  });

  async function refresh() {
    try {
      box.setContent('{center}{blue-fg}Loading weather...{/blue-fg}{/center}');
      (box.screen as blessed.Widgets.Screen).render();

      const weather = await fetchWeather();

      const tempColor = weather.temperature > 25 ? 'red' : weather.temperature < 10 ? 'cyan' : 'green';

      const content = [
        `{center}{bold}${weather.icon}  ${weather.location}{/bold}{/center}`,
        ``,
        `{center}{${tempColor}-fg}{bold}${weather.temperature}°C{/bold}{/${tempColor}-fg} (feels ${weather.feelsLike}°C){/center}`,
        `{center}${weather.condition}{/center}`,
        `{center}{gray-fg}💧 ${weather.humidity}%  💨 ${weather.windSpeed} km/h{/gray-fg}{/center}`
      ].join('\n');

      box.setContent(content);
    } catch (error) {
      box.setContent('{center}{yellow-fg}Weather unavailable\nPress [w] to retry{/yellow-fg}{/center}');
    }

    (box.screen as blessed.Widgets.Screen).render();
  }

  // Initial load with small delay to ensure screen is ready
  setTimeout(refresh, 500);

  // Update every 10 minutes
  const updateInterval = setInterval(refresh, 600000);

  return { box, updateInterval, refresh };
}
