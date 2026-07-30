let url = "https://dummyjson.com/quotes/random";
let btn = document.querySelector("button");
let para = document.querySelector("p");
btn.addEventListener("click",async()=>{
    try{
        let res = await fetch(url);
        let jsonData = await res.json();
        para.innerText = jsonData.quote;
        para.style.backgroundColor="rgb(89, 89, 244)";
        para.style.color="white";
    }catch(err){
        console.log(err);
    }
});

// async function getQuotes(){
//     try{
//         let res = await fetch(url);
//         let jsonData = await res.json();
//         return jsonData;
//     }catch(err){
//         console.log(err);
//     }
// }