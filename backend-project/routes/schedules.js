const express = require('express');
const router = express.Router();
const db = require('../db.js');

// GET all schedules
router.get('/', (req, res) => {
    const sql = `
        SELECT yk_schedule.*, yk_buses.PlateNumber, yk_buses.BusType, yk_buses.TotalSeats
        FROM yk_schedule
        JOIN yk_buses ON yk_schedule.Bus_id = yk_buses.Bus_id
    `;
    db.query(sql, (err, results) => {
        if (err)
            return res.status(500).json({ message: 'Failed to fetch schedules', error: err });
        res.status(200).json(results);
    });
});

// GET one schedule
router.get('/:id', (req, res) => {
    const { id } = req.params;
    const sql = `
        SELECT yk_schedule.*, yk_buses.PlateNumber, yk_buses.BusType
        FROM yk_schedule
        JOIN yk_buses ON yk_schedule.Bus_id = yk_buses.Bus_id
        WHERE yk_schedule.Schedule_id = ?
    `;
    db.query(sql, [id], (err, results) => {
        if (err)
            return res.status(500).json({ message: 'Failed to fetch schedule', error: err });
        if (results.length === 0)
            return res.status(404).json({ message: 'Schedule not found' });
        res.status(200).json(results[0]);
    });
});

// POST create schedule
router.post('/', (req, res) => {
    const { Bus_id, RouteName, DeparturePoint, Destination, DepartureTime, EstimatedArrivalTime, TicketPrice, ScheduleStatus } = req.body;

    if (!Bus_id || !RouteName || !DeparturePoint || !Destination || !DepartureTime || !EstimatedArrivalTime || !TicketPrice || !ScheduleStatus)
        return res.status(400).json({ message: 'All fields are required' });

    const sql = `INSERT INTO yk_schedule (Bus_id, RouteName, DeparturePoint, Destination, DepartureTime, EstimatedArrivalTime, TicketPrice, ScheduleStatus) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
    const values = [Bus_id, RouteName, DeparturePoint, Destination, DepartureTime, EstimatedArrivalTime, TicketPrice, ScheduleStatus];

    db.query(sql, values, (err, results) => {
        if (err)
            return res.status(500).json({ message: 'Failed to create schedule', error: err });
        res.status(201).json({ message: 'Schedule created successfully', Schedule_id: results.insertId });
    });
});

// PUT update schedule
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { Bus_id, RouteName, DeparturePoint, Destination, DepartureTime, EstimatedArrivalTime, TicketPrice, ScheduleStatus } = req.body;

    const sql = `UPDATE yk_schedule SET Bus_id=?, RouteName=?, DeparturePoint=?, Destination=?, DepartureTime=?, EstimatedArrivalTime=?, TicketPrice=?, ScheduleStatus=? WHERE Schedule_id=?`;
    const values = [Bus_id, RouteName, DeparturePoint, Destination, DepartureTime, EstimatedArrivalTime, TicketPrice, ScheduleStatus, id];

    db.query(sql, values, (err, results) => {
        if (err)
            return res.status(500).json({ message: 'Failed to update schedule', error: err });
        if (results.affectedRows === 0)
            return res.status(404).json({ message: 'Schedule not found' });
        res.status(200).json({ message: 'Schedule updated successfully' });
    });
});

// DELETE schedule
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'DELETE FROM yk_schedule WHERE Schedule_id = ?';
    db.query(sql, [id], (err, results) => {
        if (err)
            return res.status(500).json({ message: 'Failed to delete schedule', error: err });
        if (results.affectedRows === 0)
            return res.status(404).json({ message: 'Schedule not found' });
        res.status(200).json({ message: 'Schedule deleted successfully' });
    });
});

module.exports = router;