type User={id:string;name:string};
function assertUser(x:unknown):asserts x is User{
    if(typeof x!=="object"||x===null) throw new Error("Not object");
    const obj=x as Record<string,unknown>;
    if(typeof obj.id!=="string"||typeof obj.name!=="string") throw new Error("Not User");
}

function loadAndUse(raw:unknown){
    assertUser(raw);
    console.log(raw.id,raw.name);
}