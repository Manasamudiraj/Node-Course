const url = require('url');
const myUrl= new URL("https://www.mywebsite.com:8000/hello.html?id=100&status=active")

//Serailazed URL
console.log(myUrl.href);
console.log(myUrl.toString());

//Host (root domain)
console.log(myUrl.host);

//Host (doesnt include port)
console.log(myUrl.hostname);

//pathname
console.log(myUrl.pathname);

//Serialized query
console.log(myUrl.search);

//Params Object
console.log(myUrl.searchParams);

//Add param
myUrl.searchParams.append("abc",2)
console.log(myUrl.searchParams)

//loop through params
myUrl.searchParams.forEach((value, name)=> {console.log(`${name}:${value}`)})
