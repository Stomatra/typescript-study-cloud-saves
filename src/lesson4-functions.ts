function add(a:number,b:number):number{
    return a+b;
}

const mul=(a:number,b:number):number=>a*b;

function greet(name:string,title?:string):string{
    if(title) return `${title},${name}`;
    return name;
}

function greet2(name:string,title="Mr./Ms."):string{
    return `${title},${name}`;
}

function sumAll(...nums:number[]):number{
    return nums.reduce((acc,n)=>acc+n,0);
}