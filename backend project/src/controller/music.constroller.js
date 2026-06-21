const musicModel = require("../models/music.model")

const albumModel = require("../models/album.model")

const {uploadFile} = require("../service/storage.service")

const jwt = require("jsonwebtoken")

async function CreateMusic(req, res) {

    


        const { title } = req.body;

        const file = req.file;


        if(!file){
            return res.status(400).json({
                message:"File required"
            });
        }


        const result = await uploadFile(
            file.buffer.toString("base64")
        );


        const music = await musicModel.create({

            uri: result.url,

            title,

            artist: req.user.id

        });



        return res.status(201).json({

            id: music._id,

            uri: music.uri,

            title: music.title,

            artist: music.artist

        });



    }  
 


async function createAlbum(req ,res) {
     

   const {title ,musics } = req.body


   const album = await albumModel.create({
    title,
    artist:req.user.id,
    musics:musics,
   })

   res.status(201).json({
    message: "album created successfully",
    album:{
        id:album.id,
        title:album.title,
        artist:album.artist,
        musics:album.musics

    }

   })




    }


async function getAllmusic(req , res) {

    const musics = await musicModel.find()


    res.status(200).json({
        message : "musics fetched successfully",
        musics : musics
    })
    
}

async function  getAllalbum(req , res) {

    const albums =  await albumModel.find().select("title artist").populate("artist" ,"username email") 
    res.status(200).json({
        message: "albumis fetched successfully",
        albums: albums
    })
    
}



async function  getAlbumByID(req ,res) {

    const albumId = await albumModel.findById(req.params.getalbumId).populate("artist" , "username email")
 
    return res.status(200).json({
        message:"album fetched successfully",
        album: albumId
    })

}

   


        
    



module.exports = {CreateMusic,createAlbum , getAllmusic ,getAllalbum ,getAlbumByID}

