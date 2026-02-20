function double(x:string):string;
function double(x:number):number;
function double(x:string|number){
    if(typeof x==="string") return x+x;
    return x*2;
}

const a=double("ab");
const b=double(21);