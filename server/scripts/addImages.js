// npm run add-images
import { connectDatabase, disconnectDatabase } from '../src/config/database.js';
import { env } from '../src/config/env.js';
import { addStarterImages } from '../src/data/seed.js';

await connectDatabase(env.mongoUri);
console.log(`Added images to ${await addStarterImages()} steps.`);
await disconnectDatabase();
