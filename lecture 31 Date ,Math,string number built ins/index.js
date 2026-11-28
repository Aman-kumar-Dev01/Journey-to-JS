 for(let i=1;i<5;i++){
    console.log(i);
 }
for (let i=1;i<=5;i++){
    console.log(i);
}
for(let i=0;i<5;i++){
    console.log(i+1);
}
let num=9
for(let i=1;i<=num;i++){
    console.log(i);
}
let i=1;
while(i <= 5){
    console.log(i);
    i++;
}
let e=1;
do{
        console.log(i);
        i++; 

}while (i<10);
for(let i=1;i<=10;i++){
    if(i===3){
        break;
    }
    console.log(i);
}

for(let i=1;i<=10;i++){
    if(i===3){
        continue;
    }
    console.log(i);
}
let n=5;
for(let i=1;i<=10;i++){
    console.log(n*i);

}
functions in javascript 
function totalMarks( studentName,scienceMarks,mathMarks,historyMarks){
    console.log( `${studentName} total marks:` ,scienceMarks+mathMarks+historyMarks);

}
totalMarks("Aman",55,85,95);

function greetMsg(userName){
    console.log(`Hii,${userName}`);
}
greetMsg("Khushboo");
//calcuclator functions
function calculator(num1,num2,operator){
    switch(operator){
        case "+":
            console.log(`${num1} ${operator} ${num2}=`,num1+num2);
            break;
        case "-":
            console.log(`${num1} ${operator} ${num2}=`,num1-num2);
            break;
    }
}
calculator(5,4,"+");
function greetingMsg(userName="Guest",greetings="Hii"){
    console.log(`${userName}`,`${greetings}`);
}
greetingMsg();
function totalMarks( mathMarks , scienceMarks,sanskritMarks){
    // console.log(`${studentName} total marks=`,mathMarks+scienceMarks+sanskritMarks
    // );
    return mathMarks+scienceMarks+sanskritMarks;
}
//  

function calPercentage(studentName,mathMarks,scienceMarks,sanskritMarks){
    let total=totalmarks( mathMarks , scienceMarks,sanskritMarks);
    let percentage=(total/300)*100;
    console.log(`${studentName} percentage:`,percentage);
}
// calcpercentage("Aman",25,67,89);
let response=calPercentage("Aman",25,67,89) 
console.log(response);

console.log(add(4,5));
let sum=function(a,b){
    return a+b;
}
let m=add(4,5);
console.log(m);

fun()
function fun(){
    console.log("Hello");
}

const add=(a,b)=>{
    return a+b;
}
let s=add(4,5)
console.log(s) 












    
