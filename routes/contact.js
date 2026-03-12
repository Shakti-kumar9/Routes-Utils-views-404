const path = require('path')
const express = require('express');
const contactRouter = express.Router();
const rootDir = require('../utils/pathutil')

contactRouter.get('/contact',(req,res,next)=>{
        res.sendFile(path.join(rootDir,'views','contact.html'))
});


module.exports = contactRouter;