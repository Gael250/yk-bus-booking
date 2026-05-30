const express = require('express');
const router = express.Router();
const db = require('../db.js');

const isLoggedIn = (req, res, next) => {
    if (!req.session.user)
        return res.status(401).json({ message: 'Please login first' });
    next();
};

router.get('/', (req, res) => {
    const sql = `
        SELECT yk_bookings.*, yk_schedule.RouteName, yk_schedule.DeparturePoint,
        yk_schedule.Destination, yk_schedule.DepartureTime, yk_schedule.TicketPrice, users.Username
        FROM yk_bookings
        JOIN yk_schedule ON yk_bookings.Schedule_id = yk_schedule.Schedule_id
        JOIN yk_users ON yk_bookings.User_id = yk_users.User_id
    `;
    db.query(sql, (err, results) => {
        if (err) 
            return 
                res.status(500).json({ message: 'Failed to fetch bookings', error: err });
                res.status(200).json(results);
    });
});


router.get('/:id', (req, res) => {
    const { id } = req.params;
    const sql = `
        SELECT yk_bookings.*, yk_schedule.RouteName, yk_schedule.DeparturePoint,
        yk_schedule.Destination, yk_schedule.DepartureTime, yk_schedule.TicketPrice, users.Username
        FROM yk_bookings
        JOIN yk_schedule ON yk_bookings.Schedule_id = yk_schedule.Schedule_id
        JOIN yk_users ON yk_bookings.User_id = yk_users.User_id
        WHERE yk_bookings.Booking_id = ?
    `;
    db.query(sql, [id], (err, results) => {
        if (err) 
            return 
            res.status(500).json({ message: 'Failed to fetch booking', error: err });
        if (results.length === 0) 
            return 
            res.status(404).json({ message: 'Booking not found' });
            res.status(200).json(results[0]);
    });
});


router.post('/', isLoggedIn, (req, res) => {
    const { Schedule_id, PassengerName, PassengerGender, PassengerPhone, SeatNumber, PaymentStatus } = req.body;
    const User_id = req.session.user.user_id;
    const BookingDate = new Date().toISOString().split('T')[0];

    if (!Schedule_id || !PassengerName || !PassengerGender || !PassengerPhone || !SeatNumber || !PaymentStatus)
        return
             res.status(400).json({ message: 'All fields are required' });

    const sql = `INSERT INTO yk_bookings (Schedule_id, User_id, PassengerName, PassengerGender, PassengerPhone, SeatNumber, PaymentStatus, BookingDate) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
    const values = [Schedule_id, User_id, PassengerName, PassengerGender, PassengerPhone, SeatNumber, PaymentStatus, BookingDate];

    db.query(sql, values, (err, results) => {
        if (err) 
            return 
                res.status(500).json({ message: 'Failed to create booking', error: err });
                res.status(201).json({ message: 'Booking created successfully', Booking_id: results.insertId });
    });
});


router.get('/my/bookings', isLoggedIn, (req, res) => {
    const User_id = req.session.user.user_id;
    const sql = `
        SELECT yk_bookings.*, yk_schedule.RouteName, yk_schedule.DeparturePoint,
        yk_schedule.Destination, yk_schedule.DepartureTime, yk_schedule.TicketPrice
        FROM yk_bookings
        JOIN yk_schedule ON yk_bookings.Schedule_id = yk_schedule.Schedule_id
        WHERE yk_bookings.User_id = ?
    `;
    db.query(sql, [User_id], (err, results) => {
        if (err) 
            return 
                res.status(500).json({ message: 'Failed to fetch your bookings', error: err });
                res.status(200).json(results);
    });
});

router.delete('/:id', isLoggedIn, (req, res) => {
    const { id } = req.params;
    const User_id = req.session.user.user_id;
    const sql = 'DELETE FROM yk_bookings WHERE Booking_id = ? AND User_id = ?';
    db.query(sql, [id, User_id], (err, results) => {
        if (err) 
            return 
                res.status(500).json({ message: 'Failed to cancel booking', error: err });
        if (results.affectedRows === 0) 
            return 
                res.status(404).json({ message: 'Booking not found or not yours' });
                res.status(200).json({ message: 'Booking cancelled successfully' });
    });
});

module.exports = router;