import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    place: { type: String, required: true },
    category: { type: String, required: true, enum: ['kitchen', 'living', 'commercial', 'full'] },
    image: { type: String, default: '' },
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export default mongoose.model('Project', projectSchema);
