interface IUser{
    id:string;
    name:string;
    isAdmin?:boolean;
}

function greetUser(u:IUser){
    console.log("hi",u.name);
}