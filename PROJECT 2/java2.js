let v=document.querySelector("button")
let mode="light";
console.log(v);
v.addEventListener("click",()=>{
    if(mode==="light"){
        mode="dark";
        document.querySelector("body").style.backgroundColor="black";
    }
    else{
        mode="light";
        document.querySelector("body").style.backgroundColor="white";
    }
    console.log(mode);})
    


   
