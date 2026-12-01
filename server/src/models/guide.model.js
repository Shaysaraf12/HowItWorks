import mongoose from 'mongoose';

const stepImageSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    alt: { type: String, required: true },
  },
  { _id: false, id: false },
);

const stepSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    text: { type: String, required: true },
    tip: String,
    image: stepImageSchema,
  },
  { _id: false },
);

const guideSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    category: { type: String, required: true, index: true },
    icon: { type: String, required: true },
    title: { type: String, required: true },
    summary: { type: String, required: true },
    minutes: { type: Number, required: true },
    keywords: [String],
    needs: [String],
    steps: [stepSchema],
  },
  { timestamps: true },
);

export const Guide = mongoose.model('Guide', guideSchema);
