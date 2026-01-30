import * as blessed from 'blessed';
import * as contrib from 'blessed-contrib';
import { Task } from '../types';
import { loadTasks, saveTasks, generateTaskId } from '../services/taskStorage';

export interface TaskManagerElements {
  list: blessed.Widgets.ListElement;
  tasks: Task[];
  refresh: () => void;
  addTask: (text: string) => void;
  deleteSelected: () => void;
  toggleSelected: () => void;
}

export function createTaskManager(
  grid: contrib.grid,
  row: number,
  col: number,
  screen: blessed.Widgets.Screen
): TaskManagerElements {
  let tasks: Task[] = loadTasks();

  const list = grid.set(row, col, 4, 6, blessed.list, {
    label: ' Task Manager ',
    tags: true,
    border: {
      type: 'line',
      fg: 'yellow'
    },
    style: {
      fg: 'white',
      selected: {
        bg: 'blue',
        fg: 'white'
      },
      border: {
        fg: 'yellow'
      }
    },
    keys: true,
    vi: true,
    mouse: true,
    scrollbar: {
      ch: ' ',
      track: {
        bg: 'gray'
      },
      style: {
        inverse: true
      }
    }
  });

  function formatTask(task: Task): string {
    const checkbox = task.completed ? '{green-fg}[x]{/green-fg}' : '{white-fg}[ ]{/white-fg}';
    const text = task.completed ? `{gray-fg}${task.text}{/gray-fg}` : task.text;
    return `${checkbox} ${text}`;
  }

  function refresh() {
    const items = tasks.map(formatTask);
    list.setItems(items);
    screen.render();
  }

  function addTask(text: string) {
    if (!text.trim()) return;

    const newTask: Task = {
      id: generateTaskId(),
      text: text.trim(),
      completed: false
    };
    tasks.push(newTask);
    saveTasks(tasks);
    refresh();
  }

  function deleteSelected() {
    const selected = (list as any).selected;
    if (selected !== undefined && tasks[selected]) {
      tasks.splice(selected, 1);
      saveTasks(tasks);
      refresh();

      // Adjust selection if needed
      if (selected >= tasks.length && tasks.length > 0) {
        list.select(tasks.length - 1);
      }
    }
  }

  function toggleSelected() {
    const selected = (list as any).selected;
    if (selected !== undefined && tasks[selected]) {
      tasks[selected].completed = !tasks[selected].completed;
      saveTasks(tasks);
      refresh();
    }
  }

  // Initial render
  refresh();

  // Focus handlers
  list.on('focus', () => {
    (list.border as any).fg = 'green';
    screen.render();
  });

  list.on('blur', () => {
    (list.border as any).fg = 'yellow';
    screen.render();
  });

  return {
    list,
    tasks,
    refresh,
    addTask,
    deleteSelected,
    toggleSelected
  };
}

export function createAddTaskPrompt(
  screen: blessed.Widgets.Screen,
  onSubmit: (text: string) => void
): blessed.Widgets.PromptElement {
  const prompt = blessed.prompt({
    parent: screen,
    border: 'line',
    height: 'shrink',
    width: 'half',
    top: 'center',
    left: 'center',
    label: ' Add Task ',
    tags: true,
    keys: true,
    vi: true,
    style: {
      border: {
        fg: 'green'
      }
    }
  });

  return prompt;
}
