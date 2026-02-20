function safeGetName(name?:string):string{
    if(name){
        return name;
    }
    else{
        return "Anonymous";
    }
}