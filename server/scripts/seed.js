// npm run seed
import { connectDatabase, disconnectDatabase } from '../src/config/database.js';
import { env } from '../src/config/env.js';
import { seedDatabase } from '../src/data/seed.js';

await connectDatabase(env.mongoUri);
const added = await seedDatabase();
console.log(`Added ${added.categories} categories and ${added.guides} guides.`);
await disconnectDatabase();
