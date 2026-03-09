const User = require('../models/User');
const Temple = require('../models/Temple');
const Booking = require('../models/Booking');
const Donation = require('../models/Donation');
const DarshanSlot = require('../models/DarshanSlot');

exports.getDashboardStats = async (req, res) => {
  try {
    const [users, temples, bookings, donations, slots] = await Promise.all([
      User.countDocuments(),
      Temple.countDocuments({ isActive: true }),
      Booking.countDocuments(),
      Donation.find(),
      DarshanSlot.countDocuments({ isActive: true }),
    ]);

    const totalRevenue = donations.reduce((sum, d) => sum + d.amount, 0);
    const confirmedBookings = await Booking.countDocuments({ status: 'CONFIRMED' });
    const cancelledBookings = await Booking.countDocuments({ status: 'CANCELLED' });

    const recentBookings = await Booking.find()
      .populate('user', 'name email')
      .populate('temple', 'name')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,
      data: {
        stats: { users, temples, bookings, slots, totalRevenue, confirmedBookings, cancelledBookings },
        recentBookings,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json({ success: true, data: users });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;
    if (!['USER', 'ADMIN', 'ORGANIZER'].includes(role))
      return res.status(400).json({ success: false, message: 'Invalid role.' });
    const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true });
    res.json({ success: true, message: 'User role updated.', data: user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.toggleUserStatus = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found.' });
    user.isActive = !user.isActive;
    await user.save();
    res.json({ success: true, message: `User ${user.isActive ? 'activated' : 'deactivated'}.`, data: user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
