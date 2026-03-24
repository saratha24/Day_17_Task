const images = document.querySelectorAll(".gallery-item");

images.forEach((img, index) =>{
    if(index === 0){
        img.classList.add("border-highlight");
    }
    if(index === 1){
        img.setAttribute("alt","This is second Image");
    }
})
