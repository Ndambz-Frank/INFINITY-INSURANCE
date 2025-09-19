// Import mongoose for MongoDB object modeling
const mongoose = require('mongoose')

// Define the schema for user registration
const RegisterSchema = new mongoose.Schema({
    fullName: String, // User's full name
    age: Number,      // User's age
    email: String,    // User's email address
    address: String,  // User's address
    password: String  // User's hashed password
})

// Create the model for the Register collection
const RegisterModel = mongoose.model("REGISTER", RegisterSchema)
// Export the model for use in other files
module.exports = RegisterModel;