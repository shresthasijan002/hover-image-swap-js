let img = document.querySelector('img');
let h2 = document.querySelector('h2');
let prev_src=img.src;
let prev_text=h2.innerText;

img.addEventListener("mouseover",()=>{
    img.src="https://images.unsplash.com/photo-1759222973482-3c0d90dd8549?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
    h2.innerText="america";
    img.style.border="2px solid red";
    h2.style.backgroundColor="blue";
        h2.style.color="white";
})

img.addEventListener("mouseleave",()=>{
    img.src=prev_src;
    h2.innerText=prev_text;
     img.style.border="2px solid blue";
    h2.style.backgroundColor="yellow";
        h2.style.color="black";
})