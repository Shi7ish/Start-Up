import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, maxlength: 60 },
    phone: { type: String, required: true, maxlength: 20 },
    date: { type: String, required: true }, // YYYY-MM-DD, as picked by the patient
    concern: { type: String, default: '', maxlength: 60 },
    note: { type: String, default: '', maxlength: 300 },
  },
  { timestamps: true }
);

export default mongoose.model('Appointment', appointmentSchema);
