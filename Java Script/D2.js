console.log("Tejas Jagtap");
let a=5;
let b = 4;
let c= `The total sum is : ${a+b}`;  // back tics
console.log( c);


let size="L";
if(size=="XL")
{
    console.log("Price:250");
}else if(size=="L"){
    console.log("Price=200");
}else if(size=="M"){
    console.log("Price:150");
}else{
    console.log("Price:50");
}




let Marks=55;
if(Marks>=36)
{
    if(Marks>80)
    {
        console.log("Grade:A");
    }else if(Marks>60 && Marks<=80)
    {
        console.log("Grade:B");
    }else{
        console.log("Grade:C");
    }

}else{
    console.log("Better luck for next time");
}



let String="adkp";
let len =String.length;
if(String[0]=="a" && len>3)
{
    console.log("String is good ");
}else{
    console.log("String is not good ");
}


let Day=4;
switch(Day)
{
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wed");
        break;
    case 4:
        console.log("Thu");
        break;
    case 5:
        console.log("Fri");
        break;
    default:
        console.log("Out from Days");
    
}


alert("Something is wrong");

let name=prompt("Enter your name");
console.log(name)

let a=12345678909;
if(a%10==0)
{
    console.log("Its a good");
}else{
    console.log("Bad");
}


let namee=prompt("Enter Name");
let age=prompt("Etner age");
alert(`${namee} is ${age} year old`);


let str="Arc";
if(str.length>5 || str[0]=="a" && str[0]=="A")
{
    console.log("Golden String "); 
}else{
    console.log("Not Golden String");
}


let num1=1228;
let num2= 2328432;
if(num1%10 == num2%10 )
{
    console.log("last same");
}else{
    console.log("last not same")
}