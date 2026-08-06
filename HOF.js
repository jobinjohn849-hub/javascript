function greet(name){
    console.log(name);
    
}

function user(callback){
    callback("Anu")
}
user(greet)



function applyOperation(x, operation){
return operation(x)

}
function double(x){
    return x*2;
}
console.log(applyOperation(2,double));
