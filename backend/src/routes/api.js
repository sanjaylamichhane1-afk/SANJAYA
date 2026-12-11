const express = require('express');
const { validationResult } = require('express-validator');
const c = require('../controllers/mainController');
const { reservationValidators, contactValidators } = require('../middleware/validators');
const auth = require('../middleware/auth');

const router = express.Router();

function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  next();
}

router.get('/menu', c.getMenu);
router.post('/reservations', reservationValidators, validate, c.createReservation);
router.post('/contact', contactValidators, validate, c.createContact);
router.post('/admin/login', c.adminLogin);

router.get('/admin/reservations', auth, c.adminReservations);
router.patch('/admin/reservations/:id', auth, c.updateReservation);
router.get('/admin/contacts', auth, c.adminContacts);
router.get('/admin/categories', auth, c.adminCategories);
router.post('/admin/menu', auth, c.createMenuItem);
router.put('/admin/menu/:id', auth, c.updateMenuItem);
router.delete('/admin/menu/:id', auth, c.deleteMenuItem);
router.get('/admin/stats', auth, c.adminStats);

module.exports = router;
