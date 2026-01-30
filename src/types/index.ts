export interface Task {
  id: string;
  text: string;
  completed: boolean;
}

export interface SystemStats {
  cpuUsage: number;
  memoryUsage: number;
  memoryTotal: number;
  memoryUsed: number;
}

export interface Quote {
  content: string;
  author: string;
}
