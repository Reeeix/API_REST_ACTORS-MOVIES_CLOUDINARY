const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    poster: { type: String, required: false }, 
    actors: [{ type: mongoose.Schema.Types.ObjectId, ref: "actors" }]
  },
  {
    timestamps: true
  }
);


const movies = mongoose.model("movies", movieSchema, "movies");
module.exports = movies;