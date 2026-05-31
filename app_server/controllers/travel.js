const mongoose = require('mongoose');
const Trip = mongoose.model('trips');

const index = (req, res) => {
    res.render('index', { title: 'Travlr Getaways' });
};

const travel = async (req, res) => {
    try {
        const trips = await Trip.find({});
        res.render('travel', {
            title: 'Travel',
            trips
        });
    } catch (err) {
        res.status(500).send(err);
    }
};

module.exports = {
    index,
    travel
};