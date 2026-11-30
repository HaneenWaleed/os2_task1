// start nav bar
let nav = document.querySelector(".nav");
window.addEventListener("scroll" , ()=>{
    if(window.scrollY>=100){
        nav.classList.add("scrollnav");
    }else{
        nav.classList.remove("scrollnav");
    }
});

// nav bar list
let list = document.querySelector("nav .links");
let list_icon = document.querySelector("nav .list");
list_icon.addEventListener("click", () => {
    list.querySelector("ul").classList.toggle("show");
});
// end nav bar