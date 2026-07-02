const express = require('express')
const cors = require('cors')
const morgan = require('morgan')
const database = require('./config/database')
const {verifyGithub , createRepository , uploadFile} = require('./services/githubServices')
require('dotenv').config()

// Instance of express
const app = express()

// Connect Databse
database.connect()

// Middlewares
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(morgan("dev"))

const indexRoute = require('./routes/index')
const authRoutes = require("./routes/authRoute");
const userRoutes = require('./routes/userRoutes')
const submissionRoutes = require('./routes/submissionRoutes')

app.use("/" , indexRoute)
app.use("/api/v1/auth", authRoutes)
app.use("/api/v1/userRoute" , userRoutes)
app.use("/api/v1/submission" , submissionRoutes)

const PORT = process.env.PORT || 5000

// Default route
app.get("/" , (req , res) => {
    res.status(200).json({
        sucess:true,
        message:"Leetsync API running"
    })
})


app.listen(PORT, async() => {
    console.log(` Server running on http://localhost:${PORT}`);
    await verifyGithub()
    await createRepository()
    await uploadFile(
        "README.md",
        `# LeetSync AI

        This repository is automatically managed by LeetSync AI.

        🚀 Every accepted LeetCode solution is pushed here automatically.`,
            "Initial Commit"
    );
});