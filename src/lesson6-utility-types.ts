type User={
    id:string;
    name:string;
    age:number;
};

type UserPatch=Partial<User>;

type UserPreview=Pick<User,"id"|"name">

type UserWithoutAge=Omit<User,"age">;

type Role="admin"|"user"|"guest";
type RoleDesc=Record<Role,string>;
const desc:RoleDesc={
    admin:"admin",
    user:"user",
    guest:"guest",
};

type ReadonlyUser = Readonly<User>;
const u: ReadonlyUser = { id: "1", name: "Tom", age: 18 };

type UpdateUserDto=Partial<Pick<User,"name"|"age">>;