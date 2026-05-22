import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    phone: String,
    customerType: String,
    bill: Number,
    location: String,
    roofSize: Number,
    budget: Number,
    recommendation: Object,
    status: { type: String, default: 'new' }
  },
  { timestamps: true }
);

export const Lead = mongoose.models.Lead || mongoose.model('Lead', leadSchema);
