const mongoose = require('mongoose')
const dotenv =require('dotenv')
dotenv.config()

const connectDB = async()=>{
try{
    await mongoose.connect(`${process.env.MONGODB_URL}/SampleDB`)
    console.log(`MongoDB Connect`)

}
catch(err){
    console.log(`MOngoDb Failed`)

}
}

connectDB()

module.exports = connectDB