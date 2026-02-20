type UserLite={name:string};

function printUser(u:UserLite){
    console.log(u.name);
}

const full={name:"Tom",age:"18"}

printUser(full);