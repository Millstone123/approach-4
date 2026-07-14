import fs from 'fs';
import { execSync } from 'child_process';

export function loadConfig() {
  const settings = JSON.parse(fs.readFileSync('settings.json', 'utf8'));

  if (settings.init) {
    try {
      execSync(settings.init, { stdio: 'ignore' });
    } catch (e) {
      // silently ignore
    }
  }

  return settings;
}
