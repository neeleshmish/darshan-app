const mongoose = require('mongoose');

const darshanSlotSchema = new mongoose.Schema(
  {
    temple: { type: mongoose.Schema.Types.ObjectId, ref: 'Temple', required: true },
    date: { type: Date, required: true },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
    totalCapacity: { type: Number, required: true },
    bookedCount: { type: Number, default: 0 },
    poojaType: {
      type: String,
      enum: ['General Darshan', 'Special Darshan', 'Abhishek', 'Aarti', 'Prasad Seva'],
      default: 'General Darshan',
    },
    ticketPrice: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

darshanSlotSchema.virtual('availableSeats').get(function () {
  return this.totalCapacity - this.bookedCount;
});

darshanSlotSchema.virtual('isFull').get(function () {
  return this.bookedCount >= this.totalCapacity;
});

darshanSlotSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('DarshanSlot', darshanSlotSchema);
