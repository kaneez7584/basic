let btn = document.querySelector("button");
let body = document.querySelector("body");
let theme = true;
btn.addEventListener("click", () =>{
if(theme){
    body.style.background = "#222";
    btn.style.background = "#eee";
    btn.style.color = "#333";
    btn.textContent = "Activate Light Theme";
    theme = false;


}
else {
     body.style.background = "#eee";
    btn.style.background = "#222";
    btn.style.color = "#eee";
    btn.textContent = "Activate Dark Theme";
    theme = true;

}

})