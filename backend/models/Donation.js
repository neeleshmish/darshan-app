const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    temple: { type: mongoose.Schema.Types.ObjectId, ref: 'Temple', required: true },
    amount: { type: Number, required: true, min: 1 },
    purpose: {
      type: String,
      enum: ['Temple Renovation', 'Prasad Distribution', 'Festival Celebration', 'General Donation', 'Annadanam'],
      default: 'General Donation',
    },
    message: { type: String },
    donationId: { type: String, unique: true },
    status: { type: String, enum: ['COMPLETED', 'PENDING', 'FAILED'], default: 'COMPLETED' },
  },
  { timestamps: true }
);

donationSchema.pre('save', function (next) {
  if (!this.donationId) {
    this.donationId = 'DN' + Date.now().toString().slice(-8) + Math.random().toString(36).slice(2, 4).toUpperCase();
  }
  next();
});

module.exports = mongoose.model('Donation', donationSchema);
