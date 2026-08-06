// if statement
// let age=20
// if(age>=18){
//     console.log("You can vote");
    
// }

// if else statement

// let age=10
// if(age>=18){
//     console.log("you can vote");
    
// }else{
//     console.log("not eligible for vote");
    
// }

// if else if statement

// let age=10
// if(age>=18){
//     console.log("you can vote");
    
// }else if(age>18){
//     console.log("you can vote");
    
// }
// else{
//     console.log("not eligible for vote");
    
// }

// let mark=70
// if(mark>=90){
//     console.log("Grade=A+");
    
// }
// else if(mark>=50){
//     console.log("Grade=C+");}
//     else if(mark>=80){
//     console.log("Grade=A");
    
// }
// else if(mark>=70){
//     console.log("Grade=B+");
    
// }
// else if(mark>=60){
//     console.log("Grade=B");
    
// }else if(mark>=50){
//     console.log("Grade=C+");
    
// }else{
//     console.log("failed");
    
// }
  
    
// nested if statement

let a=230;
let b=400;
let c=300;
if(a>b){
    if(a>c){
        console.log("a is largest number");
       

        
    }else{
        console.log("c is the largest number");
        
    }
}else{
    if(b>c){
        console.log("b is the largest number");
        
    }else{
        console.log("c is the largest number");
        
    }
}

// switch statment

let day=8;
switch(day){
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("enter a valid number");

    }


    let days='Saturday'
    switch(days){
        case 'monday':
        case 'Tuesday':
        case 'Wednesday':
        case 'Thursday':
        case 'Friday':
            console.log("WeekDay");
            break;
        case 'Saturday':
        case 'Sunday':
            console.log("WeekEnd");
            
            
    }