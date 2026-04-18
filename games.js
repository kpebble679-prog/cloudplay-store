const router = require("express").Router();
const Game = require("../models/Game");

router.get("/", async (req,res)=>{
  res.json(await Game.find());
});

router.post("/", async (req,res)=>{
  const g = await Game.create(req.body);
  res.json(g);
});

module.exports = router;
