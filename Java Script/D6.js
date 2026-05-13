// Function 

// function Name()
// {
//     console.log("Tejas Jagtap");
// }
// Name();

/******************************************************************** */

// function Loop() 
// {
//     for(let i=1;i<=5;i++)
//     {
//         console.log(i);
//     }
// }
// Loop();

/******************************************************************** */

// function Sum(a,b)            // NO data type in the parenthesis just a vaiable name
// {
//     let c=a+b;
//     console.log(c);
// }
// Sum(4,7);

// /********************************************************************************************* */

// // To create a funtion give the output for the dice 

// function dice()
// {
//     let random=Math.ceil(Math.random()*6);
//     console.log(random);
// }
// dice();

/**************************************************************************************** */

// function info(Name , AGe )
// {
//     console.log(`The name is ${Name} and the age is ${AGe} `);
// }
// info("Tejas ", 22);
// info("Tejas");
// info(22);

// /****************************************************************************************************** */

// // Average of Three Number 

// function Avg(a,b,c)
// {
//     let average=(a+b+c)/3;
//     console.log(average);
// }
// Avg(2,4,6);

// /************************************************************************************************** */

// // Return Sum from 1 to n 

// function Sumall(n)
// {
//     let sum=0;
//     for(let i=1;i<=n;i++)
//     {
//         sum+=i;
//     }
//     console.log(sum);
// }
// Sumall(5);

// /*********************************************************************************** */

// // Add all String from array and print them 

// let arr=["Tejas ","Ravindra ","Jagtap"];

// function concatinate(arr)
// {
//     let result="";
    
//     for(let i=0;i<arr.length;i++)
//     {
//         result+=arr[i];
//     }
//     return result;
// }
// console.log(concatinate(arr));

// // /************************************************************************************** */

// // // Name less Function 

// const name=function(a,b)
// {
//     return a+b;
// }
// console.log(name(5,4));


// const tej=function()
// {
//     console.log("Tejas Jagtap will be billniore ")
// }
// tej();

// /***************************************************************************************** */
// // Higher order function 

// // Use when we want to call function in anouther function paparemeter .

// function Multicall(func,count)
// {
//     for(let i=1;i<=count;i++){
//     func();
//     }
// }

// let func=function()
// {
//     console.log("Tejas Jagtap");
// }
// Multicall(func,5);

// /************************************************************************************************** */ 
 
// // Methods ( We create a class and then create a object in that class)

// const Calculator=
// {
//     Add:function(a,b)
//     {
//         return a+b;
//     },

//     Sub:function(a,b)
//     {
//         return a-b;
//     },
//     Mul(a,b)
//     {
//         return a*b;
//     },
//     Div(a,b)
//     {
//         return a/b;
//     }
// }
// console.log(Calculator.Sub(3,2));

// /******************************************************************************************************* */

// // Practice SET 

// /********************************************************************************************************** */
// // 1. Print all the numbers greater than num from the Array

// let arrr=[1,2,3,4,5,6,7,8];
// let num=5;
// function Large(arrr)
// {
//     for(let i=0;i<arrr.length;i++)
//     {
//         if(num<arrr[i])
//         {
//             console.log(arrr[i]);
//         }
//     }
// }
// Large(arrr);
// /*************************************************** */

// // Qs2. Write a JavaScript function to extract unique characters from a string.
// // Example: str = “abcdabcdefgggh”
// // ans = “abcdefgh”

// logic : if char is not present in the string the index value is -1 if char already present in the siring then value is 0 to +num 

// let str="abcdabcdefgggh";
// let ans=" ";
// function Unique(str)
// {
//     for(let i=0;i<str.length;i++)
//     {
//         if(ans.indexOf(str[i])==-1)
//         {
//             ans+=str[i];
//         }
//     }
//     console.log(ans);
// }
// Unique(str);

/******************************************************************************* */

// Qs3. Write a JavaScript function that accepts a list of country names as input and
// returns the longest country name as output.
// Example : country = ["Australia", "Germany", "United States of America"]
// output : "United States of America"

// let country=["India","China","America","Afrika","Russia"];
// for(let i=0;i<country.length;i++)
