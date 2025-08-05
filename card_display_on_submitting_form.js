let main = document.querySelector("#main");
let form = document.querySelector("#main form");
let inputs = document.querySelectorAll("input");

form.addEventListener("submit", function(details){
    details.preventDefault(); // ye is liy use hota ha k agr hm fields ko fill kr k submit py click kren to hmara page reload naa ho

    let card = document.createElement("div");
    card.classList.add("profile-card");

    let img = document.createElement("img");
    img.setAttribute("src", inputs[0].value);

    let h2 = document.createElement("h2");
    h2.textContent = inputs[1].value;
    let h4 = document.createElement("h4");
    h4.textContent = inputs[2].value;
    let p = document.createElement("p");
    p.textContent = inputs[3].value;



    card.appendChild(img);
    card.appendChild(h2);
    card.appendChild(h4);
    card.appendChild(p);


// finally image show krany k liy
    main.appendChild(card);

    // submit krny k bad fields empty ho jyn or submit wesy ka wesy hi likha rhy to is k liy
    inputs.forEach(function(inp){
        if(inp.type !== "submit"){
            inp.value = "";
        }
    })

})