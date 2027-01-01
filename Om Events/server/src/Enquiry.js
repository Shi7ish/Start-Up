import mongoose from 'mongoose'

export default mongoose.model('Enquiry', new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  phone: { type: String, required: true, match: /^[0-9+ -]{10,16}$/ },
  eventType: { type: String, required: true, enum: ['Wedding', 'Reception', 'Sangeet', 'Corporate'] },
  date: { type: Date, required: true },
  guests: { type: Number, required: true, min: 1, max: 10000 },
}, { timestamps: true }))
