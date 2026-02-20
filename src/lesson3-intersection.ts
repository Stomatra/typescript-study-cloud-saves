type HasId={id:string};
type HasName={name:String};

type User=HasId&HasName;

const u:User ={id:"1",name:"Tom"};