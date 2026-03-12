const { deleteFile } = require('../../utils/deletefile');
const Actor = require('../models/actors');
const Movies = require('../models/movies');

const getActors = async (req, res) => {
    try {
        const actors = await Actor.find();
        return res.status(200).json(actors);
    } catch (error) {
        return res.status(400).json("No se han encontrado los actores");
    }
};

const createActor = async (req, res) => {
    try {
        const newActor = new Actor(req.body);

        if (req.file) {
            newActor.photo = req.file.path;
        }
        const actorSaved = await newActor.save();
        res.status(200).json(`El siguiente actor ha sido añadido con éxito: ${actorSaved}`)
    } catch (error) {
        res.status(400).json(error);
    }
};

const getActorById = async (req, res) => {
    try {
        const { id } = req.params;
        const actor = await Actor.findById(id);

        if (!actor) {
            return res.status(404).json("Actor no encontrado");
        }

        return res.status(200).json(actor);
    } catch (error) {
        return res.status(400).json("Actor no encontrado");
    }
};

const updateActor = async (req, res) => {
    try {
        const { id } = req.params;
        const actorToUpdate = await Actor.findById(id);

        if (!actorToUpdate) {
            return res.status(404).json("Actor no encontrado");
        }

        const updatedData = { ...req.body };

        if (req.file) {
            updatedData.photo = req.file.path;
        }

        const updatedActor = await Actor.findByIdAndUpdate(id, updatedData, { returnDocument: "after" });

        if (req.file && actorToUpdate.photo) {
            deleteFile(actorToUpdate.photo);
        }

        return res.status(200).json(updatedActor);
    } catch (error) {
        return res.status(400).json("Error al actualizar el actor")
    }
};

const deleteActor = async (req, res) => {
    try {
        const { id } = req.params;
        const actorTodelete = await Actor.findById(id);

        if (!actorTodelete) {
            return res.status(404).json("Actor no encontrado");
        }

        const actorDeleted = await Actor.findByIdAndDelete(id);

        await Movies.updateMany({ actors: id }, { $pull: { actors: id } });

        if (actorTodelete.photo) {
            deleteFile(actorTodelete.photo);
        }
    
        return res.status(200).json(`Elemento eliminado con éxito: ${actorDeleted}`)
    } catch (error) {
        console.log(error)
        return res.status(400).json("error");
        
    }
};

module.exports = {
    getActors,
    createActor,
    getActorById,
    updateActor,
    deleteActor
};