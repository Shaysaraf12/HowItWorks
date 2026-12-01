import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    description: { type: String, required: true },
    icon: { type: String, required: true },
  },
  { id: false }, // Use our own id field instead of Mongoose's virtual one.
);

export const Category = mongoose.model('Category', categorySchema);
