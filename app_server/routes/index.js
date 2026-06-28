const express = require('express');
const router = express.Router();
const controller = require('../controllers/travel');


router.get('/', controller.index);
router.get('/travel', controller.travel);

module.exports = router;