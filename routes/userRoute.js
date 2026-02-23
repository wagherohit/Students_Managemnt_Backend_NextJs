const express = require('express')
const router = express.Router()
const User = require('../model/userModel.js')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')


router.post('/signUp',async(req,res)=>{
    try{

        const {name,email,password}=req.body
        if(!name || !email || !password){
            return res.status(400).json({
                message:"all field important"
            })
        }

        const exitinguser = await User.findOne({email})
        if(exitinguser){
            return res.status(400).json({
                message:"user alredy register"
            })
        }

        const hashPassword = await bcrypt.hash(password,10)

        const user = new User({
            name,
            email,
            password:hashPassword
        })

        await user.save()

        res.status(201).json({
            success: true,
            message:"user rigister",
            data:user
        })

    }
    catch(err){
        res.status(500).json({
            success:false,
            message:"server error"
        })

    }
})

router.post('/login',async(req,res)=>{
 try{
    const {email,password} = req.body
    if(!email ||!password){
        return res.status(400).json({
            message:"all field req"
        })
    }

    const exitinguser = await User.findOne({email})
    if(!exitinguser){
        return res.status(400).json({
            message:"user not rigister"
        })
    }

    const MatchPassword = await bcrypt.compare(password,exitinguser.password)
    if(!MatchPassword){
        return res.status(400).json({
            message:"incorrect Password"
        })
    }

    const token = jwt.sign(
        {id:exitinguser._id},
        process.env.JWT_SECRATE,
        {expiresIn:"1h"}
    )
   
    res.status(200).json({
        success: true,
        message:"Login SuccesFully",
        token
        
    })

    

 }
 catch(err){

 }
})

module.exports = router