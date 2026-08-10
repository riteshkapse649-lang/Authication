const User = require("../model/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  try {
    const userExist = await User.findOne({ email: req.body.email });
    if (userExist)
      return res
        .status(500)
        .json({ errors: true, message: "USer allready exist" });
    req.body.password = await bcrypt.hash(req.body.password, 10);
    const data = await User.create(req.body);
    return res.json({ erros: false, data: data });
  } catch (error) {
    res.status(500).json({ errors: true, message: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const userExist = await User.findOne({ email: req.body.email });
    if (!userExist)
      return res
        .status(500)
        .json({ erros: true, message: "email or password is invalied" });
    const comparePassword = await bcrypt.compare(
      req.body.password,
      userExist.password,
    );
    if (!comparePassword)
      return res
        .status(500)
        .json({ errors: true, message: "email or password is invalied" });
    const token = await jwt.sign({ _id: userExist._id }, process.env.SEC);
    res.json({ errors: false, data: { token: token, user: userExist } });
  } catch (error) {
    res.status(500).json({ errors: true, message: error.message });
  }
};
