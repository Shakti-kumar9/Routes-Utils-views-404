const path = require('path')
const express = require('express')
const contact2Router = express.Router()
const rootDir = require('../utils/pathutil')

contact2Router.post('/contact',(req,res,next)=>{
    res.sendFile(path.join(rootDir,'views','contact2.html'));
    
});

module.exports = contact2Router;