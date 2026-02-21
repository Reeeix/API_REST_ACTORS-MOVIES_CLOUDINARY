require("dotenv").config();
const express = require('express');  
const { connectDB } = require('./src/config/bd.js');
const actorsRouter = require("./src/api/routes/actors");
const { connectCloudinary } = require("./src/config/cloudinary.js");
const moviesRouter = require("./src/api/routes/movies.js");


const app = express();
console.log(process.env.DB_URL)

connectDB();
connectCloudinary();


app.use(express.json());

app.use("/actors", actorsRouter);
app.use("/movies", moviesRouter)

app.listen(3000, () => {
    console.log('Servidor levantado en: http://localhost:3000');
});