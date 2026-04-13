// btn.onclick=()=>{
//     console.log("you clicked button ");
// }

// box.onmouseover=()=>{
//     console.log("you are inside the div")
// }

// box.onmouseover=(e)=>{
//     console.log(e);
//     console.log(e.type);
    
// }

// let btn1=document.querySelector("#btn")
// btn1.addEventListener("click",()=>{
//     console.log("buuton was cliked")
// });



let btn=document.querySelector("#btn");
let currMode="light";
console.log(btn);
btn.addEventListener("click",()=>{
    //console.log("you are trying to change mode!");
    if(currMode==="light"){
        currMode="dark";
        document.querySelector("body").style.backgroundColor="black";
    }else{
        currMode="light";
        document.querySelector("body").style.backgroundColor="white";
    }
    console.log(currMode);
    

})
