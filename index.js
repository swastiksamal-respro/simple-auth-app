require('dotenv').config()
const express = require('express')
const app = express()
const PORT =  process.env.PORT
const cors = require('cors')

const authRoutes = require("./routes/auth")
const authMiddleware = require("./middleware/authMiddleware")

app.use(cors())
app.use(express.json())

app.use("/auth", authRoutes)

//Protected route
app.get("/dashboard", authMiddleware, (req, res)=>{
    res.json({ message: "Welcome user"+ req.user.id })
})

app.listen(PORT,()=>{
    console.log(`Server running at PORT:${PORT}`)
})