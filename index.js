import http from 'http';
import fs from 'fs';
 const myServer = http.createServer((req, res)=>{

    const log= `${Date.now()} ${req.url}: New Request Received\n`;  
    fs.appendFile('log.txt', log, (err, data)=>{
        switch(req.url){
            case '/': res.end('Hello I am Home page');
            break;
            case '/about': res.end('I am about page');
            break;
            default:
                res.end('404 not found');
        }


    })
    // console.log(req);
    // res.end('Hello from Server Again');


 });

 myServer.listen(8000, ()=>{
    console.log("Server Started");
    
 })