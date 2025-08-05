
let feedback = document.querySelector("#feedback");
let charcount = document.querySelector("#charCount");
let maxLength = 150;
feedback.addEventListener("keyup" , function(){
  let currentLength = feedback.value.length;
  charcount.textContent = `${currentLength} / ${maxLength} Characters`;
  if(currentLength > maxLength){
    charcount.classList.add("warning");
  }
  else {
    charcount.classList.remove("warning");
  }

})


 