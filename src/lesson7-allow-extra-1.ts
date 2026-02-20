type UserLite={name:string};
type UserwithExtra=UserLite&{age:number};

const u:UserwithExtra={name:"Tom",age:18};