let username : string = "kapil";
let age : number = 24;
let isAdmin : boolean = true;

const bigNumber : bigint = 9007199254741991n;

// Note : Operator + cannot be used with bigint and number types together
// const mized = bigNumber + age;

console.log(username, age, isAdmin, bigNumber);

const TOKEN : unique symbol = Symbol("token");
console.log(TOKEN);