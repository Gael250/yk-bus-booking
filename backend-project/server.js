require ('dotenv').config();

const express = require('express')
const session = require('express-session')
const cors = require('cors')
const db = require('./db.js')


const usersRoute = require('./routes/users.js');
const busesRoute = require('./routes/buses.js');
const schedulesRoute = require('./routes/schedules.js');
const bookingsRoute = require('./routes/bookings.js');
const reportsRoute = require('./routes/reports.js');
const app = express();

app.use(express.json());

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie:{
        secure: false,
        maxAge: 1000 * 60 * 60,
        sameSite: 'lax',
        httpOnly: false
    }
}));

app.use('/users', usersRoute);
app.use('/buses', busesRoute);
app.use('/schedules', schedulesRoute);
app.use('/bookings', bookingsRoute);
app.use('/reports', reportsRoute);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`)
})