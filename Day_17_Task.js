const containerDiv = document.getElementById("container");
console.log(containerDiv);

const headerH2 = document.querySelector("h2");
console.log(headerH2);

headerH2.textContent = "DOM Practice Header";
headerH2.style.color = "blue";

let newP = document.createElement("p");
newP.textContent = "This is a new paragraph.";
newP.setAttribute("data-status","created");

containerDiv.appendChild(newP);

const allPara = document.querySelectorAll("p");
console.log("Total Para:", allPara.length);

allPara.forEach(p =>{
    p.style.backgroundColor ="lightgray"
});