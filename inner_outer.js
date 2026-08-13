function outer(){
    let name = "ney";
    function inner(){
        console.log(name);
        
    }
    return inner;

}
let result= outer();
result();


function outer(){
    let count=0;
    function inner(){
        count++;
        console.log(count);
        
    }
    return inner;
}
const fn=outer();
fn();
fn();
fn();


