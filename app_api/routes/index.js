const express = require('express');
const router = express.Router();

const jwt = require('express-jwt');

const tripsController = require('../controllers/trips');
const authController = require('../controllers/authentication');

const auth = jwt.expressjwt({
    secret: 'MY_SECRET',
    userProperty: 'payload',
    algorithms: ['HS256']
});

router
    .route('/trips')
    .get(tripsController.tripsList)
    .post(auth, tripsController.tripsAddTrip);

router
    .route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode)
    .put(auth, tripsController.tripsUpdateTrip)
    .delete(auth, tripsController.tripsDeleteTrip);

router.post('/register', authController.register);
router.post('/login', authController.login);

module.exports = router;