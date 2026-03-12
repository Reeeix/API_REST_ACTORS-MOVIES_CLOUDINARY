const { deleteFile } = require("../../utils/deletefile");
const Actor = require("../models/actors");
const Movies = require("../models/movies");

const normalizeActors = (actors) => {
  if (!actors) return [];
  if (Array.isArray(actors)) return actors;
  return [actors];
};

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

    if (!movie) {
      return res.status(404).json("Película no encontrada");
    }

    return res.status(200).json(movie);
  } catch (error) {
    return res.status(400).json("Película no encontrada");
  }
};

const createMovie = async (req, res) => {
  try {
    const actors = normalizeActors(req.body.actors);

    if (actors.length > 0) {
      const existingActors = await Actor.countDocuments({ _id: { $in: actors } });

      if (existingActors !== actors.length) {
        return res.status(400).json("Uno o varios IDs de actores no existen");
      }
    }

    const newMovie = new Movies(req.body);

    if (actors.length > 0) {
      newMovie.actors = actors;
    }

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
    const movieToUpdate = await Movies.findById(id);

    if (!movieToUpdate) {
      return res.status(404).json("Película no encontrada");
    }

    const updatedData = { ...req.body };
    const updateQuery = {};

    if (updatedData.actors) {
      const actorsToAdd = normalizeActors(updatedData.actors);
      const existingActors = await Actor.countDocuments({ _id: { $in: actorsToAdd } });

      if (existingActors !== actorsToAdd.length) {
        return res.status(400).json("Uno o varios IDs de actores no existen");
      }

      updateQuery.$addToSet = { actors: { $each: actorsToAdd } };
      delete updatedData.actors;
    }

    if (Object.keys(updatedData).length > 0) {
      updateQuery.$set = updatedData;
    }

    if (req.file) {
      if (!updateQuery.$set) {
        updateQuery.$set = {};
      }
      updateQuery.$set.poster = req.file.path;
    }

    const updatedMovie = await Movies.findByIdAndUpdate(id, updateQuery, { returnDocument: "after" });

    if (req.file && movieToUpdate.poster) {
      deleteFile(movieToUpdate.poster);
    }

    return res.status(200).json(updatedMovie);
  } catch (error) {
    return res.status(400).json("Error al actualizar la película");
  }
};


const deleteMovie = async (req, res) => {
  try {
    const { id } = req.params;
    const movieToDelete = await Movies.findById(id);

    if (!movieToDelete) {
      return res.status(404).json("Película no encontrada");
    }

    const movieDeleted = await Movies.findByIdAndDelete(id);

    if (movieToDelete.poster) {
      deleteFile(movieToDelete.poster);
    }
    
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