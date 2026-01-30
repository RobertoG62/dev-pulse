import * as blessed from 'blessed';
import * as contrib from 'blessed-contrib';
import { fetchCryptoPrices, formatPrice, formatChange } from '../services/cryptoApi';

export interface CryptoWidgetElements {
  box: blessed.Widgets.BoxElement;
  updateInterval: NodeJS.Timeout;
  refresh: () => Promise<void>;
}

export function createCryptoWidget(
  grid: contrib.grid,
  row: number,
  col: number,
  colSpan: number = 6
): CryptoWidgetElements {
  const box = grid.set(row, col, 2, colSpan, blessed.box, {
    label: ' Crypto Pulse ',
    tags: true,
    border: {
      type: 'line',
      fg: 'yellow'
    },
    style: {
      fg: 'white',
      border: {
        fg: 'yellow'
      }
    },
    padding: {
      left: 2,
      right: 2,
      top: 0
    },
    valign: 'middle'
  });

  async function refresh() {
    try {
      const prices = await fetchCryptoPrices();

      const btcColor = prices.btcChange24h >= 0 ? 'green' : 'red';
      const ethColor = prices.ethChange24h >= 0 ? 'green' : 'red';
      const btcArrow = prices.btcChange24h >= 0 ? '▲' : '▼';
      const ethArrow = prices.ethChange24h >= 0 ? '▲' : '▼';

      const content = [
        `  {bold}{yellow-fg}BTC{/yellow-fg}{/bold}  ${formatPrice(prices.bitcoin).padStart(12)}  {${btcColor}-fg}${btcArrow} ${formatChange(prices.btcChange24h)}{/${btcColor}-fg}`,
        `  {bold}{blue-fg}ETH{/blue-fg}{/bold}  ${formatPrice(prices.ethereum).padStart(12)}  {${ethColor}-fg}${ethArrow} ${formatChange(prices.ethChange24h)}{/${ethColor}-fg}`
      ].join('\n');

      box.setContent(content);
    } catch (error) {
      box.setContent('{center}{red-fg}Failed to fetch crypto prices{/red-fg}{/center}');
    }

    (box.screen as blessed.Widgets.Screen).render();
  }

  // Initial load
  box.setContent('{center}{yellow-fg}Loading crypto prices...{/yellow-fg}{/center}');
  refresh();

  // Update every 30 seconds
  const updateInterval = setInterval(refresh, 30000);

  return { box, updateInterval, refresh };
}
