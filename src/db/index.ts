
import { drizzle } from 'drizzle-orm/expo-sqlite';
import * as SQLite from 'expo-sqlite';

import { favorites } from './schema';

async function createDatabase() {
  const sqlite = await SQLite.openDatabaseAsync(
    'pocket-gallery.db'
  );

  await sqlite.execAsync(`
    CREATE TABLE IF NOT EXISTS favorites (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      artwork_id INTEGER NOT NULL UNIQUE,
      title TEXT NOT NULL,
      artist TEXT,
      image_url TEXT
    );
  `);

  return drizzle(sqlite);
}

let databasePromise:
  | ReturnType<typeof createDatabase>
  | null = null;

export function getDatabase() {
  if (!databasePromise) {
    databasePromise = createDatabase();
  }

  return databasePromise;
}

export { favorites };

