const upload = require("../../middlewares/file");

const { getMovies, getMovieById, createMovie, updateMovie, deleteMovie} = require("../controllers/movies");

const moviesRouter = require("express").Router();

moviesRouter.get("/", getMovies);
moviesRouter.get("/:id", getMovieById);
moviesRouter.post("/", upload.single("poster"), createMovie);
moviesRouter.put("/:id", upload.single("poster"), updateMovie);
moviesRouter.delete("/:id", deleteMovie);

module.exports = moviesRouter;