const mongoose = require("mongoose");

const actorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    photo: { type: String, required: true }
    }
  ,
  {
    timestamps: true
  }
);


const actors = mongoose.model("actors", actorSchema, "actors");

module.exports = actors;