import fs from 'fs/promises';
import path from 'path';
import { hashPassword } from './auth';
import {
  DEFAULT_SETTINGS,
  DEFAULT_PROJECTS,
  DEFAULT_SKILLS,
  DEFAULT_EXPERIENCE,
  DEFAULT_EDUCATION,
  DEFAULT_ACHIEVEMENTS,
  DEFAULT_CERTIFICATES,
  DEFAULT_BLOGS,
} from './seedData';

const DATA_DIR = path.join(process.cwd(), 'data');

async function ensureDataDir() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
  } catch (err) {
    // Exists or permission error
  }
}

export async function readDoc<T>(docName: string, defaultData: T): Promise<T> {
  await ensureDataDir();
  const filePath = path.join(DATA_DIR, `${docName}.json`);
  try {
    const data = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(data) as T;
  } catch (err) {
    let customDefault = defaultData;
    // For settings, generate adminHash on the fly
    if (docName === 'settings') {
      const settingsData = { ...DEFAULT_SETTINGS } as any;
      if (!settingsData.adminHash) {
        settingsData.adminHash = hashPassword('admin123');
      }
      customDefault = settingsData as unknown as T;
    }
    await writeDoc(docName, customDefault);
    return customDefault;
  }
}

export async function writeDoc<T>(docName: string, data: T): Promise<void> {
  await ensureDataDir();
  const filePath = path.join(DATA_DIR, `${docName}.json`);
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

export async function readTable<T>(tableName: string): Promise<T[]> {
  let defaultVal: T[] = [];
  if (tableName === 'projects') defaultVal = DEFAULT_PROJECTS as unknown as T[];
  else if (tableName === 'skills') defaultVal = DEFAULT_SKILLS as unknown as T[];
  else if (tableName === 'experience') defaultVal = DEFAULT_EXPERIENCE as unknown as T[];
  else if (tableName === 'education') defaultVal = DEFAULT_EDUCATION as unknown as T[];
  else if (tableName === 'achievements') defaultVal = DEFAULT_ACHIEVEMENTS as unknown as T[];
  else if (tableName === 'certificates') defaultVal = DEFAULT_CERTIFICATES as unknown as T[];
  else if (tableName === 'blogs') defaultVal = DEFAULT_BLOGS as unknown as T[];
  
  return readDoc<T[]>(tableName, defaultVal);
}

export async function writeTable<T>(tableName: string, data: T[]): Promise<void> {
  await writeDoc<T[]>(tableName, data);
}

export async function getItem<T>(
  tableName: string,
  id: string | number
): Promise<T | null> {
  const table = await readTable<any>(tableName);
  return table.find((item) => String(item.id) === String(id)) || null;
}

export async function addItem<T>(
  tableName: string,
  item: T
): Promise<T> {
  const table = await readTable<any>(tableName);
  const newItem = {
    ...(item as any),
    id: (item as any).id || Date.now().toString(),
  };
  table.push(newItem);
  await writeTable(tableName, table);
  return newItem as T;
}

export async function updateItem<T>(
  tableName: string,
  id: string | number,
  updates: Partial<T>
): Promise<T | null> {
  const table = await readTable<any>(tableName);
  const index = table.findIndex((item) => String(item.id) === String(id));
  if (index === -1) return null;

  const updatedItem = {
    ...table[index],
    ...updates,
    id: table[index].id, // Prevent ID changes
  };
  table[index] = updatedItem;
  await writeTable(tableName, table);
  return updatedItem as T;
}

export async function deleteItem(
  tableName: string,
  id: string | number
): Promise<boolean> {
  const table = await readTable<any>(tableName);
  const filtered = table.filter((item) => String(item.id) !== String(id));
  if (filtered.length === table.length) return false;
  await writeTable(tableName, filtered);
  return true;
}
