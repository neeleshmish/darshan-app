const express = require('express');
const router = express.Router();
const { createDonation, getUserDonations, getAllDonations, getTempleDonations } = require('../controllers/donationController');
const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, createDonation);
router.get('/my-donations', protect, getUserDonations);
router.get('/all', protect, authorize('ADMIN'), getAllDonations);
router.get('/temple/:templeId', getTempleDonations);

module.exports = router;
