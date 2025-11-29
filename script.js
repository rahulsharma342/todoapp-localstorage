let arr = JSON.parse(localStorage.getItem("arr")) || [];
let input=document.querySelector("input");
let btn1=document.querySelector(".btn1");
let contains=document.querySelector(".contains");
arr.forEach(element => {
    createui(element);
});

function createui(element){
    let div=document.createElement("div");
    let h1=document.createElement("h1");
    let btn2=document.createElement("button");
    div.appendChild(h1);
    div.appendChild(btn2);
    h1.innerHTML=element;
    btn2.innerHTML="Remove"
    contains.appendChild(div);
    btn2.addEventListener("click",(el)=>{
        contains.removeChild(div);
        console.log(arr.length);
        arr = arr.filter((t) =>{
            if(h1.innerHTML!==t){
                return t;
            }
        });
       localStorage.setItem("arr", JSON.stringify(arr));

    })
}
btn1.addEventListener("click",()=>{
    if(input.value!==""){
        arr.push(input.value);
        createui(input.value);
        localStorage.setItem("arr", JSON.stringify(arr));
    }
    input.value=""
})