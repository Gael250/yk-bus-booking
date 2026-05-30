const express = require('express');
const router = express.Router();
const db = require('../db.js');

// GET all buses
router.get('/', (req, res) => {
    const sql = 'SELECT * FROM yk_buses';
    db.query(sql, (err, results) => {
        if (err)
            return res.status(500).json({ message: 'Error', error: err });
        res.status(200).json(results);
    });
});

// GET one bus
router.get('/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'SELECT * FROM yk_buses WHERE Bus_id = ?';
    db.query(sql, [id], (err, results) => {
        if (err)
            return res.status(500).json({ message: 'Failed to get bus', error: err });
        if (results.length === 0)
            return res.status(404).json({ message: 'Bus not found' });
        res.status(200).json(results[0]);
    });
});

// POST add bus
router.post('/', (req, res) => {
    const { PlateNumber, TotalSeats, BusType } = req.body;

    if (!PlateNumber || !TotalSeats || !BusType)  // Bug 2 fixed
        return res.status(400).json({ message: 'All fields are required' });

    const sql = 'INSERT INTO yk_buses (PlateNumber, TotalSeats, BusType) VALUES (?, ?, ?)';
    const values = [PlateNumber, TotalSeats, BusType];  // Bug 3 fixed

    db.query(sql, values, (err, results) => {
        if (err)
            return res.status(500).json({ message: 'Failed to add', error: err });
        res.status(201).json({ message: 'Bus added successfully', Bus_id: results.insertId });
    });
});

// PUT update bus
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { PlateNumber, TotalSeats, BusType } = req.body;

    const sql = 'UPDATE yk_buses SET PlateNumber = ?, TotalSeats = ?, BusType = ? WHERE Bus_id = ?';
    const values = [PlateNumber, TotalSeats, BusType, id];

    db.query(sql, values, (err, results) => {
        if (err)
            return res.status(500).json({ message: 'Failed to update bus', error: err });
        if (results.affectedRows === 0)
            return res.status(404).json({ message: 'Bus not found' });
        res.status(200).json({ message: 'Bus updated successfully' });
    });
});

// DELETE bus
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'DELETE FROM yk_buses WHERE Bus_id = ?';
    db.query(sql, [id], (err, results) => {
        if (err)
            return res.status(500).json({ message: 'Failed to delete bus', error: err });
        if (results.affectedRows === 0)
            return res.status(404).json({ message: 'Bus not found' });
        res.status(200).json({ message: 'Bus deleted successfully' });
    });
});

module.exports = router;