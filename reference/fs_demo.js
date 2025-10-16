const fs = require('fs');
const path = require('path');

//Creating a folder
fs.mkdir(path.join(__dirname,'/test'),{},(err)=>{
    if(err) throw err;
    console.log("Folder Created")
})


//Create, write and append in a file
fs.writeFile(path.join(__dirname,'/test','hello.txt'), 'Hello world!', err=>{
    if(err) throw err;
    console.log("File created and written")
    fs.appendFile(path.join(__dirname,'/test','hello.txt'), 'I love node js', err =>{
        if(err) throw err;
        console.log("Appended in file")
    })
})

//Read a file
fs.readFile(path.join(__dirname,'/test','hello.txt'), 'utf8', (err,data)=>{
    if(err) throw err;
    console.log("Read file", data)
})


//Rename a file
fs.rename(path.join(__dirname,'/test','hello.txt'), path.join(__dirname,'/test','helloworld.txt'), (err)=>{
    if(err) throw err;
    console.log("Renamed the file")
})