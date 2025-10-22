//what is an object in javascript
//object is a collection of key value pairs
// how to create an object in javascript
//1. using object literal syntax
let person = {  
    name: "Abdalsalam",
    age: 28,
    city: "Zalingie"
};
console.log(person);

//2. using object constructor syntax
let car = new Object();
car.make = "Toyota";
car.model = "Camry";
car.year = 2020;
console.log(car);

// properties of an object
let student = {
    name: "Ali",
    age: 22,    
    country: "Sudan"
};
console.log(student);

//how to access object properties
//1. using dot notation
console.log(student.name);
console.log(student.age);

//2. using bracket notation
console.log(student["country"]);
console.log(student["age"]);

//how to change or update object property value?
let person2 = {     
    name: "Sara",
    age: 25
};
person2.age = 26; //updating age property
console.log(person2.age);

//how to add new property to an object
let car2 = {
    make: "Honda",
    model: "Civic"
};
car2.year = 2019; //adding new property year
console.log(car2);

//how to delete a property from an object
let person3 = {
    name1 :"Abdalla",
    age1 : 20,
    city : "Alfashir"
}
delete person3.city;
console.log(person3);

//what is a method in javascript object
//method is a function that is a property of an object
let dog = {
    name: "Buddy",
    breed: "Golden Retriever",
    bark: function() {
        console.log("Woof! Woof!");
    }
};
dog.bark(); //calling the method

//how to use this inside an object method   
let cat = { 
    name: "Whiskers",
    meow: function() {
        console.log("Meow! My name is " + this.name);
    }
};  
cat.meow(); //calling the method

//how to loop thrugh all properties of an object
let user = {
    username: "john_doe",
    lastName: "simon"
};
for (let key in user) {
    console.log(key + ": " + user[key]);
}   

//how to check if a property exists in an object
let car3 = {
    make: "Ford",
    model: "Mustang"
};
console.log("make" in car3); //true
console.log("year" in car3); //false

//how can you get all keys and values of an object
let user2 = {
    username: "alice",
    email: "alice@gmail.com"
};
console.log(Object.keys(user2));
console.log(Object.values(user2));

//how to get both keys and values together from an object
let user4 = {
    username: "bob",
    email: "bob@gmail.com"
};
for (let [key, value] of Object.entries(user4)) {
    console.log(key + ": " + value);
}   

//how to copy anobject without changing the original object
let original = {
    name: "Original",
    value: 100      
};
let copy = Object.assign({}, original);
copy.value = 200;   
console.log(original.value); //100
let copy2 = {...original};
copy2.value = 300;
console.log(original.value); //100  

//how to merge two or more objects
let obj1 = {
    a: 1,
    b: 2
};
let obj2 = {
    b: 3,
    c: 4
};  
let merged = {...obj1, ...obj2};
console.log(merged); //{a: 1, b: 3, c: 4}

//how to freeze an object to prevent modification
let frozenObj = {
    prop1: "value1",
    prop2: "value2"
};
Object.freeze(frozenObj);
frozenObj.prop1 = "newValue"; //this will not change prop1
console.log(frozenObj.prop1); //value1

//how to seal an object to prevent adding or deleting properties
let car5 = { brand: "Toyota", year: 2020 };
Object.seal(car5);

car5.year = 2022;    // ✅ allowed (can modify)
car5.color = "Red";  // ❌ not allowed (can't add)
delete car5.brand;   // ❌ not allowed

console.log(car5); // { brand: 'Toyota', year: 2022 }

//how to get the number of properties in an object
let objCount = {
    propA: 10,  
    propB: 20,
    propC: 30
};
console.log(Object.keys(objCount).length); //3

//how to convert an object to a JSON string
let user5 = { name: "Ali", age: 25 };
let entries = Object.entries(user5);
console.log(entries); // [["name","Ali"], ["age",25]]

//how to convert an array of pairs back into an object?
let pairs = [["name", "Sara"], ["age", 28]];
let objFromPairs = Object.fromEntries(pairs);
console.log(objFromPairs); // { name: 'Sara', age: 28 }




