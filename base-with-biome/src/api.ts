// Poorly formatted API utilities with async/await issues

// Missing return type annotation
export async function fetchData(url:string){
// Mock implementation to avoid actual network calls
return {data:"mock data",url:url}
}

// No error handling (bad practice)
export async function getData(endpoint:string){
const data=await fetchData(endpoint)
console.log("Fetched data:",data)
return data
}

// Promise without await (linter warning)
export function getDataWithoutAwait(endpoint:string){
const promise=fetchData(endpoint)
return promise
}

// Floating promise (not handled)
export function triggerFetch(){
fetchData('https://api.example.com/users')
// Promise result is ignored
}

// Inconsistent error handling
export async function riskyOperation(shouldFail:boolean){
try{
if(shouldFail==true){throw new Error("Operation failed")}
return {success:true}
}catch(err){
console.log(err)
return {success:false}
}
}

// Using any for error type
export async function fetchWithCatch(url:string){
try{
// Mock implementation to avoid actual network calls
const mockResponse={ok:true,data:"mock data"}
if(!mockResponse.ok){throw new Error("Failed")}
return mockResponse
}catch(error:any){
console.error("Error:",error.message)
return null
}
}

// No async but returns Promise (inconsistent)
export function syncLookingAsync(value:string):Promise<string>{
return Promise.resolve(value.toUpperCase())
}

// Nested callbacks (callback hell style, even though we have async/await)
export function callbackHell(url:string,callback:Function){
fetchData(url).then((data)=>{
if(data){
callback(null,data)
}else{
callback(new Error("No data"),null)
}
}).catch((err)=>{
callback(err,null)
})
}

// Race condition potential
let sharedState=0
export async function incrementState(){
const current=sharedState
await new Promise(resolve=>setTimeout(resolve,10))
sharedState=current+1
return sharedState
}

// Unhandled promise rejection
export function dangerousAsync(){
Promise.reject(new Error("Unhandled rejection"))
}
