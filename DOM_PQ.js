// select the heading of a page by ID and change its text to "Welcome to Sheriyans"

let heading = document.querySelector("#heading");
heading.textContent = "Welcome to Sheriyans";
console.log(heading);
// OR
let h1 = document.getElementById("heading");



// select all li elements and print their text using a loop
let elements = document.querySelectorAll("li");
elements.forEach(function(val){
    console.log(val.textContent);
    
})
// OR
for(let i=0; i<elements.length; i++){
    console.log(elements[i].textContent);
    
}


// select a paragraph and replace its content with "<b>Updated</b> by javascript"
let p = document.querySelector("p");
p.innerHTML = "<b>Updated</b> by Javascript";



// how do u get the src of an image using Javascript
let img = document.querySelector("img");
console.log(img.getAttribute("src"));


// change the image URL by using setAttribute
img.setAttribute("src", "https://images.unsplash.com/photo-1751378639381-e482ae167e39?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzfHx8ZW58MHx8fHx8");



// add a title attribute to a div dynamically
let div = document.querySelector("div");
div.setAttribute("title", "hello");



// Remove the disabled attribute from a button
let btn = document.querySelector("button");
btn.removeAttribute("disabled");


// create a new list item and add <li> New Task </li> and add it to the end of a <ul>
let ul = document.querySelector("ul");
let li = document.createElement("li");
li.textContent = "New Task";
ul.append(li);



// create a new image element with a placeholder source and add it at the top of a div
let image = document.createElement("img");
image.setAttribute("src", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrPYwxUp3JKC6jOxAZeioI-VF4o_Chj9yF2A&s");

let div2 = document.querySelector("div");
div2.prepend(image);
// in order to set the size of image, we will add a class and apply style
image.style.width = "500px";
// OR 
image.classList.add("setting_image");
// this class will be used in internal css to apply styling



// add a highlight class to every even item in a list
let list = document.querySelectorAll("#list li:nth-child(2n)");
list.forEach(function(element){
    element.classList.add("highlight");
})



// set the font size of all <p> elements to 18px using .style
let paragraph = document.querySelectorAll(".para");
paragraph.forEach(function(elem){
    elem.style.fontSize = "18px";
});


















