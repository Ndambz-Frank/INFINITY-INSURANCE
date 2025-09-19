const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    fullName: String,
    age: Number,
    email: String,
    address: String,
    password: String,
})

const UserModel = mongoose.model("registers", userSchema)
module.exports = UserModel;