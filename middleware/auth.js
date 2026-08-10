const jwt = require("jsonwebtoken")

const auth = async (req,res,next) => {
    try {
        const token = req.header("token")
    const valiedToken = await jwt.verify(token,process.env.SEC)
    if(!valiedToken) return res.status(500).json({errors:true,message:"token is invalied"})
        next()
    } catch (error) {
        res.status(500).json({errors:true,message:error.message})
    }
}

module.exports = auth