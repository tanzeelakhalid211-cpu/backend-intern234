const express = require('express');
const router = express.Router();
const eventController = require('../controllers/eventController');

// 1. Get all events
router.get('/', eventController.getAllEvents);

// 2. Create event
router.post('/create', eventController.createEvent);

// 3. Register student for event
router.post('/:id/register', eventController.registerEvent);

// 4. Cancel registration
router.post('/:id/cancel', eventController.cancelRegistration);

// 5. Get attendance list
router.get('/:id/attendance', eventController.getAttendance);

// 6. Mark attendance
router.post('/:id/attendance', eventController.markAttendance);

module.exports = router;