type Config = { host: string; port: number; debug?: boolean }

function isConfig(x:unknown):x is Config{
    if(typeof x!=="object"||typeof x===null) return false;
    const obj=x as Record<string,unknown>;
    if(typeof obj.host!=="string") return false;
    if(typeof obj.port!=="number") return false;
    if(obj.debug!==undefined && typeof obj.debug!=="boolean") return false;
    return true;
}

function assertConfig(x:unknown):asserts x is Config{
    if(!isConfig(x)){
        throw new Error("Invaild Config");
    }
}

function loadConfig(x:unknown):Config{
    assertConfig(x);
    return x;
}

const config1:unknown={host:"Laptop",port:25575,debug:true};
const config2:unknown={host:"Laptop2",port:25565,debug:"25565"};

console.log(loadConfig(config1));

try{
    console.log(loadConfig(config2))
}catch(e){
    console.log("error:",e);
}