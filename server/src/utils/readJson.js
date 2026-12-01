import { readFile } from 'node:fs/promises';

const DATA_DIR = new URL('../data/', import.meta.url);

export async function readJson(fileName) {
  return JSON.parse(await readFile(new URL(fileName, DATA_DIR), 'utf8'));
}
