import mongoose from 'mongoose';

export const PROJECT_TYPES = [
  '3D Rendering & Visualization', 'Modular Kitchen', 'Wardrobes & Storage', 'Living & Dining', 'Full Home / Turnkey Renovation',
];

const enquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    phone: { type: String, required: true, trim: true, match: /^\+?[0-9 -]{10,15}$/ },
    projectType: { type: String, required: true, enum: PROJECT_TYPES },
    budgetArea: { type: String, trim: true, maxlength: 120, default: '' },
    status: { type: String, enum: ['new', 'contacted', 'closed'], default: 'new' },
  },
  { timestamps: true },
);

export default mongoose.model('Enquiry', enquirySchema);
