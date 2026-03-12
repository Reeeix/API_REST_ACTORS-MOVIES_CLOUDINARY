const upload = require('../../middlewares/file');
const { getActors, getActorById, updateActor, deleteActor, createActor } = require('../controllers/actors');

const actorsRouter = require('express').Router();

actorsRouter.post("/", upload.single("photo"), createActor);
actorsRouter.get("/", getActors);
actorsRouter.get("/:id", getActorById);
actorsRouter.put("/:id", upload.single("photo"), updateActor);
actorsRouter.delete("/:id", deleteActor); 


module.exports = actorsRouter;