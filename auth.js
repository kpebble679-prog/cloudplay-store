const router = require("express").Router();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

router.post("/register", async (req,res)=>{
  const hash = await bcrypt.hash(req.body.password,10);
  const user = await User.create({email:req.body.email,password:hash});
  res.json(user);
});

router.post("/login", async (req,res)=>{
  const user = await User.findOne({email:req.body.email});
  if(!user) return res.status(400).json("No user");

  const ok = await bcrypt.compare(req.body.password,user.password);
  if(!ok) return res.status(400).json("Wrong");

  const token = jwt.sign({id:user._id},process.env.JWT_SECRET);
  res.json({token,user});
});

module.exports = router;
