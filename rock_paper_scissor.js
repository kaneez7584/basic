function rps(user, computer){
    if(user === computer){
        console.log("Draw the Game");
        
    }
    else if(user === "rock" && computer === "scissor"){
        console.log("user Won");
        
    }
    else if(user === "paper" && computer === "rock"){
        console.log("user won");
        
    }
    else if(user === "scissor" && computer === "paoer"){
        console.log("user won");
        
    }
    else{
        console.log("computer won");
        
    }
}
rps("scissor", "rock");