const {register,login, getUser} = require("../controller/userController")
const auth = require("../middleware/auth")

const route = require("express").Router()

route.post("/",register)
route.get("/",auth,getUser)



route.post("/login",login)
module.exports = route
