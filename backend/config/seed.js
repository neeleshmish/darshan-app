const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
dotenv.config();

const User = require('../models/User');
const Temple = require('../models/Temple');
const DarshanSlot = require('../models/DarshanSlot');

const temples = [
  {
    name: 'Tirupati Balaji Temple',
    location: { city: 'Tirupati', state: 'Andhra Pradesh', address: 'Tirumala Hills, Tirupati - 517504' },
    description: 'One of the most visited religious sites in the world, dedicated to Lord Venkateswara.',
    deity: 'Lord Venkateswara (Balaji)',
    images: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Tirumala_temple_situated.jpg/1280px-Tirumala_temple_situated.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Tirupati_Balaji_gopuram.jpg/1280px-Tirupati_Balaji_gopuram.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Temple_tank_tirupati.jpg/1280px-Temple_tank_tirupati.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Tirupati_balaji_temple_corridor.jpg/1280px-Tirupati_balaji_temple_corridor.jpg'
    ],
    timings: { opening: '05:00', closing: '23:00' },
    entryFee: 50,
    specialPoojas: [
      { name: 'Suprabhatam', description: 'Morning wake-up prayer', price: 300, duration: 30 },
      { name: 'Abhishekam', description: 'Sacred bathing ritual', price: 500, duration: 60 },
      { name: 'Kalyanam', description: 'Divine wedding ceremony', price: 1000, duration: 90 },
    ],
    facilities: ['Accommodation', 'Prasad Distribution', 'Locker Facility', 'Wheelchair Access', 'Online Booking'],
    rating: 4.9,
  },
  {
    name: 'Vaishno Devi Temple',
    location: { city: 'Katra', state: 'Jammu & Kashmir', address: 'Trikuta Mountains, Katra - 182301' },
    description: 'A Hindu temple dedicated to Goddess Vaishnavi, located in the Trikuta Mountains.',
    deity: 'Goddess Vaishnavi (Mata Rani)',
    images: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Vaishno_Devi_Temple.jpg/1280px-Vaishno_Devi_Temple.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Vaishno_Devi_cave_temple.jpg/1280px-Vaishno_Devi_cave_temple.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Vaishno_Devi_Bhawan.jpg/1280px-Vaishno_Devi_Bhawan.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Vaishno_Devi_entrance.jpg/1280px-Vaishno_Devi_entrance.jpg'
    ],
    timings: { opening: '05:00', closing: '21:00' },
    entryFee: 0,
    specialPoojas: [
      { name: 'Aarti', description: 'Devotional prayer ceremony', price: 200, duration: 45 },
      { name: 'Pind Puja', description: 'Ancestral offering ritual', price: 500, duration: 60 },
    ],
    facilities: ['Helicopter Service', 'Pony Service', 'Langars', 'Cloak Rooms', 'Medical Aid'],
    rating: 4.8,
  },
  {
    name: 'Meenakshi Amman Temple',
    location: { city: 'Madurai', state: 'Tamil Nadu', address: 'Madurai City Centre, Madurai - 625001' },
    description: 'A historic Hindu temple dedicated to Goddess Meenakshi and Lord Sundareswarar.',
    deity: 'Goddess Meenakshi & Lord Sundareswarar',
    images: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Meenakshi_Amman_Temple.jpg/1280px-Meenakshi_Amman_Temple.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Meenakshi_temple_gopuram.jpg/1280px-Meenakshi_temple_gopuram.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Meenakshi_Amman_Temple_Hall.jpg/1280px-Meenakshi_Amman_Temple_Hall.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Meenakshi_temple_mandapam.jpg/1280px-Meenakshi_temple_mandapam.jpg'
    ],
    timings: { opening: '05:00', closing: '22:00' },
    entryFee: 30,
    specialPoojas: [
      { name: 'Thiruvanandal', description: 'Evening procession ritual', price: 400, duration: 60 },
      { name: 'Panchamirtham Abhishekam', description: 'Special anointing ceremony', price: 700, duration: 75 },
    ],
    facilities: ['Museum', 'Audio Guide', 'Photo Service', 'Prasad Counter', 'Wheelchair Access'],
    rating: 4.7,
  },
  {
    name: 'Kedarnath Temple',
    location: { city: 'Rudraprayag', state: 'Uttarakhand', address: 'Kedarnath, Rudraprayag - 246445' },
    description: 'One of the twelve Jyotirlinga shrines of Lord Shiva, located in the Himalayas.',
    deity: 'Lord Shiva (Kedarnath)',
    images: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Kedarnath_Temple.jpg/1280px-Kedarnath_Temple.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Kedarnath_shrine.jpg/1280px-Kedarnath_shrine.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Kedarnath_exterior.jpg/1280px-Kedarnath_exterior.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Kedarnath_mountains.jpg/1280px-Kedarnath_mountains.jpg'
    ],
    timings: { opening: '06:00', closing: '20:00' },
    entryFee: 0,
    specialPoojas: [
      { name: 'Mahabhishek', description: 'Grand bathing ceremony of Shivalinga', price: 1500, duration: 90 },
      { name: 'Rudrabhishek', description: 'Offering to Lord Rudra', price: 800, duration: 60 },
    ],
    facilities: ['Helicopter Service', 'Pony/Doli', 'Rest Houses', 'Medical Aid', 'Porter Service'],
    rating: 4.9,
  },
  {
    name: 'Shirdi Sai Baba Temple',
    location: { city: 'Shirdi', state: 'Maharashtra', address: 'Sai Baba Marg, Shirdi - 423109' },
    description: 'A famous shrine dedicated to Sai Baba, attracting millions of devotees annually.',
    deity: 'Sai Baba of Shirdi',
    images: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Shirdi_Sai_Baba_Temple.jpg/1280px-Shirdi_Sai_Baba_Temple.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Shirdi_temple_entrance.jpg/1280px-Shirdi_temple_entrance.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Shirdi_Sai_temple_main.jpg/1280px-Shirdi_Sai_temple_main.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Shirdi_temple_darshan.jpg/1280px-Shirdi_temple_darshan.jpg'
    ],
    timings: { opening: '04:00', closing: '23:00' },
    entryFee: 0,
    specialPoojas: [
      { name: 'Kakad Aarti', description: 'Pre-dawn aarti', price: 200, duration: 45 },
      { name: 'Sheji Aarti', description: 'Bedtime aarti', price: 200, duration: 45 },
    ],
    facilities: ['Prasad Distribution', 'Accommodation', 'Museum', 'Annadanam', 'Online Darshan'],
    rating: 4.8,
  },
  {
    name: 'Golden Temple',
    location: { city: 'Amritsar', state: 'Punjab', address: 'Golden Temple Road, Amritsar - 143001' },
    description: 'The holiest Sikh gurdwara and a prominent spiritual site for people of all religions.',
    deity: 'Guru Granth Sahib',
    images: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Golden_Temple_HD.jpg/1280px-Golden_Temple_HD.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Golden_Temple_reflection.jpg/1280px-Golden_Temple_reflection.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Golden_Temple_night.jpg/1280px-Golden_Temple_night.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Golden_Temple_langar.jpg/1280px-Golden_Temple_langar.jpg'
    ],
    timings: { opening: '03:00', closing: '23:00' },
    entryFee: 0,
    specialPoojas: [
      { name: 'Kirtan', description: 'Devotional music session', price: 0, duration: 60 },
      { name: 'Ardas', description: 'Congregational prayer', price: 0, duration: 30 },
    ],
    facilities: ['Langar (Free Meals)', 'Sarovar', 'Museum', 'Accommodation', 'Coat Cloak Room'],
    rating: 5.0,
  },
];

const generateSlots = (templeId) => {
  const slots = [];
  const poojaTypes = ['General Darshan', 'Special Darshan', 'Abhishek', 'Aarti'];
  const times = [
    { start: '06:00', end: '07:00' },
    { start: '08:00', end: '09:00' },
    { start: '10:00', end: '11:00' },
    { start: '12:00', end: '13:00' },
    { start: '15:00', end: '16:00' },
    { start: '17:00', end: '18:00' },
  ];

  for (let dayOffset = 0; dayOffset < 30; dayOffset++) {
    const date = new Date();
    date.setDate(date.getDate() + dayOffset);

    times.forEach((time, i) => {
      slots.push({
        temple: templeId,
        date,
        startTime: time.start,
        endTime: time.end,
        totalCapacity: Math.floor(Math.random() * 100) + 50,
        bookedCount: Math.floor(Math.random() * 30),
        poojaType: poojaTypes[i % poojaTypes.length],
        ticketPrice: [0, 50, 100, 200][Math.floor(Math.random() * 4)],
        isActive: true,
      });
    });
  }
  return slots;
};

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Promise.all([
      User.deleteMany({}),
      Temple.deleteMany({}),
      DarshanSlot.deleteMany({}),
    ]);
    console.log('Cleared existing data');

    // Create admin user
    const adminPassword = await bcrypt.hash('admin123', 12);
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@darshanease.com',
      password: adminPassword,
      phone: '9999999999',
      role: 'ADMIN',
    });

    // Create regular user
    const userPassword = await bcrypt.hash('user123', 12);
    await User.create({
      name: 'Ramesh Kumar',
      email: 'user@darshanease.com',
      password: userPassword,
      phone: '8888888888',
      role: 'USER',
    });

    // Create organizer
    const orgPassword = await bcrypt.hash('org123', 12);
    await User.create({
      name: 'Temple Organizer',
      email: 'organizer@darshanease.com',
      password: orgPassword,
      phone: '7777777777',
      role: 'ORGANIZER',
    });

    console.log('Users created');

    // Create temples
    const createdTemples = await Temple.insertMany(
      temples.map((t) => ({ ...t, createdBy: admin._id }))
    );
    console.log(`${createdTemples.length} temples created`);

    // Create slots for each temple
    const allSlots = createdTemples.flatMap((temple) => generateSlots(temple._id));
    await DarshanSlot.insertMany(allSlots);
    console.log(`${allSlots.length} darshan slots created`);

    console.log('\n✅ Database seeded successfully!');
    console.log('Admin credentials: admin@darshanease.com / admin123');
    console.log('User credentials: user@darshanease.com / user123');
    console.log('Organizer credentials: organizer@darshanease.com / org123');

    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
};

seed();
