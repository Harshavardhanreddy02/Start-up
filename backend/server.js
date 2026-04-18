require("dotenv").config()

const express = require("express")
const cors = require("cors")

// const connectDB = require("./config/db")

const authRoutes = require("./routes/authRoutes")
const priceRoutes = require("./routes/priceRoutes")

const app = express()

// connectDB()

app.use(cors())
app.use(express.json())

app.use("/api/auth",authRoutes)
app.use("/api/prices",priceRoutes)
app.use("/api/marketplace",priceRoutes)

app.listen(process.env.PORT,()=>{
console.log("Server running on port "+process.env.PORT)
})