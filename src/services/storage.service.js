const ImageKit = require("imagekit"); 



const imagekit = new ImageKit({
    
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    urlEndpoint:process.env.IMAGEKIT_URL_ENDPOINT,
   
});


    async function uploadFile(buffer) {
    const result = await imagekit.upload({
        file: buffer.toString("base64"), // convert buffer to base64 string
        fileName: "image.jpg",
    });
    return result;
}

module.exports = { uploadFile };