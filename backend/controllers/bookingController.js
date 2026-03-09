const Booking = require('../models/Booking');
const DarshanSlot = require('../models/DarshanSlot');
const Temple = require('../models/Temple');

exports.createBooking = async (req, res) => {
  try {
    const { slotId, templeId, numberOfPilgrims, poojaType, pilgrims, specialRequests, visitDate } = req.body;

    const slot = await DarshanSlot.findById(slotId);
    if (!slot) return res.status(404).json({ success: false, message: 'Slot not found.' });
    if (slot.bookedCount + numberOfPilgrims > slot.totalCapacity)
      return res.status(400).json({ success: false, message: 'Not enough seats available.' });

    const totalAmount = slot.ticketPrice * numberOfPilgrims;

    const booking = await Booking.create({
      user: req.user._id,
      temple: templeId,
      slot: slotId,
      numberOfPilgrims,
      poojaType,
      totalAmount,
      pilgrims,
      specialRequests,
      visitDate: new Date(visitDate),
    });

    // Update slot booked count
    await DarshanSlot.findByIdAndUpdate(slotId, { $inc: { bookedCount: numberOfPilgrims } });
    // Update temple total bookings
    await Temple.findByIdAndUpdate(templeId, { $inc: { totalBookings: 1 } });

    const populated = await Booking.findById(booking._id)
      .populate('temple', 'name location')
      .populate('slot', 'startTime endTime date poojaType');

    res.status(201).json({ success: true, message: 'Booking confirmed!', data: populated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('temple', 'name location images')
      .populate('slot', 'startTime endTime date poojaType')
      .sort({ createdAt: -1 });
    res.json({ success: true, data: bookings });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('temple', 'name location images timings')
      .populate('slot', 'startTime endTime date poojaType ticketPrice')
      .populate('user', 'name email phone');
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found.' });

    // Only owner or admin can view
    if (booking.user._id.toString() !== req.user._id.toString() && req.user.role !== 'ADMIN') {
      return res.status(403).json({ success: false, message: 'Not authorized.' });
    }
    res.json({ success: true, data: booking });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found.' });
    if (booking.user.toString() !== req.user._id.toString() && req.user.role !== 'ADMIN')
      return res.status(403).json({ success: false, message: 'Not authorized.' });
    if (booking.status === 'CANCELLED')
      return res.status(400).json({ success: false, message: 'Booking already cancelled.' });

    booking.status = 'CANCELLED';
    await booking.save();

    // Release seats
    await DarshanSlot.findByIdAndUpdate(booking.slot, { $inc: { bookedCount: -booking.numberOfPilgrims } });

    res.json({ success: true, message: 'Booking cancelled successfully.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getAllBookings = async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const query = status ? { status } : {};
    const skip = (page - 1) * limit;
    const [bookings, total] = await Promise.all([
      Booking.find(query)
        .populate('user', 'name email')
        .populate('temple', 'name location')
        .populate('slot', 'startTime endTime date')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit)),
      Booking.countDocuments(query),
    ]);
    res.json({ success: true, total, data: bookings });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
