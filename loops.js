// // // Print numbers from 1 to 10 using for loop
//     for(let i=1; i<=10;i++){
//     console.log(i);
    
// }

// // // print numbers from 10 to 1 using while loop
// let j = 10;
// while(j>=1){
//     console.log(j);
//     j--;
    
// }
// // // print table of 5
// for(let i = 1; i <= 10; i++){
//     console.log(`5 * ${i} = ${5*i}`);
    
// }

// // // print sum of numbers from 1 to 100
// sum = 0;
// for(let i = 1; i <= 100; i++){
//     sum = sum + i;
//     console.log(sum);
// }

// // print all numbers from 1 to 3 that are divisible by 3
// for(let i = 1; i<=50; i++){
//     if(i%3 === 0){
//         console.log(i);
        
//     }
// }

// Take a number from user and print whether each number from 1 to that number is even or odd
// let number = prompt("Enter a number");
// for(let i = 1; i<=number; i++){
//     if(i % 2 === 0){
//         console.log(`${i} is even`);
        
//     } 
//     else{
//         console.log(`${i} is odd`);
        
//     }
// }


// print the numbers from 1 to 100 that are divisible by both 3 and 5
for(let i=1; i<=100; i++){
    if(i % 3 === 0 && i % 5 === 0){
        console.log(i);
        
    }
}


// ptint each number from 1 to 100 and stops completely where it finds the first number that is totally divisible by 7

for(let i=1; i<=100; i++){
    console.log(i);
    if(i%7 === 0){
        break;
    }
    
    
}

// print numbers from 1 to 20 and skip all numbers between them that are divisible by 3

for(let i=1; i<=20; i++){
    if(i%3 === 0){
        continue;
    }
    console.log(i);
    
}
 

// print first five odd numbers from 1 to 100 
console.log("first five odd numbers");
let count = 0;
for(let i=1; i<=100; i++){
    if(i%2 === 1){
        console.log(i);
        count++;
        
    }
    if(count === 5){
        break;
    }
}



