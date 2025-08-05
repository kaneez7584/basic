// // SetTimeOut
// setTimeout(function(){
//     console.log("hello");


// }, 5000) // ktime ki value miliseconds me leta ha. 5000 ka mtlb 5 seconds

// // SetTimeInterval
// setInterval(function(){
//     console.log("Kaneez Ayesha");


// }, 3000) 

// // ClearTimeOut
// // is k liy hmy setTimeOut waly function ko variable me store krna pary ga 
// let st = setTimeout(function(){
//     console.log("Ali Hasnain");


// }, 5000)
// console.log(st);
// clearTimeout(st);

// ClearTimeInterval
// same as clearTimeOut

// Activity, that prints values from 10 to 0
let counter = 10;
setInterval(function () {

    if (counter >= 0) {
        console.log(counter);
        counter--;
    }
    else {
        clearInterval();
    }

}, 3000)



// Downloading Simulation
let count = 0;
let progress = document.querySelector(".progress-fill");
let coment = document.querySelector("#statusText");
let button = document.querySelector("#downloadBtn");
button.addEventListener("click", function () {
    let intv = setInterval(() => {
        if (count <= 100) {
            count++;
            progress.style.width = `${count}%`;
            coment.textContent = "Downloading is proceeding";
        }
        else {
            coment.textContent = "Downloaded";
            clearInterval(intv);

        }


    }, 5000 / 100); // mtlb 5 seconds me 100 prcnt ho jy ga



});
