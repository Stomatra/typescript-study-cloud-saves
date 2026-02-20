type User={id:string,name:string};

function isUser(x:unknown):x is User{
    if(typeof x!=="object"||x===null) return false;

    const obj=x as Record<string,unknown>
    return typeof obj.id==="string"&&typeof obj.name ==="string";
}

function printUser(x:unknown){
    if(isUser(x)){
        console.log(x.id,x.name);
    }
    else{
        console.log("Not a user");
    }
}