// create an object with name, age and isEnrolled
let info = {
    name : "Ayesha",
    age : 24,
    isEnrolled : true,
}



// can an object key be a number or boolean?
let obj = {
    true : "yes",
    34 : "answer",
}

// Access the first name from the given object
let obj1 = {
    "first-name" : "Kaneez",
    "last-name" : "Ayesha",

}
let out = obj1["first-name"]; // here dot operator is not allowed bcz space is located in key
console.log(out);


// Given, a dynamic key as key = "age", how will you access user[key]
let key = "age";
let user = {
    age : 34,
}
let result = user[key]; // OR user.age
console.log(result);


// print the latitude from the given object
const data = {
    city : "Faisalabad",
    coordinates : {
        lat : 23.5,
        lng : 77.4,
    },
}
let output = data.coordinates.lat;
console.log(output);



// destructure the key "first-name"
let obj2 = {
    "first-name" : "Kaneez",
    "last-name" : "Ayesha",

}
let {"first-name" : firstName} = obj2; // first write the key as it is and then write the desired variable name 
console.log(firstName);



// use for-in loop to print all keys in the given object
let course = {
    title : "javascript",
    duration : "4 weeks",
}
for(let key in course){
    console.log(key);
    
}



// use object.entries() to print all key-value pairs as 
// title : javascript 
// duration : 4 weeks
let resultout = Object.entries(course);
console.log(resultout); // This will give array of arrays


Object.entries(course).forEach(function(val){
    console.log(val[0] + " : " + val[1]);   // This will print all keys and values
    
}); 



// deep clone the following object
const obj3 = {
    info : {
        score : 80
    },
};
let newobj = JSON.parse(JSON.stringify(obj3)) ;
newobj.info.score = 100;
console.log(newobj);


// use a variable to dynamically assign a property
const dynamic_key = "Role";
let object = {
    name : "Ayesha",
    [dynamic_key] : "Admin",
}
console.log(object);

 









