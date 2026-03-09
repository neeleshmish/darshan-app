const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    temple: { type: mongoose.Schema.Types.ObjectId, ref: 'Temple', required: true },
    slot: { type: mongoose.Schema.Types.ObjectId, ref: 'DarshanSlot', required: true },
    numberOfPilgrims: { type: Number, required: true, min: 1, max: 10 },
    poojaType: { type: String, required: true },
    totalAmount: { type: Number, required: true },
    status: {
      type: String,
      enum: ['CONFIRMED', 'CANCELLED', 'COMPLETED', 'PENDING'],
      default: 'CONFIRMED',
    },
    bookingId: { type: String, unique: true },
    pilgrims: [
      {
        name: { type: String, required: true },
        age: { type: Number, required: true },
        idType: { type: String, enum: ['Aadhar', 'PAN', 'Passport', 'Voter ID'] },
        idNumber: { type: String },
      },
    ],
    specialRequests: { type: String },
    visitDate: { type: Date, required: true },
  },
  { timestamps: true }
);

// Auto-generate booking ID
bookingSchema.pre('save', function (next) {
  if (!this.bookingId) {
    this.bookingId = 'DE' + Date.now().toString().slice(-8) + Math.random().toString(36).slice(2, 5).toUpperCase();
  }
  next();
});

module.exports = mongoose.model('Booking', bookingSchema);
