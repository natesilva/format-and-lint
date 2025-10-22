// Poorly formatted class examples with OOP anti-patterns

export class DataManager{
private data:any
public status:string="idle"

constructor(initialData:any){this.data=initialData}

// Public method modifying private data directly
getData(){return this.data}
setData(newData:any){this.data=newData}

// Method that does too many things
processAndSave(input:any){
console.log("Processing...")
const processed=this.transform(input)
this.data=processed
console.log("Saving...")
this.save()
console.log("Done")
return processed
}

private transform(input:any){return input}
private save(){console.log("Data saved")}
}

// Class with no access modifiers (everything public by default)
export class User{
id:number
name:string
password:string // Storing password in plain text (very bad!)

constructor(id:number,name:string,password:string){
this.id=id;this.name=name;this.password=password
}

login(inputPassword:string){
if(this.password==inputPassword){return true}
return false
}
}

// Class that violates single responsibility
export class UserManagerAndLogger{
private users:User[]=[]

addUser(user:User){this.users.push(user);console.log("User added:",user.name)}
removeUser(id:number){this.users=this.users.filter(u=>u.id!=id);console.log("User removed")}
getUser(id:number){return this.users.find(u=>u.id==id)}

// Logging mixed with business logic
logAllUsers(){for(let i=0;i<this.users.length;i++){console.log(this.users[i])}}
logError(message:string){console.error("[ERROR]",message)}
logInfo(message:string){console.log("[INFO]",message)}
}

// Empty class
export class EmptyClass{}

// Class with only static methods (should just be functions)
export class MathUtils{
static add(a:number,b:number){return a+b}
static subtract(a:number,b:number){return a-b}
static multiply(a:number,b:number){return a*b}
static divide(a:number,b:number){if(b==0){return 0}return a/b}
}

// Inheritance with tight coupling
export class Animal{
name:string
constructor(name:string){this.name=name}
makeSound(){console.log("Some sound")}
}

export class Dog extends Animal{
breed:string
constructor(name:string,breed:string){super(name);this.breed=breed}
makeSound(){console.log("Woof!")}
// Accessing parent class internals
getInfo(){return this.name+" is a "+this.breed}
}

// God class (does everything)
export class Application{
private config:any
private users:User[]=[]
private data:any[]=[]

constructor(){this.config={}}

initialize(){console.log("Initializing...")}
configure(config:any){this.config=config}
addUser(user:User){this.users.push(user)}
removeUser(id:number){this.users=this.users.filter(u=>u.id!=id)}
addData(item:any){this.data.push(item)}
removeData(index:number){this.data.splice(index,1)}
processData(){for(let item of this.data){console.log(item)}}
saveToFile(){console.log("Saving...")}
loadFromFile(){console.log("Loading...")}
sendNotification(message:string){console.log("Notification:",message)}
logActivity(activity:string){console.log("Activity:",activity)}
}
