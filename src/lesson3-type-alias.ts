type userID=string|number;

type User={
    id:userID;
    name:string;
    isAdmin?:boolean;//可选属性
}

function formatUser(u:User):string{
    return `${u.id}:${u.name}`;
}