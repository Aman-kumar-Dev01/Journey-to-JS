// // // // // // // // //Arithmetic operators
// // // // // // // // let num1=2;
// // // // // // // // let num2=4;
// // // // // // // // console.log(num1+num2);
// // // // // // // // console.log(num1-num2);
// // // // // // // // console.log(num1*num2);
// // // // // // // // console.log(num2/num1);
// // // // // // // // console.log(num2%num1);
// // // // // // // // console.log(num1**num2); 
// // // // // // // // //javascript is a case sensitive language
// // // // // // // // let Name="Aman";
// // // // // // // // let NAME="poonam";
// // // // // // // // let name="sakshi";
// // // // // // // // //These three are different variable.
// // // // // // // let num=23;
// // // // // // // //post -increment and pre-increment operators
// // // // // // // //post- decremennt and pre-decrement operators
// // // // // // // console.log(num);
// // // // // // // console.log(num++);
// // // // // // // console.log(num);
// // // // // // // console.log(++num);
// // // // // // // console.log(num);
// // // // // // let num=45;
// // // // // // console.log(--num);
// // // // // // console.log(num--);
// // // // // // console.log(num);
// // // // // // assignment operators
// // // // // let num=2;
// // // // // num += 5;
// // // // // console.log(num);
// // // // // num -= 5;
// // // // // console.log(num);
// // // // // num *= 5;
// // // // // console.log(num);
// // // // // num /= 5;
// // // // // console.log(num);
// // // // // num %= 5;
// // // // // console.log(num);
// // // // // num **= 5;
// // // // // console.log(num); 
// // // // //relational operators
// // // // const num1=3;
// // // // const num2=4;
// // // // console.log(num1>num2);
// // // // console.log(num1<num2);
// // // // console.log(num1>=num2);
// // // // console.log(num1<=num2);
// // // // console.log(num1==num2);
// // // // console.log(num1!=num2);



// // // //loose equality
// // // console.log("5"==5);
// // // //strict equality
// // // console.log("5"===5);

// // //logical operators
// // // console.log(true&&true);
// // // console.log(true&&false);
// // // // console.log(true||false);
// // // const age=20;
// // // const hasId =true;
// // // const canEnterClub=age>=18 && hasId === true;
// // // console.log(canEnterClub);
// // // true=1;
// // // // false=0
// // // console.log("manish"/60);
// // // console.log(typeof NaN);
// // // const isloggedin=true;

// // // if (isloggedin){
// // //     console.log("yes you can use features");

// // // }
// // // else{
// // //     console.log("YUI YUIGHAMA");
// // // }  
// // // let temp=24
// // // if(temp>=25){
// // //     console.log("Ac chala do");
// // // }
// // // else{
// // //     console.log("Acc mat chalao");
// // // }
// // // let day="monday";
// // // if(day==="monday"){
// // //     console.log("1st day of the week");

// // // }
// // // else if(day==="tuesday"){
// // //     console.log("2nd day of the week");
// // // }
// // // else if(day==="wednesday"){
// // //     console.log("3rd day of the week");
// // // }
// // // else if(day==="thursday"){
// // //     console.log("4th day of the week");
// // // }
// // // else if(day==="friday"){
// // //     console.log("5th day of the week");
// // // }
// // // else if(day==="saturday"){
// // //     console.log("6th day of the week");
// // // }
// // // else if(day==="sunday"){
// // //     console.log("7th day of the week");
// // // }
// // // else{
// // //     console.log("Not a day in your mind! ")
// // // }
// // //nested of else
// // //     let x=5;
// // // if(x>=0){
// // //     console.log("Number is positive");
// // //     if(x%2==0){
// // //         console.log("Number is even");
// // //     }
// // //     else{
// // //         console.log("Number is odd");
// // //     }
// // // }
// // // else{
// // //     console.log("Number is negative");
// // // }
// // //nested if -else jio hotstar
// // const isLoggedIn =true;
// // const isSubscribed=true;
// // if(isLoggedIn) {
// //     if(isSubscribed) {
// //         console.log("you can access premium content.");
// //     }
// //     else{
// //         console.log("you don't have any premium plan to accessthis content.");
// //     }
// // }
// // else{
// //     console.log("Please wait");
// // }
// //switch statements
// const day="fri";
// switch(day){
//     case "mon":
//         console.log("1st day of the week.");
//         break;
//     case "tue":
//         console.log("2nd day of the week.");
//         break;
//     case "wed":
//         console.log("3rd day of the week.");
//         break;
//     case "thu":
//         console.log("4th day of the week.");
//         break;
//     case "fri":
//         console.log("5th day of the week.");
//         break;
//     case "sat":
//         console.log("6th day of the week.");
//         break;
//     case "sun":
//         console.log("7th day of the week.");
//         break; 
//     default:
//         console.log("Wrong Day.");

// }
let num=45;
num++;
console.log(num);