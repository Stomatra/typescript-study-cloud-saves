function normalize(x:string|number){
    if(typeof x==="string"){
        return x.trim();
    }
    return x.toFixed(2);
}

type Cat={meow:()=>void};
type Dog={bark:()=>void};

function talk(pet:Cat|Dog){
    if ("meow" in pet){
        pet.meow();
    }else{
        pet.bark();
    }
}

class ApiError extends Error{
    code:number;
    constructor(code:number,message:string){
        super(message);
        this.code=code;
    }
}

function handle(err:unknown){
    if(err instanceof ApiError){
        console.log(err.code,err.message);
    }
}