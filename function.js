// function greet(){
//     console.log("hello");

    
// }
// greet()


// with parameter

// function greet(name){
//     console.log(`Hello ,${name}`);
    
// }
// greet("Anu")

// multiple parameter
// function sum(a,b){
//     console.log(a+b);
    
// }
// sum(10,20)

// default parameter
// function sum(a=10,b){
//     console.log((a+b));
    
// }
// sum(38)

// function expression

// let sayHai =function(){
//     console.log("helloo");
    
// } 
// sayHai()

// function declaration
// greet()
// function greet(){
//     console.log("hellooo");
    
// }

// Anonymous Function

let  say =function(){
    console.log("Hello js");
    
}
say()


let sum=function(a,b){
    // console.log(a+b);
    return a+b
}
// sum(10,20)
// console.log(sum(10,30));
let res=sum(11,23)
console.log(res);

let fun2 = (a,b)=>{
    return a+b
   
    
}
 console.log(fun2(10,20));

 let add = (a,b)=>a+b
 console.log(add(20,30));

//  invoked function expression
// (function({
//     // code
// })
// )
// ();

(function(){
    console.log("hello");
    
})();

(()=>{
    console.log("movieee");
    
})();


(function(name){
    console.log(name);
    
})("Joo")
 



