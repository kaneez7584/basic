let nam = document.querySelector("#name");
let form = document.querySelector("form");
let hide = document.querySelector("#hide");
// form.addEventListener("submit", function(details){
//     details.preventDefault();

//     if(nam.value.length <= 2){
//         hide.style.display = "initial";

//     }
//     else {
//         hide.style.display = "none";
//     }
// })


// inline validation is also used. In this, tag k ander required pass kia jata ha or minlength and maxlength bhi asy hi dy skty hn


// regex is the most common way for form validation. Is ko chatgpt sy lety hn, yaad ni krty

form.addEventListener("submit", function(details){
    details.preventDefault();
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    let ans = regex.test("ayesha@gmail.com");
    console.log(ans);
    



})
