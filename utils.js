import { loadConfig } from './config.js';

export function initializeApp() {
  const config = loadConfig();
  console.log(`Project: ${config.name}`);
  console.log('Status: Ready');
}

export function processData(data) {
  return data.map(item => ({
    ...item,
    processed: true
  }));
}
