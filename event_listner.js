// browser me page py koi bhi herkat ho to event raise ho jye ga
// kuch screen per ho or apko reaction dena ho to us waqt apko event handle krna ana chahiy
// event mtlb hota ha koi action hua
// event listner ka mtlb ha apne koi action ka reaction dia
// syntax: element_name.addEventListner("event_name" , function(){
//                   code (jo bhi function perform krana ha);
// })
let p = document.querySelector("p");
function click() {
    p.style.color = "red";
}
p.addEventListener("click", click);




let para = document.querySelector("p");
function dblclick() {
    para.style.color = "green";
}
para.addEventListener("dblclick", dblclick);
// for removing event
para.removeEventListener("dblclick", dblclick);

let input = document.querySelector("input");
input.addEventListener("input", function (details) {
    if (details.data !== null) {
        console.log(details.data);
    }

})




// change event use case
let sel = document.querySelector("select");
sel.addEventListener("change", function (details) {
    console.log(details.target.value);

})
// jis device py hm click kry to "device selection area" ki jaga py aa jy "device_selected_name device selected"
let dev = document.querySelector("h2");
let select = document.querySelector("select");
select.addEventListener("change", function (details) {
    dev.textContent = `${details.target.value} device selected`;

})
// h2 ka jo content device select krny py change ho k nazr ay ga us ka 1st letter capitalize krny k liy css me change kr skty hn (text-transform property ka use kr k)



// keydown event use case
let word = document.querySelector("h1");
window.addEventListener("keydown", function (details) {
    console.log(details.key);
    word.textContent = details.key;
    // space click krny py hmari key me koi value ni ati or hm agr chahy k space click krny py window py SPC likha a jy to is k liy:
    if (details.key === " ") {
        word.textContent = "SPC";
    }
    else {
        word.textContent = details.key;
    }

})




// hm ny input file ko hide kr dia ha or sath 1 button hna dia ha. hm chahty hn k jb hmary button py click ho to ye file jesa behave kry to is k liy:
let file = document.querySelector("#file");
let btn = document.querySelector("#btn");
btn.addEventListener("click", function () {
    file.click();
})
file.addEventListener("change", function (details) {
    // console.log(details.target.files[0].name);

    // cancel krny py koi effect naa ho or select krny py file ka name btn k content py show ho jy
    const file_path = details.target.files[0];
    if (file_path) {
        btn.textContent = file_path.name; 
    }
})








// form fill krny k bad jb submit krty hn to page reload ho jata ha or fields khali ho jati han. is cheez ko khatam krny k liy
let form = document.querySelector("form");
form.addEventListener("submit", function(details){
    details.preventDefault();
    let form_details = document.querySelectorAll("form input");
    console.log(
        form_details[0].value,
        form_details[1].value,
        form_details[2].value,
        form_details[3].value

    );

})




// mouseover and mouseout event listners
let box = document.querySelector(".box");
box.addEventListener("mouseover", function(){
    box.style.backgroundColor = "yellow";
})
box.addEventListener("mouseout", function(){
    box.style.backgroundColor = "red";
})




                          // event Bubbling and event capturing

// is ka mtlb ha k event jahan per bhi occur hota ha agr us element k pas listner ni ha to event jump(bubble) kr k parent k pas jata ha, agr us me listner ho to wo chl jata ha. Asy chain chlti ha or at the end html tag k pas chla jata ha


// jb bhi ap click krty hn ya koi bhi event raise krty hn to ap ka event 2 phases me chlta ha
// phase 1 : event top level element sy nichy ki traf ay ga
// phase 2 : event raised element sy parent ki traf jy ga

// 1st phase capturing phase ha or 2nd phase bubbling phase ha
// capturing phase me bahir sy ander ki traf event listner checking hoti ha or bubbling phase me ander sy bahir ki traf hoti ha
// by default 1st phase off hoti ha is liy wo chl ni pati or bubbling phase by default on hoti ha to wo chl jati ha but rule k according phly capturing phase chlti ha.
// capturing phase on krny k liy function k bahir comma lga k true likhty hn

// use case
let a = document.querySelector(".a");
let b = document.querySelector(".b");
let c = document.querySelector(".c");
let bton = document.querySelector("button");
bton.addEventListener("click", function(){
    console.log("button clicked");
    
})
c.addEventListener("click", function(){
    console.log("c clicked");
    
})
b.addEventListener("click", function(){
    console.log("b clicked");
    
}, true) // here capturing phase is set to be ON
a.addEventListener("click", function(){
    console.log("a clicked");
    
})








