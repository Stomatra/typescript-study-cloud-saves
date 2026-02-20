type ApiResponse<T> = {
    data:T;
    error?:string;
};

type User={id:string;name:string};

const r1:ApiResponse<User>={data:{id:"1",name:"Tom"}};
const r2:ApiResponse<User[]>={data:[{id:"1",name:"Tom"}]};