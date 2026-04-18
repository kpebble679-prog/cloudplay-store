const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  userId: String,
  gameId: String,
  paid: Boolean
});

module.exports = mongoose.model("Order", OrderSchema);
