// npm run make-admin user@example.com
import { connectDatabase, disconnectDatabase } from '../src/config/database.js';
import { env } from '../src/config/env.js';
import * as userRepository from '../src/repositories/user.repository.js';

const email = process.argv[2]?.trim().toLowerCase();
if (!email) {
  console.error('Usage: npm run make-admin user@example.com');
  process.exit(1);
}

await connectDatabase(env.mongoUri);
const user = await userRepository.setRole(email, 'admin');
if (user) {
  console.log(`${email} is now an admin.`);
} else {
  console.error(`No user is registered with ${email}. Register on the site first.`);
  process.exitCode = 1;
}
await disconnectDatabase();
