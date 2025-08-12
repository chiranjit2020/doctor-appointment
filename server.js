const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();

app.use( cors() );
app.use( express.json() );

mongoose.connect( 'mongodb://localhost:27017/codeworm' );

const FormSchema = new mongoose.Schema({
    name: String,
    age: Number,
    department: String,
    email: String,
    phone: String,
    date: String,
    time: String,
    notes: String
});

const Appointment = mongoose.model( 'Appointment', FormSchema );

app.post('/submit', async (req, res) => {

    try {
        const appointment = new Appointment(req.body);
        await appointment.save();

        res.json({
            success: true,
            message: 'Appointment booked successfully!'
        })
        
    } catch (error) {
       console.log(err);
       res.status(500).json({
        success: false,
        message: 'Failed to save appointment!'
       }) 
    }

})



app.listen(3000, () => console.log('Server is running on http://localhost:3000'));

