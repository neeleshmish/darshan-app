const mongoose = require('mongoose');

const templeSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Temple name is required'], trim: true },
    location: {
      city: { type: String, required: true },
      state: { type: String, required: true },
      address: { type: String, required: true },
    },
    description: { type: String, required: true },
    deity: { type: String, required: true },
    images: [{ type: String }],
    timings: {
      opening: { type: String, default: '06:00' },
      closing: { type: String, default: '20:00' },
    },
    entryFee: { type: Number, default: 0 },
    specialPoojas: [
      {
        name: { type: String },
        description: { type: String },
        price: { type: Number },
        duration: { type: Number }, // in minutes
      },
    ],
    facilities: [{ type: String }],
    rating: { type: Number, default: 4.5, min: 0, max: 5 },
    totalBookings: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Temple', templeSchema);
