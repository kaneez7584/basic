let box = document.querySelector(".box");
window.addEventListener("mousemove", function(details){
    // console.log(details.clientX, details.clientY);
    box.style.top = details.clientY + "px";
    box.style.left = details.clientX + "px";
    
})