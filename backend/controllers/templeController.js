const Temple = require('../models/Temple');

exports.getAllTemples = async (req, res) => {
  try {
    const { city, state, search, page = 1, limit = 10 } = req.query;
    const query = { isActive: true };
    if (city) query['location.city'] = new RegExp(city, 'i');
    if (state) query['location.state'] = new RegExp(state, 'i');
    if (search) query.name = new RegExp(search, 'i');

    const skip = (page - 1) * limit;
    const [temples, total] = await Promise.all([
      Temple.find(query).skip(skip).limit(Number(limit)).sort({ createdAt: -1 }),
      Temple.countDocuments(query),
    ]);

    res.json({ success: true, total, page: Number(page), data: temples });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getTempleById = async (req, res) => {
  try {
    const temple = await Temple.findById(req.params.id);
    if (!temple) return res.status(404).json({ success: false, message: 'Temple not found.' });
    res.json({ success: true, data: temple });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createTemple = async (req, res) => {
  try {
    const temple = await Temple.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ success: true, message: 'Temple created successfully!', data: temple });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateTemple = async (req, res) => {
  try {
    const temple = await Temple.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!temple) return res.status(404).json({ success: false, message: 'Temple not found.' });
    res.json({ success: true, message: 'Temple updated successfully!', data: temple });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.deleteTemple = async (req, res) => {
  try {
    const temple = await Temple.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
    if (!temple) return res.status(404).json({ success: false, message: 'Temple not found.' });
    res.json({ success: true, message: 'Temple deactivated successfully.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
