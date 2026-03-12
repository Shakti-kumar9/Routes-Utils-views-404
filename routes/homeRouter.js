const path = require('path')
const express = require('express');
const homeRouter = express.Router();
const rootDir = require('../utils/pathutil')

homeRouter.get("/",(req,res,next) =>{
   console.log("handling");
    res.sendFile(path.join(rootDir,'views','home.html'))
    
});

module.exports = homeRouter;