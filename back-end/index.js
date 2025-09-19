// Import required modules
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const RegisterModel = require('./models/Register')
const UserModel = require('./models/Users')
const bcrypt = require('bcrypt')

const app = express()
app.use(cors()) // Enable CORS for cross-origin requests
app.use(express.json()) // Parse incoming JSON requests

// Connect to MongoDB database
mongoose.connect('mongodb://127.0.0.1:27017/INFINITY');

// Registration endpoint
app.post('/register', (req, res) => {
    const { fullName, age, email, address, password } = req.body;
    // Hash the password before saving
    bcrypt.hash(password, 10)
    .then(hash => {
        // Create a new user in the Register collection
        RegisterModel.create({ fullName, age, email, address, password: hash })
        .then(REGISTER => res.json(REGISTER))
        .catch(err => res.json(err))
    }).catch(err => console.log(err.message))
})

// Create user endpoint (similar to register, possibly for admin use)
app.post('/createUser', (req, res) => {
    const { fullName, age, email, address, password } = req.body;
    // Hash the password before saving
    bcrypt.hash(password, 10)
    .then(hash => {        
        RegisterModel.create({ fullName, age, email, address, password: hash })
        .then(users => res.json(users))
        .catch(err => res.json(err))
    })
})

// Login endpoint
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    // Find user by email
    RegisterModel.findOne({ email: email })
    .then(user => {        
        if(user) {
            // Compare provided password with hashed password in DB
            bcrypt.compare(password, user.password, (err, response) => {
                if(response) {
                    res.json("LOGIN SUCCESSFUL")
                } else {
                    res.json("WRONG PASSWORD")
                }
            })
        } else {
            res.json("USER RECORDS DO NOT EXIST")
        }
    }).catch(err => res.json(err))
})

// Get all users (from Users collection)
app.get('/getUsers', (req, res) => {
    UserModel.find()
    .then(users => res.json(users))
    .catch(err => res.json(err))
})

// Get a single user by ID (from Register collection)
app.get('/getUser/:id', (req, res) => {
    const id = req.params.id;
    RegisterModel.findById({_id: id})
    .then(users => res.json(users))
    .catch(err => res.json(err))
})

// Delete a user by ID (from Register collection)
app.delete('/deleteUser/:id', (req, res) => {
    const id = req.params.id;
    RegisterModel.findByIdAndDelete({_id: id})
    .then(res => res.json(res))
    .catch(err => res.json(err))
})

// Update a user by ID (from Register collection)
app.put('/updateUser/:id', (req, res) => {
    const id = req.params.id;
    RegisterModel.findByIdAndUpdate({_id: id}, {fullName: req.body.fullName, age: req.body.age, email: req.body.email, address: req.body.address})
    .then(users => res.json(users))
    .catch(err => res.json(err))
})

// Start the server on port 3001
app.listen(3001, () => {
    console.log('SERVER IS RUNNING')
})