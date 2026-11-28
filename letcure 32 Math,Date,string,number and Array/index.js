// program to write a function to convert a negative number into a positive  number 
function  makePositive(num){
    return num*-1;
}
let pos=makePositive(-5)
// use of MATH.PI
let pos2=Math.PI
console.log(pos2); 
// use of Math.PI
let power=Math.pow(2,3)
console.log(power);
// Use of Math.sqrt(125)
let pos3=Math.sqrt(625)
console.log(pos3);
let pos4=Math.min(2,4,5,6,7,8)
console.log(pos4);
let pos5=Math.max(5,6,7,8,9,10)
console.log(pos5);
Math.round
console.log(Math.round(5.6));
console.log(Math.round(3.3));
console.log(Math.round(7.3));
console.log(Math.round(8.9));
// console.log(Math.round(1.5));
console.log(Math.round(2.334345));
// Math ceil
console.log(Math.ceil(5.9))
console.log(Math.ceil(5.0));
console.log(Math.floor(5.9))
console.log(Math.floor(5.0));
random in maths 
console.log(Math.random())
// Ludo dice logic of random numbers
 let resul =Math.floor (Math.random()+1)
 console.log(resul);
let min=3
let max=8
let result=Math.floor(Math.random()*(max-min+1)+min)
console.log(result);
// Number object
console.log(Number.isFinite(56));
console.log("56");
console.log(Number.parseInt("56"));
let num1="56";
let num2="78";
console.log(num1+num2);
console.log(parseInt(num1)+parseInt(num2));
let num = 423.7856784
console.log(num.toFixed());
string in javascript
console.log("nishant".toUpperCase());
let str="Hello Dosto"
console.log(str.includes("Dosto"));
let email="example123#gmail.com";
console.log(email.includes("@")&&email.includes(".com"))
let filename="image.pdf"
console.log(filename.endsWith(".png")||filename.endsWith(".jpg"));
let greet = "Hello Dosto,hello bachoo";
console.log(greet.replace("Hello","Hii"));
let greetings="Hello Dosto,Hello bachoo";
console.log(greetings.replaceAll("Hello","Hii"));
date
console.log(Date.now());
// using this date object methods
// making a date class
let date=new Date();
console.log(date.getDay());
console.log(date.getMonth());
console.log(date.getFullYear());
console.log(date.toLocaleDateString());
console.log(date.toLocaleTimeString());
 console.log(date.toDateString())