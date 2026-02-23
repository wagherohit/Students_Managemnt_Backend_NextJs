const express = require('express')
const app = express()
const cors = require('cors')
const dotenv = require('dotenv')
const connectDB =require('./config/db.js')
const userRouter = require('./routes/userRoute.js')
const studentRouter = require('./routes/studentsRoute.js')
dotenv.config()


app.use('/uploads',express.static('uploads/'))
app.use(express.urlencoded({extended:true}))
app.use(cors())
app.use(express.json())

app.use('/api',userRouter)
app.use('/api',studentRouter)


app.get('/',(req,res)=>{
    res.send("api is calling")
})

const PORT = process.env.PORT

app.listen(PORT,()=>{
    console.log(`Server is running ${PORT}`)
})