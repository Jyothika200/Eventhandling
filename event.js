//create a toggle button that changes a screen to dark-mode when it is clicked & light mode when it clicked again

let modebutton=document.querySelector("#mode");
let body=document.querySelector("body");
let currmode="light";

modebutton.addEventListener("click",()=>{
    if(currmode=="light") {
        currmode="dark";
        body.classList.add("dark");
        body.classList.remove("light");
    } else {
        currmode="light";
        body.classList.add("light");
        body.classList.remove("dark");
    }

    console.log(currmode);
})