// External module
const express = require('express');
const path = require('path')

//Local module
const homeRouter = require('./routes/homeRouter')
const contactRouter = require('./routes/contact')
const contact2Router= require('./routes/contact2')

const rootDir = require('./utils/pathutil')

const app = express();


// app.use ((req,res,next)=>{
//     console.log("Third middleware")
//     res.send("<h1>Mai Keha Laadle Meowwwww</h1>")
// });
app.use(homeRouter);
app.use(contactRouter);
app.use(contact2Router);
app.use((req,res)=>{
    console.log("404 is running")
res.status(404).sendFile(path.join(rootDir,'views','404.html'))
})
const Port = 3000
app.listen(Port,() => {
console.log(`https://localhost:${Port}`)})
