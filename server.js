const express = require("express");
const cors=require("cors");
const dotenv = require("dotenv");

dotenv.config();

const db = require("./config/db")

const authRoutes = require("./routes/authRoutes")
// const userRoutes = require("./routes/userRoutes");

const app=express();

app.use(cors());
app.use(express.json());

app.get("/",(req,res)=>{
    res.send("JWT Auth API Running.")
})

app.use("/api/auth", authRoutes)
// const userRoutes = require("./routes/userRoutes");

const PORT = process.env.PORT || 5000

app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`)
})