import * as blessed from 'blessed';
import * as contrib from 'blessed-contrib';
import { fetchQuote } from '../services/quoteApi';
import { Quote } from '../types';

export interface QuoteWidgetElements {
  box: blessed.Widgets.BoxElement;
  refresh: () => Promise<void>;
}

export function createQuoteWidget(
  grid: contrib.grid,
  row: number,
  col: number
): QuoteWidgetElements {
  const box = grid.set(row, col, 2, 6, blessed.box, {
    label: ' Quote of the Day ',
    tags: true,
    border: {
      type: 'line',
      fg: 'magenta'
    },
    style: {
      fg: 'white',
      border: {
        fg: 'magenta'
      }
    },
    padding: {
      left: 2,
      right: 2,
      top: 1
    },
    valign: 'middle',
    align: 'center'
  });

  async function refresh() {
    box.setContent('{yellow-fg}Loading quote...{/yellow-fg}');
    (box.screen as blessed.Widgets.Screen).render();

    try {
      const quote = await fetchQuote();
      const content = `{cyan-fg}"${quote.content}"{/cyan-fg}\n\n{green-fg}— ${quote.author}{/green-fg}`;
      box.setContent(content);
    } catch (error) {
      box.setContent('{red-fg}Failed to load quote{/red-fg}');
    }

    (box.screen as blessed.Widgets.Screen).render();
  }

  // Initial load
  refresh();

  return { box, refresh };
}
