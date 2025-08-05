let email = document.querySelector("#email");
let password = document.querySelector("#password");
let emailError = document.querySelector("#emailError");
let passwordError = document.querySelector("#passwordError");
let bottomErrorMessage = document.querySelector("#bottomErrorMessage");
let form = document.querySelector("form");
form.addEventListener("submit", function(dets){
    dets.preventDefault();

    emailError.textContent = "";
    passwordError.textContent = "";
    let isvalid = true;

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[\W_]).{8,}$/;

    let emailans = emailRegex.test(email.value);
    let passwordans = passwordRegex.test(password.value);

    if(!emailans){
        emailError.textContent = "Email is Incorrect";
        emailError.style.display = "initial";
        isvalid = false;
    }
    if(!passwordans){
        passwordError.textContent = "Password is incorrect";
        passwordError.style.display = "initial";
        isvalid = false;
    }
    if(isvalid){
        bottomErrorMessage.textContent = "Everything is correct";
        bottomErrorMessage.style.color = "green";
    }
    else {
        bottomErrorMessage.textContent = "Invalid details";
        bottomErrorMessage.style.color = "red";
    }






})