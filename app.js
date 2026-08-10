const express = require("express")
const mongoose = require("mongoose")
require("dotenv/config")
require("dns").setServers(["8.8.8.8","1.1.1.1"])
const userRoutes = require("./routes/userRoutes")
const blogRoutes = require("./routes/blogRoutes")


const app = express()

app.use(express.json())

app.get("/", (req,res)=>{
    res.send("home")
})
app.use("/api/user",userRoutes)
app.use("/api/blog",blogRoutes)


app.listen(5000)

async function db() {
    try {
        const res = await mongoose.connect(process.env.DB)
        console.log(res.STATES.connected);
    } catch (error) {
        console.log(error.message);
    }
}
db()

