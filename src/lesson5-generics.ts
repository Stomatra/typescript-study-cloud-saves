function first<T>(arr:T[]):T|undefined{
    return arr[0];
}

const a=first([1,2,3]);
const b=first(["x","y","z"])
console.log(a);
console.log(b);

function pair<T,U>(a:T,b:U):[T,U]{
    return [a,b];
}

const p=pair("id",123);
console.log(p);

function lengthOf<T extends {length:number}>(x:T):number{
    return x.length;
}

console.log(lengthOf("hello"));
console.log(lengthOf([1,2,3]));

function mapArray<T,R>(arr:T[],mapper:(x:T)=>R):R[]{
    return arr.map(mapper);
}

const r1=mapArray([1,2,3],x=>x*2);
const r2=mapArray(["a","bb"],s=>s.length);
console.log(r1);
console.log(r2);