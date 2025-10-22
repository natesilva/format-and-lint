import {processUser,calculateTotal} from './utils.ts';
import type { User } from './types.ts';
import {fetchData} from "./api.ts"


// Poorly formatted main function
function main(){
const users=[
{id:1,name:"Alice",email:"alice@example.com",age:30,isActive:true},
{id:2,name:"Bob",email:"bob@example.com",age:25,isActive:false},
{id:3,name:"Charlie",email:"charlie@example.com",age:35,isActive:true}
];

console.log("Processing users...")

for(let i=0;i<users.length;i++){
const user=users[i]
processUser(user)
}

// Inconsistent spacing and formatting
const prices = [10.99,  20.50,   30.00, 40.75 ,50.25];
const total=calculateTotal(prices);
console.log('Total price: '+total)

  // Bad indentation
    const result = fetchData('https://api.example.com/data');
      console.log(result);

if(total>100){console.log("High value order")}else{console.log("Normal order")}

// Trailing whitespace and inconsistent quotes
var oldStyleVar = "This is using var";
let message = 'Mixed quotes are bad';

return total
}

main();
