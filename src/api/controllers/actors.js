const { deleteFile } = require('../../utils/deletefile');
const Actor = require('../models/actors');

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

const updateActor = async (req, res) => {
    try {
        const { id } = req.params;
        const newActor = new Actor(req.body);
        newActor._id = id;
        const updatedActor = await Actor.findByIdAndUpdate(id, newActor, {returnDocument:"after"});
        res.status(200).json(updatedActor);
    } catch (error) {
        return res.status(400).json("Error al actualizar el actor")
    }
};

const deleteActor = async (req, res) => {
    try {
        const { id } = req.params;
        const actorTodelete = await Actor.findById(id);
        const actorDeleted = await Actor.findByIdAndDelete(id);

        deleteFile(actorTodelete.photo);
    
        return res.status(200).json(`Elemento eliminado con éxito: ${actorDeleted}`)
    } catch (error) {
        console.log(error)
        return res.status(400).json("error");
        
    }
};

module.exports = {
    getActors,
    createActor,
    updateActor,
    deleteActor
};