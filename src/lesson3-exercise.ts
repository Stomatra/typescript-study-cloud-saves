type Role="admin"|"user"|"guest";

type User={
    id:string;
    name:string;
    role:Role;
}

function canDeletePost(role:Role):boolean{
    if(role==="admin"){
        return true;
    }
    else{
        return false;
    }
}

function getDisplayName(input:string|{name:string}):string{
    if(typeof input==="string"){
        return input;
    }
    else{
        return input.name;
    }
}