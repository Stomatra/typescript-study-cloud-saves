type User = { 
    id: string;
    name: string; 
    age: number; 
    role: "admin" | "user" | "guest"; 
};

type UserCreateDto=Omit<User,"id">;

type UserUpdateDto=Partial<Pick<User,"name"|"age">>;

type UserMap=Record<User["id"],User>;
function toUserMap(users:User[]):UserMap{
    const userMap: UserMap = {} as UserMap;
    for (const user of users) {
        userMap[user.id] = user;
    }
    return userMap;
}

const users: User[] = [
  { id: "1", name: "Tom", age: 18, role: "user" },
  { id: "2", name: "Amy", age: 20, role: "admin" }
];
const userMap = toUserMap(users);
console.log(userMap["1"]);