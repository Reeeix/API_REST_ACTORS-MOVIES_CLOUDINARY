const upload = require('../../middlewares/file');
const { getActors, updateActor, deleteActor, createActor } = require('../controllers/actors');

const actorsRouter = require('express').Router();

actorsRouter.post("/", upload.single("photo"), createActor);
actorsRouter.get("/", getActors);
actorsRouter.put("/:id", updateActor);
actorsRouter.delete("/:id", deleteActor); 


module.exports = actorsRouter;