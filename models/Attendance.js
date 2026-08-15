const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
    eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
    studentName: { type: String, required: true },
    status: { type: String, enum: ['Present', 'Absent'], default: 'Present' },
    markedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Attendance', attendanceSchema);