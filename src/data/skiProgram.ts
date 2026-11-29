import { getSetting, setSetting } from '../database';
import { importTemplatesFromJson } from '../utils/importTemplates';
import skiProgram from './ski-program.json';

const KEY = 'ski_program_imported';

// Adds the 12-week ski program's workouts to "Mina pass" once, on first start.
// Deleting them later is respected – they are not imported again.
export async function ensureSkiProgram(): Promise<void> {
  if (await getSetting(KEY)) return;
  await importTemplatesFromJson(JSON.stringify(skiProgram));
  await setSetting(KEY, new Date().toISOString());
}
