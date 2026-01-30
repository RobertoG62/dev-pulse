import * as blessed from 'blessed';
import * as contrib from 'blessed-contrib';
import { createSystemMonitor, SystemMonitorWidgets } from './components/systemMonitor';
import { createQuoteWidget, QuoteWidgetElements } from './components/quoteWidget';
import { createCryptoWidget, CryptoWidgetElements } from './components/cryptoWidget';
import { createWeatherWidget, WeatherWidgetElements } from './components/weatherWidget';
import { createTaskManager, createAddTaskPrompt, TaskManagerElements } from './components/taskManager';

export interface Dashboard {
  screen: blessed.Widgets.Screen;
  systemMonitor: SystemMonitorWidgets;
  quoteWidget: QuoteWidgetElements;
  cryptoWidget: CryptoWidgetElements;
  weatherWidget: WeatherWidgetElements;
  taskManager: TaskManagerElements;
  cleanup: () => void;
}

export function createDashboard(): Dashboard {
  // Create the main screen
  const screen = blessed.screen({
    smartCSR: true,
    title: 'Dev-Pulse Dashboard',
    fullUnicode: true
  });

  // Create grid layout (12 rows x 6 cols)
  const grid = new contrib.grid({
    rows: 12,
    cols: 6,
    screen: screen
  });

  // Title bar
  const title = grid.set(0, 0, 1, 6, blessed.box, {
    content: '{center}{bold}{cyan-fg}DEV-PULSE DASHBOARD{/cyan-fg}{/bold}{/center}',
    tags: true,
    style: {
      fg: 'white',
      bg: 'black'
    }
  });

  // System Monitor (row 1-2)
  const systemMonitor = createSystemMonitor(grid, 1, 0);

  // Quote Widget (row 3-4)
  const quoteWidget = createQuoteWidget(grid, 3, 0);

  // Crypto Widget (row 5-6, left half)
  const cryptoWidget = createCryptoWidget(grid, 5, 0, 3);

  // Weather Widget (row 5-6, right half)
  const weatherWidget = createWeatherWidget(grid, 5, 3, 3);

  // Task Manager (row 7-10)
  const taskManager = createTaskManager(grid, 7, 0, screen);

  // Help bar (row 11)
  const helpBar = grid.set(11, 0, 1, 6, blessed.box, {
    content: '{center}{gray-fg}[q]uit [a]dd [d]el [r]quote [c]rypto [w]eather{/gray-fg}{/center}',
    tags: true,
    style: {
      fg: 'gray'
    }
  });

  // Create prompt for adding tasks
  const addTaskPrompt = createAddTaskPrompt(screen, (text) => {
    taskManager.addTask(text);
  });

  // Keyboard controls
  screen.key(['q', 'C-c'], () => {
    cleanup();
    process.exit(0);
  });

  screen.key(['a'], () => {
    addTaskPrompt.input('Enter task:', '', (err, value) => {
      if (value) {
        taskManager.addTask(value);
      }
      taskManager.list.focus();
    });
  });

  screen.key(['d'], () => {
    taskManager.deleteSelected();
  });

  screen.key(['r'], () => {
    quoteWidget.refresh();
  });

  screen.key(['c'], () => {
    cryptoWidget.refresh();
  });

  screen.key(['w'], () => {
    weatherWidget.refresh();
  });

  screen.key(['tab'], () => {
    taskManager.list.focus();
  });

  // Handle enter on task list
  taskManager.list.key(['enter'], () => {
    taskManager.toggleSelected();
  });

  // Focus task list by default
  taskManager.list.focus();

  // Initial render
  screen.render();

  function cleanup() {
    clearInterval(systemMonitor.updateInterval);
    clearInterval(cryptoWidget.updateInterval);
    clearInterval(weatherWidget.updateInterval);
  }

  return {
    screen,
    systemMonitor,
    quoteWidget,
    cryptoWidget,
    weatherWidget,
    taskManager,
    cleanup
  };
}
