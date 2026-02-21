const cloudinary = require("cloudinary").v2;


const deleteFile = (url) => {
    let public_id = "";
    const array = url.split("/");
    const folderName = array.at(-2); 
    const fileName = array.at(-1).split(".")[0];
    public_id = `${folderName}/${fileName}`;
    cloudinary.uploader.destroy(public_id), () => {
        console.log("Eliminado el archivo con éxito");
    };
};

module.exports = { deleteFile };