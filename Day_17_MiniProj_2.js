let container = document.getElementById("output-area");

const menuItems = ["Home", "About", "Services", "Contact"];
const navList = document.createElement("ul");

menuItems.forEach(item =>{
    const list = document.createElement("li");
    list.textContent = item;
    navList.appendChild(list)
});

container.appendChild(navList);