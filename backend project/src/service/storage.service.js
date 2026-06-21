const { ImageKit } = require("@imagekit/nodejs")
 
require("dotenv").config();

const ImageKitClient = new ImageKit({
    privateKey : "private_ZJ0dv99KMJZTrY4AbLltOL5zzg0=",
})

async function uploadFile(file) {
    const result = await ImageKitClient.files.upload({
        file,
        fileName: "music_" + Date.now(),
        folder: "yt-complete-backend/music"
    })

    return result;
}


module.exports = { uploadFile }