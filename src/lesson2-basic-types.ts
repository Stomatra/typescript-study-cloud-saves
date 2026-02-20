//1)原始类型
let a:number=1;
let b:string="hi";
let c:boolean=true;

//2)数组
let nums:number[]=[1,2,3];
let names:Array<string>=["a","b"];

//3)any(能不用就不用)
let something:any =123;
something="now string";
something.toFixed();//不会报错，但可能运行时炸

//4)unknown(更安全的“我还不知道是什么类型”)
let input:unknown=Math.random()>0.5?"ok":123;
//input.toUpperCase(); //×不能直接用
if (typeof input==="string"){
    console.log(input.toUpperCase());//经过缩小类型后可用
}

//5)void(通常用于函数无返回值)
function logMessage(msg:String):void{
    console.log(msg);
}

//6)null/undefined(strict下要更谨慎)
let maybe:string|undefined=undefined;
maybe="done";