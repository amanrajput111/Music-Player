const express = require('express');
 
const authController = require('../controller/auth.Controller');
const router = express.Router();



router.post('/register',authController.registerUser)
router.post('/login', authController.loginUser)

router.post ('/logout',authController.logout)

module.exports = router;