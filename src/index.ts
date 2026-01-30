#!/usr/bin/env node
import { createDashboard } from './dashboard';

function main() {
  console.log('Starting Dev-Pulse Dashboard...');

  const dashboard = createDashboard();

  // Handle process termination
  process.on('SIGINT', () => {
    dashboard.cleanup();
    process.exit(0);
  });

  process.on('SIGTERM', () => {
    dashboard.cleanup();
    process.exit(0);
  });

  process.on('uncaughtException', (error) => {
    dashboard.cleanup();
    console.error('Uncaught exception:', error);
    process.exit(1);
  });
}

main();
