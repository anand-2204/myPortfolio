
//side navigation js code
let menuBtn = document.querySelector(".menu-btn");
let cancleBtn = document.querySelector(".cancle-btn");
let navBar = document.querySelector(".navbar");
let body = document.querySelector("body");

menuBtn.onclick = function(){
    menuBtn.style.opacity="0";
    menuBtn.style.pointerEvents = "none";
    navBar.classList.add("active");
    body.style.overflow = "hidden";
}
cancleBtn.onclick = function(){
    menuBtn.style.opacity="1";
    menuBtn.style.pointerEvents = "auto";
    navBar.classList.remove("active");
    body.style.overflow = "auto";

}

//sticky navigation menu js code
let nav = document.querySelector("nav");
let val;
window.onscroll = function(){
    if(document.documentElement.scrollTop > 20){
      nav.classList.add("sticky");
    }else{
         navBar.classList.remove("sticky");
    }
}

//side navigation menu closed when navigation links clicks
let navLinks = document.querySelectorAll(".menu li a");
   for(var i=0; i<navLinks.length; i++){
        navLinks[i].addEventListener("click", ()=>{
        menuBtn.style.opacity="1";
        menuBtn.style.pointerEvents = "auto";
        navBar.classList.remove("active");
        body.style.overflow = "auto";
            });
   }