const DarshanSlot = require('../models/DarshanSlot');

exports.getSlotsByTemple = async (req, res) => {
  try {
    const { templeId } = req.params;
    const { date } = req.query;
    const query = { temple: templeId, isActive: true };
    if (date) {
      const start = new Date(date);
      start.setHours(0, 0, 0, 0);
      const end = new Date(date);
      end.setHours(23, 59, 59, 999);
      query.date = { $gte: start, $lte: end };
    } else {
      query.date = { $gte: new Date() };
    }
    const slots = await DarshanSlot.find(query).sort({ date: 1, startTime: 1 });
    res.json({ success: true, data: slots });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getSlotById = async (req, res) => {
  try {
    const slot = await DarshanSlot.findById(req.params.id).populate('temple', 'name location');
    if (!slot) return res.status(404).json({ success: false, message: 'Slot not found.' });
    res.json({ success: true, data: slot });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createSlot = async (req, res) => {
  try {
    const slot = await DarshanSlot.create(req.body);
    res.status(201).json({ success: true, message: 'Darshan slot created!', data: slot });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateSlot = async (req, res) => {
  try {
    const slot = await DarshanSlot.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!slot) return res.status(404).json({ success: false, message: 'Slot not found.' });
    res.json({ success: true, message: 'Slot updated!', data: slot });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.deleteSlot = async (req, res) => {
  try {
    await DarshanSlot.findByIdAndUpdate(req.params.id, { isActive: false });
    res.json({ success: true, message: 'Slot deactivated.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getAllSlots = async (req, res) => {
  try {
    const slots = await DarshanSlot.find().populate('temple', 'name location').sort({ date: -1 });
    res.json({ success: true, data: slots });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
