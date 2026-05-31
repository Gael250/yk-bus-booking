const express = require('express')
const bcrypt = require('bcryptjs')
const router = express.Router();
const db = require('../db.js')

// POST register
router.post('/register', (req, res) => {
    const { Username, Password, UserRole } = req.body;
    const hashedPassword = bcrypt.hashSync(Password, 10);
    const sql = 'INSERT INTO yk_users(Username, Password, UserRole) VALUES(?,?,?)';
    const values = [Username, hashedPassword, UserRole];
    db.query(sql, values, (err, results) => {
        if (err) return res.status(500).json({ message: "Error", error: err });
        res.status(201).json({ message: "User created successfully" });
    });
});

// POST login
router.post("/login", (req, res) => {
    const { Username, Password } = req.body;
    const sql = 'SELECT * FROM yk_users WHERE Username = ?';
    db.query(sql, [Username], (err, results) => {
        if (err) return res.status(500).json({ message: 'Error', error: err });
        if (results.length === 0) return res.status(404).json({ message: "User not found" });
        const user = results[0];
        const isMatch = bcrypt.compareSync(Password, user.Password);
        if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });
        req.session.user = {
            user_id: user.User_id,
            Username: user.Username,
            UserRole: user.UserRole
        };
        return res.status(200).json({ message: "Login successfully", user: req.session.user });
    });
});

// POST logout
router.post('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) return res.status(500).json({ message: 'Logout failed' })
        res.status(200).json({ message: 'Logged out successfully' })
    })
})

module.exports = router