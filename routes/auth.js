const express = require("express")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const db = require("../db")

const router = express.Router()
// Register
router.post("/register", async(req, res)=>{

    const {email, password} = req.body

    const hashedPassword =  await bcrypt.hash(password, 10)

    db.query(
        "INSERT INTO USERS (email, password) VALUES (?,?)",[email, hashedPassword],
        (err)=>{
            if(err) return res.status(500).json(err)
            res.json({ message:"User registered" })
        }
    )
})

// Login 

router.post("/login", (req, res)=>{
    const { email, password } = req.body

    db.query( "SELECT * FROM USERS WHERE email = ?", [email], async (err, results) =>{
            if(err) return res.status(500).json(err)
            if(results.length === 0)
                return res.status(400).json({ message:"User not found" })

            const user = results[0]

            const isMatch = await bcrypt.compare(password, user.password)

            if(!isMatch)
                return res.status(400).json({ message: "Invalid credentials "})

            // here server is sending a token after login is successful.
            const token = jwt.sign(
                { id: user.id },
                process.env.JWT_SECRET,
                { expiresIn: "1h" }
            )

            res.json({ token })
        })
})

module.exports = router