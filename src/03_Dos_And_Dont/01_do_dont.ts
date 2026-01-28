// let title : string = "Title of the book";
// title = undefined; // strictNull Checks Error: Type 'undefined' is not assignable to type 'string'

let subtitle : string | undefined = "Subtitle of the book";
subtitle = undefined; // No Error


// void: Functions that do not return a value

function logMessage(message : string) : void {
    console.log(message);
    // return; // No Error
    // return undefined; // No Error
    // return null; // Error: Type 'null' is not assignable to type 'void'
}

// never: Functions that never return (throw error or infinite loop)
function fail(msg: string) : never {
    throw new Error(msg);
}

// Do not use any type : Avoid using 'any' type as it defeats the purpose of TypeScript's type safety
// let data: any = "Some data";
// data = 10; // No Error
// data = true; // No Error 

const valueAny : any = JSON.parse('{"name": "Kapil"}');
console.log(valueAny.name); // No Error at compile time, but may cause runtime errors if structure is unexpected