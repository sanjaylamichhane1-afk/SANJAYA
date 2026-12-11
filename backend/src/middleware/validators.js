const { body } = require('express-validator');
const reservationValidators = [
  body('name').trim().notEmpty(),
  body('phone').trim().notEmpty(),
  body('guests').isInt({ min: 1, max: 50 }),
  body('date').isISO8601(),
  body('time').matches(/^\d{2}:\d{2}$/),
];
const contactValidators = [
  body('name').trim().notEmpty(),
  body('email').isEmail(),
  body('message').trim().notEmpty(),
];
module.exports = { reservationValidators, contactValidators };
