let count=0;

function addToCart(){
count++;
document.getElementById("count").innerText=count;
alert("Item Added to Cart ✅");
}

window.addEventListener("scroll",()=>{
let nav=document.getElementById("navbar");

if(window.scrollY>50){
nav.classList.add("nav-scroll");
}else{
nav.classList.remove("nav-scroll");
}
});