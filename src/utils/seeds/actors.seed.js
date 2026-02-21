require("dotenv").config();

const actorsData = require("../../data/actors.js");
const Actors = require("../../api/models/actors.js");
const mongoose = require("mongoose");
const { connectCloudinary } = require("../../config/cloudinary.js");
const cloudinary = require("cloudinary").v2;

connectCloudinary();

mongoose
  .connect(process.env.DB_URL)
  .then(async () => {
    console.log("✅ Conectado a la DB");

    const allActors = await Actors.find();
    console.log(`🎬 Actores encontrados: ${allActors.length}`);

    if (allActors.length) {
      await Actors.collection.drop();
      console.log("🗑️ Colección actores eliminada");
    }
  })
  .then(async () => {
    for (const actor of actorsData) {
      const result = await cloudinary.uploader.upload(actor.imagePath, {folder: "actor"});

      await Actors.create({
        name: actor.name,
        photo: result.url
      })
    }
    console.log("🎉 Actores insertados correctamente");
  })
  .catch((err) => console.log("❌ Error:", err))
  .finally(() => {
    mongoose.disconnect();
    console.log("🔌 Desconectado de la DB");
  });
