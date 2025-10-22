// Poorly formatted utility functions with various linter issues

export function calculateTotal(prices:number[]){
let total=0
for(let i=0;i<prices.length;i++){
total+=prices[i]
}
return total
}

// Unused parameter (linter warning)
export function processUser(user:any,optional?:string){
console.log("Processing: "+user.name)
// No return statement but function could return value
}

// Function that's too complex (will trigger complexity warnings)
export function complexFunction(x:number,y:number,z:number){
if(x>0){
if(y>0){
if(z>0){
return x+y+z
}else{
return x+y-z
}
}else{
if(z>0){
return x-y+z
}else{
return x-y-z
}
}
}else{
if(y>0){
if(z>0){
return -x+y+z
}else{
return -x+y-z
}
}else{
if(z>0){
return -x-y+z
}else{
return -x-y-z
}
}
}
}

// Using == instead of === (linter warning)
export function compareValues(a:any,b:any){
if(a==b){return true}
return false
}

// Unnecessary else after return
export function checkAge(age:number){
if(age>=18){
return "adult"
}else{
return "minor"
}
}

// Empty block
export function doNothing(){}

// Console.log left in code (linter warning in production code)
export const debugMode=true;
export function log(message:string){
if(debugMode==true){
console.log(message)
}
}

// Function with many parameters (linter warning)
export function tooManyParams(a:number,b:number,c:number,d:number,e:number,f:number,g:number){
return a+b+c+d+e+f+g
}

// Unused variable
export function wasteMemory(){
const unused="This variable is never used"
const used="This one is"
return used
}

// Magic numbers (should be constants)
export function calculateDiscount(price:number){
if(price>100){
return price*0.9
}else if(price>50){
return price*0.95
}
return price*0.98
}
