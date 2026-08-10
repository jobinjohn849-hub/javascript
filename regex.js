// let regex=/hello/
// console.log(regex.test('world'));

// let str = "hello world"
// console.log(str.match(/world/));

// let str3="hello world"
// console.log(str3.search(/world/));

// let regex2=new RegExp("hello")
// console.log(regex2.test("hello"));

// Flags

let regex3=new RegExp("hello","i")
console.log(regex3.test("HELLO"));

let regex=/hello/i
console.log(regex.test('HELLO'));

let regex4="hello hello hello world"
console.log(regex4.match(/hello/g));

let regex1=/\d/
console.log(regex1.test('122334'));






