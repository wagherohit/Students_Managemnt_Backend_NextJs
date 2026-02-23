const mongoose = require('mongoose')

const studentSchema = new mongoose.Schema({
    name:String,
    email:String,
    address:String,
    image:String
})


module.exports = mongoose.model('students',studentSchema)