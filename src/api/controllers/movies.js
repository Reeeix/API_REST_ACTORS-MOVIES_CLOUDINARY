const { deleteFile } = require("../../utils/deletefile");
const Movies = require("../models/movies");

const getMovies = async (req, res) => {
  try {
    const movies = await Movies.find().populate("actors");
    return res.status(200).json(movies);
  } catch (error) {
    return res.status(400).json("No se han encontrado las películas");
  }
};

const getMovieById = async (req, res) => {
  try {
    const { id } = req.params;
    const movie = await Movies.findById(id).populate("actors");

    return res.status(200).json(movie);
  } catch (error) {
    return res.status(400).json("Película no encontrada");
  }
};

const createMovie = async (req, res) => {
  try {
    const newMovie = new Movies(req.body);

    if (req.file) {
      newMovie.poster = req.file.path; 
    }

    const movieSaved = await newMovie.save();
    return res.status(200).json(movieSaved);
  } catch (error) {
    return res.status(400).json("Error al crear la película");
  }
};


const updateMovie = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedData = { ...req.body };

    if (req.file) {
      updatedData.poster = req.file.path;
    }

    const updatedMovie = await Movies.findByIdAndUpdate(id, updatedData, {returnDocument:"after"});
      //lo de return document, es porque me ponia esto:  Warning: mongoose: the `new` option for `findOneAndUpdate()` and `findOneAndReplace()` is deprecated. Use `returnDocument: 'after'` instead.
    return res.status(200).json(updatedMovie);
  } catch (error) {
    return res.status(400).json("Error al actualizar la película");
  }
};


const deleteMovie = async (req, res) => {
  try {
    const { id } = req.params;
    const movieToDelete = await Movies.findById(id);
    const movieDeleted = await Movies.findByIdAndDelete(id);

    deleteFile(movieToDelete.poster);
    
    return res.status(200).json(`Elemento eliminado con éxito: ${movieDeleted}`);

  } catch (error) {
    console.log(error);
    return res.status(400).json("Error");
  }
};

module.exports = {
  getMovies,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie
};