const express = require("express")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
// const User = require("../models/User")

const router = express.Router()

// Mock user storage for testing
const mockUsers = []

router.post("/register", async(req,res)=>{

const {name,email,password} = req.body

// Check if user already exists
const existingUser = mockUsers.find(user => user.email === email)
if (existingUser) {
return res.status(400).json({message:"User already exists"})
}

const hashedPassword = await bcrypt.hash(password,10)

const user = {
id: Date.now().toString(),
name,
email,
password:hashedPassword,
createdAt: new Date()
}

mockUsers.push(user)

console.log(`Mock user registered: ${email}`)

res.json({message:"User registered successfully"})

})

router.post("/login", async(req,res)=>{

const {email,password} = req.body

const user = mockUsers.find(u => u.email === email)

if(!user){
return res.status(400).json({message:"User not found"})
}

const valid = await bcrypt.compare(password,user.password)

if(!valid){
return res.status(400).json({message:"Wrong password"})
}

const token = jwt.sign(
{id:user.id},
process.env.JWT_SECRET,
{expiresIn:"1d"}
)

console.log(`Mock user logged in: ${email}`)

res.json({token})

})

module.exports = router