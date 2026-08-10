const {getBlog,postBlog,putBlog,deleteBlog} = require("../controller/blogController")
const auth = require("../middleware/auth")

const route = require("express").Router()

route.get("/",getBlog)
route.post("/",auth,postBlog)
route.put("/",auth,putBlog)
route.delete("/",auth,deleteBlog)

module.exports = route


