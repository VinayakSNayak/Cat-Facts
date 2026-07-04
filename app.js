const URL="https://catfact.ninja/fact";
let catFact=document.getElementById("fact");
let btn=document.getElementById("btn");
btn.addEventListener("click",getFacts);

async function getFacts(){
    let response=await fetch(URL);
    console.log(response);
    let data=await response.json();
    console.log(data);
    catFact.innerText=data.fact;
}