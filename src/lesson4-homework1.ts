type Mapper=(x:number)=>number;
function mapNumbers(arr:number[],mapper:Mapper):number[]{
    const result:number[]=[];
    for(const num of arr){
        const transformedNum=mapper(num);
        result.push(transformedNum);
    }
    return result;
}

console.log(mapNumbers([1,2,3],(x)=>x*2));