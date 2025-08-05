let inputText = document.querySelector(".search");
let panels = document.querySelectorAll(".panel");
inputText.addEventListener("input", function(){
    let userInput = inputText.value.toLowerCase();
    panels.forEach(panel => {
        let heading = panel.querySelector("h2").innerText.toLowerCase();
        if(heading.includes(userInput)){
            panel.style.display = "block";
        }
        else {
            panel.style.display = "none";
        }
        
    });
});









