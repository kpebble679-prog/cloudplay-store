const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  email: String,
  password: String,
  ownedGames: [{ type: String }]
});

module.exports = mongoose.model("User", UserSchema);
