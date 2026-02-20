type Comparator<T>=(a:T,b:T)=>number;

const numberCmp:Comparator<number>=(a,b)=>a-b;