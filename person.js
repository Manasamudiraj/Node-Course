// anything is wrapped isnide module wrapper function
// (function (exports, require, module, __filename, __dirname){

// })


console.log(__dirname);
console.log(__filename);

class Person{
    constructor(name,age){
        this.name=name;
        this.age= age;
    }

    greetings(){
        console.log(`hey im from class component. This is ${this.name}, ${this.age} years old`)
    }
}

module.exports = Person;