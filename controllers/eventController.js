const Event = require('../models/Event');
const Attendance = require('../models/Attendance');
console.log("IMPORTED EVENT MODEL:", Event);
// 1. Get All Events
exports.getAllEvents = async (req, res) => {
    try {
        const events = await Event.find();
        res.status(200).json({ success: true, data: events });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 2. Create Event
exports.createEvent = async (req, res) => {
    try {
        const newEvent = new Event(req.body);
        await newEvent.save();
        res.status(201).json({ success: true, data: newEvent });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// 3. Register for Event
exports.registerEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) return res.status(404).json({ success: false, message: 'Event not found' });

        if (event.registeredStudents.length >= event.capacity) {
            return res.status(400).json({ success: false, message: 'Event is full' });
        }

        const { studentName } = req.body;
        event.registeredStudents.push(studentName);
        await event.save();

        res.status(200).json({ success: true, message: 'Registered successfully', data: event });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 4. Cancel Registration
exports.cancelRegistration = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) return res.status(404).json({ success: false, message: 'Event not found' });

        const { studentName } = req.body;
        event.registeredStudents = event.registeredStudents.filter(name => name !== studentName);
        await event.save();

        res.status(200).json({ success: true, message: 'Registration cancelled', data: event });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 5. Get Attendance
exports.getAttendance = async (req, res) => {
    try {
        const attendance = await Attendance.find({ eventId: req.params.id });
        res.status(200).json({ success: true, data: attendance });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 6. Mark Attendance
exports.markAttendance = async (req, res) => {
    try {
        const { studentName, status } = req.body;
        const attendance = new Attendance({
            eventId: req.params.id,
            studentName,
            status
        });
        await attendance.save();
        res.status(201).json({ success: true, data: attendance });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};