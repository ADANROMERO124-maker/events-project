let aquaColor = document.getElementById("aqua");

let tealColor = document.getElementById("teal");

let pinkColor = document.getElementById("pink");

let purpleColor = document.getElementById("purple");

let colorlessColor = document.getElementById("colorless");

let boxColor = document.getElementById("color-display");

 

aquaColor.onclick = function () {

    boxColor.style.backgroundColor = "aqua";  

    boxColor.innerHTML = "aqua"   

}

tealColor.onclick = function () {

    boxColor.style.backgroundColor = "teal";    

    boxColor.innerHTML = "teal" 

}

pinkColor.onclick = function () {

    boxColor.style.backgroundColor = "pink";  

    boxColor.innerHTML = "pink"   

}

purpleColor.onclick = function () {

    boxColor.style.backgroundColor = "purple";     

    boxColor.innerHTML = "purple"

}

colorlessColor.onclick = function () {

    boxColor.style.backgroundColor = "white";     

    boxColor.innerHTML = "colorless"

}