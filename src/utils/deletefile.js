const cloudinary = require("cloudinary").v2;


const deleteFile = (url) => {
    if (!url) return;

    let public_id = "";
    const array = url.split("/");
    const folderName = array.at(-2); 
    const fileName = array.at(-1).split(".")[0];
    public_id = `${folderName}/${fileName}`;

    cloudinary.uploader.destroy(public_id)
        .catch((error) => console.log(error));
};

module.exports = { deleteFile };