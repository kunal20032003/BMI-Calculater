let h = document.querySelector("#itxt1");
let w = document.querySelector("#itxt2");
let result = document.querySelector("#itxt3");
let btn = document.querySelector("#btn");
let statem = document.querySelector("#ans");
let ans = 0;


btn.addEventListener("click", () =>{
    let height = Number(h.value);
    let weight = Number(w.value);
    ans = (weight/(height*height)*10000);
    result.value = ans;
    if(ans<18.5){
        statem.innerText = "Undeweight";
    }
    else if(ans>=18.5 && ans<24.9){
        statem.innerText = "Normal Weight";
    }
    else if(ans>=25 && ans<29.9){
        statem.innerText = "Overweight";
    }
    else{
        statem.innerText = "Obesity";
    }
})

let resetbtn = document.querySelector("#reset");

resetbtn.addEventListener("click", () =>{
    h.value = "";
    w.value = "";
    result.value = "";
    statem.innerText = "";
})