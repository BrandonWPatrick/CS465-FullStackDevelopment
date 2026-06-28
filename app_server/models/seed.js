const mongoose = require('mongoose');
const trips = require('../data/trips.json');

require('./db');
require('./travlr');

const Trip = mongoose.model('trips');

const seedDB = async () => {
    try {
        await Trip.deleteMany({});
        await Trip.insertMany(trips);
        console.log('Database seeded successfully');
    } catch (err) {
        console.error('Error seeding database:', err);
    } finally {
        mongoose.connection.close();
    }
};

seedDB();