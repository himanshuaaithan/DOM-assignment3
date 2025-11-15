let btn = document.querySelector("button");
let main = document.querySelector("main");
let h1 = document.querySelector("h1");


btn.addEventListener("click",function(){
    let c1 = Math.floor(Math.random()*256)
    let c2 = Math.floor(Math.random()*256)
    let c3 = Math.floor(Math.random()*256)
    main.style.backgroundColor= `rgb(${c1},${c2},${c3})`
    h1.innerHTML= `rgb (${c1},${c2},${c3})`
})