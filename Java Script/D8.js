// let arr=[1,2,3,4,5];      // Use for print the all value in the array 
// function print(el)
// {
//     console.log(el)
// };
// arr.forEach(print);


// arr.forEach(function(el)
// {
//     console.log(el);
// });

// arr.forEach((el)=>
// {
//     console.log(el);
// })

/*************************************************************************** */

// Print the particular value from the object 

let Stu=
[
    {
        Name:"Tejas Jagtap",
        Marks:97
    },
    {
        Name:"Sarthak Jagtap",
        Marks:80
    },
    {
        Name:"Atharva Jagtap",
        Marks:85
    },
];
// console.log(Stu[0].Name);

// Stu.map((Student)=>
// {
//     console.log(Student.Marks/10);
// })

// function print(el)
// {
//     console.log(el.Marks);
// }
// Stu.forEach(print);

/**************************************************************************************** */

let arr=[1,2,3,4,5,6];
// // Note : Map 
// // 1. use when new array is create and perform the operation in old array and store the value in the new array 
// // 2. use return mostly

// let new_arr=arr.map((el)=>
// {
//     return(el*2);
// });
// console.log(new_arr);
// console.log(arr);

/**************************************************************** */

// Print the even value in the array and make anouther one  arr for that 

// let ar=[1,2,3,4,5,6,7,8,9];
// let a =ar.filter((el)=>
// {
//     return el%2==0;
// })
// console.log(a);
// console.log(ar);
/**************************************************************** */

// Every Methon : Return true if all the value is true otherwise false 

// Systax : arr.every(function defination or name );

// let arr=[2,4,6,8];
// let a=arr.every((el)=>
// {
//     return el%2==0;
// })
// console.log(a);

/*********************************************************************** */

// Some Methon : Return true if some of the value is true otherwise false 
// Systax : arr.some(function defination or name );

// let arr=[2,4,6,8];
// let a=arr.some((el)=>
// {
//     return el%2!=0;
// })
// console.log(a);  

/************************************************************************ */

// Reduce Method : Reduce the arr to the single value 
// reduce() reduces the array to a single value
// (like sum, max, min, total, average)

// Syntax : arr.reduce(reducer function with 2 variable for (accumilator , currentvalue ))

// arr=[1,2,3,4,5];
// let a =arr.reduce((res,el)=>res+el);
// console.log(a);

/************************************************************************** */
let a=[1,2,3,4,5,6,7,8,9];
let max=a.reduce((res,el)=>
{
    if(res<el)
        return el
})
console.log(max);

/*Print the max element in the array */

/*1: Nor mal way to find */
// let arr=[1,2,3,4,5,6,7,8,12];
// let max=-1;
// for(let i=0;i<arr.length;i++)
// {
//     if(max<arr[i])
//     {
//         max=arr[i];
//     }
// }
// console.log(max);

/*2: With the help of reduce fuction */ 

// let max=arr.reduce((max,el)=>
// {
//     if(max<el)
//     {
//         return el;
//     }else{
//         return max;
//     }
// })
// console.log(max);

/**************************************************************** */
/* Check all number in the array are multiple of 10 or not */

// let array=[10,20,30,40,50,60,70,100,80];
// let mul=array.every((el)=>
// {
//     return el%10==0;
// })
// console.log(mul);

/****************************************************************** */

/*Find the minimum number in the array */

// let aray=[10,20,30,40,50,60,70,100,80];
// let min=aray.reduce((min,el)=>
// {
//     if(min>el)
//     {
//         return el;
//     }else{
//         return min;
//     }
// })
// console.log(min);

/************************************************************************************ */

/*Default Parameter: Giving a default value to a argument */
/* Note : We cant set default value to the a */

// Syntax : function func(a,b=2)
// {
//     do someting 
// }

// function sum(a,b=2)  // b have default value 
// {
//     return a+b;
// }
// console.log(sum(3));

/********************************************************************************** */

/* Spread : Expands an Iterable(array, String ) into multiple value */

// Systax : fuction function_name(...arr)
// {
//     do some operation 
// }

arr=[1,3,2,6,4,8,5,9,0];
// // console.log(Math.min(arr));                 // Ans : NaN
// console.log(Math.min(1,2,7,4,9,5,6,0));      // Ans: 0
// console.log(Math.min(...arr));                 // Ans: 0
// console.log(arr);
// console.log(...arr);                         // Print the individual element 


// let str="Tejas Jagtap";
// console.log(...str);
// console.log(str);
// console.log(1,2,3,4);

/*++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ ++++++*/

/* Create a copy of a array */

// let arrrr=[1,2,3,4,5,6,7];
// let new_arrr=[...arrrr];
// console.log(...new_arrr);

/*++++++++++++++++++++++++++++++++++++++*/

/* Add combine two array 
Note : Use comma(,) for combine */ 


// let even=[2,4,6,8,10];
// let odd=[1,3,5,7,9];
// console.log(...even  ,  ...odd);

/*++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++*/

/* Spread with object litaral */

// let data=
// {
//     email:"tejasjagtap5501@gmail.com",
//     pass:12345,
// };
// let datacopy={...data,id:123,Name:"Tejas"};
// console.log(datacopy);

/*++++++++++++++++++++++++++++++++++++++++++++*/

// let evenn=[2,4,6,8,10];
// // // console.log(...evenn);           // Just print the separe value

// let obj={...evenn};               // Print in terms of key:value if use of ( { } ) braces
// console.log(obj);

// let string={..."Tejas"};          // Print the individual String with key value pair 
// console.log(string);

// let str=Array.from("Tejas");     // without key value pair
// console.log(str);



/************************************************************************************************** */

// Destructuring : String value of array into multiple variables
// others: Use for remaning names

// let names=["Tejas","Atharva","Sarthak","Harshad"];
// let [Me,Helper,...others]=names;
// console.log(Me);
// console.log(Helper);
// console.log(others);
// console.log(names);
/**************************************************************************** */

// Destructing Object: We create a class and put some information then we can store the perticular info into some other variable

// let Student=
// {
//     Name:"Tejas",
//     Div:'A',
//     College:"Zeal College",
//     Subject:["CNS","DBMS","IOT","SPOS"],
//     Username:"Tejas5501",
//     Password:"Tejas@5501",
// };
// let {Username:user,Password , City="Pune"}=Student;   // City is not present in the object so we can give default value
// console.log(user);
// console.log(City);
// console.log(Password);


