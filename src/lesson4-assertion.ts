const e1=document.querySelector("#app") as HTMLDivElement;

const e12=document.querySelector("app");
if(e12 instanceof HTMLDivElement){
    console.log(e12.innerHTML);
}