const http = require('http');

const server = http.createServer((req,res)=>{
    console.log(req.url);
    res.setHeader('Content-Type','text/html');
    if(req.url.toLocaleLowerCase() === '/'){
        res.write('<h1>Home Page</h1>');
        res.write('<nav><ul><li><a href="/">Home</a></li><li><a href="/about">About</a></li><li><a href="/contact">Contact</a></li><li><a href="/other">Other</a></li></ul></nav>');
        return res.end();
    }
    else if(req.url.toLocaleLowerCase() === '/about'){
        res.write('<h1>About Page</h1>');
        return res.end();
    }
    else if(req.url.toLocaleLowerCase() === '/contact'){
        res.write('<h1>Contact Page</h1>');
        return res.end();
    }
    else if(req.url.toLocaleLowerCase() === '/other'){
        res.write('<h1>Padh Le</h1>');
        return res.end();
    }
});
const PORT = 3000;
server.listen(PORT,()=>{
    console.log(`https://localhost:${PORT}`);
})