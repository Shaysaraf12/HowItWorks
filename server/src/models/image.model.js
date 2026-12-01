import mongoose from 'mongoose';

// Images are resized before saving, so they fit comfortably in a document.
// Keeping them in the database means no separate file storage when hosting.
const imageSchema = new mongoose.Schema(
  {
    data: { type: Buffer, required: true },
    contentType: { type: String, required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

export const Image = mongoose.model('Image', imageSchema);
