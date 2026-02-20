function parseInput(x:string):{kind:"string";value:string};
function parseInput(x:number):{kind:"number";value:number};
function parseInput(x:string|number): { kind: "string" | "number"; value: string | number }{
    if(typeof x === "string"){
        return {kind:"string",value:x};
    }
    else{
        return {kind:"number",value:x};
    }
}