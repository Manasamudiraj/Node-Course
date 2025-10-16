const path = require('path')
const fs=require('fs');
const http = require('http');

const server = http.createServer((req,res) => {
    // if(req.url === '/'){
    //     fs.readFile(path.join(__dirname,'public','homepage.html'),(err,data)=>{
    //      if(err) throw err;
    //      res.writeHead(200, { "content-type": "text/html"})
    //      res.end(data)
    //     })
    //     }
    //     if(req.url === '/api/users'){
    //      const users=[{name: 'Manasa Ponaganti', age: 25}]
    //      res.writeHead(200, { "Content-type": "application/json"})
    //      res.end(JSON.stringify(users))

    //     }

    //build file path
    let filePath = path.join(__dirname, 'public', req.url === '/' ? "homepage.html": req.url );
    //extension of filename
    let extname= path.extname(filePath);
    //initial content type
    let contentType = "text/html";
    switch(extname){
       case ".js":
        contentType = "text/javascript";
        break;
       case ".html":
        contentType = "text/html";
        break;
       case ".css":
        contentType = "text/css";
        break;
       case ".json":
        contentType = "application/json";
        break;
       case ".jpg":
        contentType = "image/jpg";
        break;
       case ".png":
        contentType = "image/png";
        break;
    }
    //readFile
    fs.readFile(filePath,(err,content)=>{
        if(err){
        if(err.code=="ENOENT"){
            fs.readFile(path.join(__dirname,'public','404.html'),(err, content)=>{
                if(err) throw err;
                res.writeHead(404, {"Content-Type" : contentType})
                res.end(content, 'utf8')
            })
        } else {
            //some error
            res.writeHead(500);
           res.end(`Server Error: ${err.code}`);
        }
    }
    else{
       // Success
      res.writeHead(200, { "Content-Type": contentType });
      res.end(content, "utf8"); 
    }
    })
});


const PORT= process.env.PORT || 5000
server.listen(PORT, ()=>{ console.log("Server running.....")})