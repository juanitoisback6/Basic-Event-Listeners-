const btn= document.getElementById("btn");
const div1= document.getElementById("div1");
const pha = document.getElementById("pha");
const inpu= document.getElementById("inpu");




btn.addEventListener("click", ()=>{

console.log("clicked!");

})


inpu.addEventListener("keyup", ()=>{

pha.textContent= inpu.value;

})

pha.addEventListener("mouseover",()=>{

pha.style.color="green";
})

pha.addEventListener("mouseout",()=>{

          pha.style.color="red";
})


div1.addEventListener("mouseover",()=>{

          pha.style.backgroundColor="yellow";
})


div1.addEventListener("mouseout",()=>{

          pha.style.backgroundColor="grey";
})
