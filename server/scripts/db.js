// Runs a real MongoDB for development without installing it.
// Data is kept in the home folder, outside the project (and outside OneDrive).
import { mkdir } from 'node:fs/promises';
import { homedir } from 'node:os';
import path from 'node:path';
import { MongoMemoryServer } from 'mongodb-memory-server';

const PORT = 27017;
const dbPath = path.join(homedir(), '.how-it-works', 'db');
await mkdir(dbPath, { recursive: true });

const mongo = await MongoMemoryServer.create({
  instance: { port: PORT, ip: '127.0.0.1', dbPath, storageEngine: 'wiredTiger' },
});

// The library silently picks another port when the requested one is taken.
if (mongo.instanceInfo.port !== PORT) {
  await mongo.stop({ doCleanup: false });
  console.error(`Port ${PORT} is already in use. Is the database already running?`);
  process.exit(1);
}

console.log(`MongoDB running on port ${PORT}, data in ${dbPath}`);

async function stop() {
  await mongo.stop({ doCleanup: false });
  process.exit(0);
}
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
