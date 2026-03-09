const express = require('express');
const router = express.Router();
const { getSlotsByTemple, getSlotById, createSlot, updateSlot, deleteSlot, getAllSlots } = require('../controllers/slotController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', protect, authorize('ADMIN'), getAllSlots);
router.get('/temple/:templeId', getSlotsByTemple);
router.get('/:id', getSlotById);
router.post('/', protect, authorize('ADMIN', 'ORGANIZER'), createSlot);
router.put('/:id', protect, authorize('ADMIN', 'ORGANIZER'), updateSlot);
router.delete('/:id', protect, authorize('ADMIN'), deleteSlot);

module.exports = router;
