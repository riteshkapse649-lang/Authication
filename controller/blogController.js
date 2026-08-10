const Blog = require("../model/blog")

exports.getBlog = async (req,res) => {
    try {
        const data = await Blog.find()
        res.json({errors:false,data:data})
    } catch (error) {
        res.status(500).json({errors:true,message:error.message})
    }
}

exports.postBlog = async (req,res) => {
    try {
        const data = await Blog.create(req.body) 
        res.json({errors:false,data:data})
    } catch (error) {
        res.status(500).json({errors:true,message:errors.message})
    }
}

exports.putBlog = async (req,res) => {
    try {
        const data = await Blog.findByIdAndUpdate(req.params.id,req.body,{new:true})
        res.json({errors:false,data:data})
    } catch (error) {
        res.status(500).json({errors:true,message:error.message})
    }
}

exports.deleteBlog = async (req,res) => {
    try {
        const data = await Blog.findByIdAndDelete(req.params.id)
        res.json({errors:false,data:data})
    } catch (error) {
        res.status(500).json({errors:true,message:error.message})
    }
}