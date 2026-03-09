const Donation = require('../models/Donation');

exports.createDonation = async (req, res) => {
  try {
    const { templeId, amount, purpose, message } = req.body;
    const donation = await Donation.create({
      user: req.user._id,
      temple: templeId,
      amount,
      purpose,
      message,
    });
    const populated = await Donation.findById(donation._id)
      .populate('temple', 'name location')
      .populate('user', 'name email');
    res.status(201).json({ success: true, message: 'Donation recorded. Thank you!', data: populated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getUserDonations = async (req, res) => {
  try {
    const donations = await Donation.find({ user: req.user._id })
      .populate('temple', 'name location')
      .sort({ createdAt: -1 });
    res.json({ success: true, data: donations });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getAllDonations = async (req, res) => {
  try {
    const donations = await Donation.find()
      .populate('user', 'name email')
      .populate('temple', 'name')
      .sort({ createdAt: -1 });
    res.json({ success: true, data: donations });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getTempleDonations = async (req, res) => {
  try {
    const donations = await Donation.find({ temple: req.params.templeId })
      .populate('user', 'name')
      .sort({ createdAt: -1 });
    const total = donations.reduce((sum, d) => sum + d.amount, 0);
    res.json({ success: true, total, data: donations });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
