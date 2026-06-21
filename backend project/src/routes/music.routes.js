 const express = require("express")
 const  musicController = require("../controller/music.constroller")
  const authMiddelware = require("../Authmiddelware/Auth.midelware")

//   const Allmusic = require("../controller/music.constroller")
 const multer = require('multer')


 const upload = multer({
    storage:multer.memoryStorage()
 }
 )

 

 const router = express.Router()

 router.post("/upload", authMiddelware.authArtist ,  upload.single("music") ,  musicController.CreateMusic)

 router.post("/album" ,   authMiddelware.authArtist, musicController.createAlbum)


 router.get("/" , authMiddelware.authUser    ,musicController.getAllmusic)

 router.get('/albums',  authMiddelware.authUser, musicController.getAllalbum)

 router.get('/albums/:getalbumId',  authMiddelware.authUser, musicController. getAlbumByID)

 module.exports = router




 