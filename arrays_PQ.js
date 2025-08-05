// create an array of 5 fruits and print 3rd one
let fruits = ["Peach", "Banana", "Mango", "orange", "Grapes"];
console.log( fruits[2]);
// alternative way
 let [a,b,c,d,e] = fruits;
 console.log(c);



 // add apple at the start and guava at the end
 fruits.unshift("apple");
 fruits.push("Guava");
 console.log(fruits);


let colors = ["Read", "green", "pink"];
 // insert yellow and blue at index 1
colors.splice(1,0,"yellow","blue");
console.log(colors);


let items = [1,2,3,4,5,6,7,8];
// extract middle two elements from this array
let newitems = items.slice(3,5);
console.log(newitems);



let names = ["fatima", "samina", "Ayesha", "Afrisham", "hina"];
// sort it alphabatically and then reverse it
names.sort();
console.log(names);
names.reverse();
console.log(names);


let arr = [6,4,7,3,7];
// use .map() to square each number
let newarr = arr.map(function(val){
    return val * val;
});
console.log(newarr);

let inputarr = [23,43,2,64,7,9,45];
// use .filter() to keep numbers greater than 10
let resultarr = inputarr.filter((val)=>{ // fat arrow function 
    if(val > 10) return val;
});
console.log(resultarr); 



// use .reduce() to find the sum of array above
let sumarray = inputarr.reduce((accumulator, val)=>{
    return accumulator + val;
},0);
console.log(sumarray);



// use .find() to get the first value greater than 40
let resultnumber = inputarr.find(function(val){
    return val > 40;
})
console.log(resultnumber);



// use .some() to check if any student has scored below 35
let resultstudent = inputarr.some(function(val){
    return val < 35;
})
console.log(resultstudent);



// use .every() to check if all numbers are even
let evenresult = inputarr.every(function(val){
    return val % 3 === 0;
})
console.log(evenresult);



let arr1 = [2,5,7];
let arr2 = [5,3,67];
// merge two arrays using spread operator;
let newarray = [...arr1, ...arr2] ;
console.log(newarray);


let countries = ["Rusia", "China", "India"];
// add Pakistan at the start using spread operator
countries = ["Pakistan", ...countries];
console.log(countries);



let array1 = [3,5,3,"hello", 43,"World"];
// clone this array properly without reference
let array2 = [...array1];
console.log(array2);











 

