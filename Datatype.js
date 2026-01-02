/*

    cmd :-      -------------------node filename.js-------------------
    
-   JavaScript data types are divided into Primitive and Non-Primitive. 

-   Primitive Data-Types Includes:
                        Number , BigInt , String , Boolen , Undefined , Null , Symbol.
                    -   They store single immutable values.

    Non-Primitive Data-Types Include :
                            Object  :-  which covers -  arrays , function and other objects.
                        -   They store multiple values and are mutable.
*/

// Primitive Data Types

let num = 10;                         // Number
let big = 12345678901234567890n;      // BigInt
let str = "Ganesh";         // String
let bool = true;                     // Boolean
let undef;                            // Undefined
let nul = null;                      // Null
let sym = Symbol("id");               // Symbol

// Non-Primitive Data Types

let obj = { name: "Ganesh", age: 21 }; // Object
let arr = [10, 20, 30];                 // Array
let func = function () {                // Function
    return "I am a function";
};

// Display values and their data types

console.log("Number:", num, "Type:", typeof num);
console.log("BigInt:", big, "Type:", typeof big);
console.log("String:", str, "Type:", typeof str);
console.log("Boolean:", bool, "Type:", typeof bool);
console.log("Undefined:", undef, "Type:", typeof undef);
console.log("Null:", nul, "Type:", typeof nul); // object (JS bug)
console.log("Symbol:", sym, "Type:", typeof sym);

console.log("Object:", obj, "Type:", typeof obj);
console.log("Array:", arr, "Type:", typeof arr);
console.log("Function:", func, "Type:", typeof func);
