import mongoose from 'mongoose';

export async function connectDatabase(uri) {
  await mongoose.connect(uri);
  // Build unique indexes before accepting requests.
  await Promise.all(Object.values(mongoose.models).map((model) => model.init()));
}

export function disconnectDatabase() {
  return mongoose.disconnect();
}
