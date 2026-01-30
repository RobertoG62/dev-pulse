import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';
import { Task } from '../types';

// Store tasks in user's home directory for global access
const DATA_DIR = path.join(os.homedir(), '.dev-pulse');
const TASKS_FILE = path.join(DATA_DIR, 'tasks.json');

// Ensure data directory exists
function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

export function loadTasks(): Task[] {
  ensureDataDir();
  try {
    if (fs.existsSync(TASKS_FILE)) {
      const data = fs.readFileSync(TASKS_FILE, 'utf-8');
      return JSON.parse(data);
    }
  } catch (error) {
    // Return empty array if file doesn't exist or is invalid
  }
  return [];
}

export function saveTasks(tasks: Task[]): void {
  ensureDataDir();
  fs.writeFileSync(TASKS_FILE, JSON.stringify(tasks, null, 2), 'utf-8');
}

export function generateTaskId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}
