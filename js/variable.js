// variable declaration, scope, hoisting

var age = 20;
var age = 25; // Redeclaration allowed
age = 30;     // Update allowed
console.log(age); // 30

// let 
let age1 = 20;
// let age1=30; But you cannot declare the same variable twice in the same scope. 
age1 = 25; // Update allowed

console.log(age); // 25


// const 
// But you cannot declare the same variable twice in the same scope.
const name="waqas";
console.log(name);

// scope 
// var is function and global but not block scope 

var str="hi i am";
function greet(){
    var n="ali";
    console.log(n);
    console.log(str)
}
greet();
// console.log(n)
if(true){
    var str1='waqas ahmad shah';
}
console.log(str1)

// reaming two let and const all three scope

// hoisting 
// var hoisting
console.log(name1);

var name1 = "Waqas";

// Output: undefined

// let and const same hoisting 
console.log(z);
let z=10;
// ReferenceError cannot access z before initialization 