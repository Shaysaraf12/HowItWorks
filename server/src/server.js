import { createApp } from './app.js';
import { connectDatabase } from './config/database.js';
import { env } from './config/env.js';

await connectDatabase(env.mongoUri);

createApp().listen(env.port, (error) => {
  if (error) throw error;
  console.log(`API running on http://localhost:${env.port}/api`);
});
