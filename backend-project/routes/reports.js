const express = require('express');
const router = express.Router();
const db = require('../db.js');

router.get('/total-bookings', (req, res) => {
    const sql = 'SELECT COUNT(*) AS TotalBookings FROM yk_bookings';
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ message: 'Failed to get total bookings', error: err });
        res.status(200).json(results[0]);
    });
});


router.get('/total-revenue', (req, res) => {
    const sql = 'SELECT SUM(PaymentStatus) AS TotalRevenue FROM yk_bookings';
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ message: 'Failed to get revenue', error: err });
        res.status(200).json(results[0]);
    });
});


router.get('/daily-bookings', (req, res) => {
    const sql = `
        SELECT 
            BookingDate,
            COUNT(*) AS TotalBookings,
            SUM(PaymentStatus) AS DailyRevenue
        FROM yk_bookings
        GROUP BY BookingDate
        ORDER BY BookingDate DESC
    `;
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ message: 'Failed to get daily bookings', error: err });
        res.status(200).json(results);
    });
});


router.get('/passengers-by-route', (req, res) => {
    const sql = `
        SELECT
            yk_schedule.RouteName,
            yk_schedule.DeparturePoint,
            yk_schedule.Destination,
            yk_bookings.PassengerName,
            yk_bookings.PassengerGender,
            yk_bookings.PassengerPhone,
            yk_bookings.SeatNumber,
            yk_bookings.BookingDate
        FROM yk_bookings
        JOIN yk_schedule ON yk_bookings.Schedule_id = yk_schedule.Schedule_id
        ORDER BY yk_schedule.RouteName
    `;
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ message: 'Failed to get passengers', error: err });
        res.status(200).json(results);
    });
});

module.exports = router;