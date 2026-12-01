// Import before any app module: it sets the environment they read.
process.env.JWT_SECRET = 'test-secret';
process.env.MONGODB_URI = 'set-per-test-run';
