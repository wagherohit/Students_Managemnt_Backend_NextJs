const express = require('express')
const router = express.Router()
const uploads = require('../config/multer.js')
const Students = require('../model/studentModel.js')
const fs = require('fs')


router.post('/save',uploads.single('image'),async(req,res)=>{
    try{
        const{name,email,address} = req.body
        if(!req.file){
            return res.status(400).json({
                message:"image is req"
            })
        }

        const student = new Students({
            name,
            email,
            address,
            image:req.file.path
        })
 
        await student.save()

        res.status(201).json({
            success:true,
            message:"data created",
            data:student
        })
    }
    catch(err){
 
        console.log(err)
    }
})

router.get('/user',async(req,res)=>{
    try{

        const student = await Students.find()
        res.status(200).json({
            success:true,
            message:"all data get",
            data:student
        })

    }
    catch(err){
 console.log(err)
    }
})

router.get('/user/:id',async(req,res)=>{
    try{
        const {id} = req.params
        const student = await Students.findById(id)
        if(!student){
            return res.status(404).json({
                message:"students not found"
            })
        }

        res.status(200).json({
            success:true,
            message:"single data get",
            data :student
        })

    }
    catch(err){
 
        console.log(err)
    }
})

router.delete('/delete/:id',async(req,res)=>{
    try{

        const {id} = req.params
        const student = await Students.findById(id)
        if(!student){
            return res.status(400).json({
                message: "students not found"
            })
        }

         fs.unlinkSync(student.image)
         await Students.findByIdAndDelete(id)

        res.status(200).json({
            success:true,
            message:"student deleted",
        })

    }
    catch(err){
        console.log(err)
    }
})

router.put('/update/:id',uploads.single('image'),async(req,res)=>{
    try{

        const {id} = req.params

        if(req.file){
            req.body.image = req.file.path
        }

        const student = await Students.findByIdAndUpdate(id,req.body)

         res.status(200).json({
            success:true,
            message:"update succesfully",
            data:student
        })


    }
    catch(err){
  console.log(err)
    }
})

module.exports =router