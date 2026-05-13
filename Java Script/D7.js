// let Student=
// {
//     Name:"Tejas",
//     Age:21,
//     Class:"Engineering" ,
//     Div:'A',
//     Year:'TE' ,
//     Domain:'Web_Development',
//     Eng:98,
//     Mar:88,
//     Math:90,

//     Average()          // function is create without function name
//     {
//         console.log(this);
//         let c=(this.Eng+this.Mar+this.Math)/3;
//         console.log(c);

//     }

// };

// Student.Average();

/****************************************************************************************************** */

// Try and Catch 
// NOte : Use  when error can  occour then does not affect the whole Code


// let b=34;
// try
// {
// console.log(a);         
// }catch{
//     console.log("a is not define ");
// }
// console.log("This is a trial");
// console.log(b);


/*********************************************************************************************************************** */

// Arrow Function 

// let sum=(a,b) =>
// {
//     console.log(a+b);
// }
// sum(5,3);

// let power=(a,b) =>
// {
//     console.log(a**b);
// }
// power(2,3);



// /********************************************************************* */

// let summ=(a,b)=>
// {
//     a*b;                         // no need to use return 
// }
// sum(4,3);                

/************************************************************************** */

// Set timeout Function 
// Note : Print outpur after defining time

// Syntax:  setTimeout(function, timeout);   
// Note : use arrow function 

// console.log("First");
// setTimeout(()=>
// {
//     console.log("Tejas Jagtap");

// },4000);
// console.log("second");

// let funj=()=>
// {
//     setTimeout(()=>
//     {
//         console.log("Tejas");

//     },2000)
// }
// funj();

/*********************************************************************** */

// Set Interval 
// Note : Print output after time but contininue printing

// setInterval(()=>
// {
//     console.log("Tejas is milliniore");
// },2000);

// // If we want to stop 

// let id1=setInterval(()=>
// {
//     console.log("Tejas");
// },2000
// );

// let id2=setInterval(()=>
// {
//     console.log("Jagtap");
// },1000
// )

// clearInterval(id1);        // Use for stop id1          
// clearInterval(id2);         // Usefor stop id2

/************************************************************************************* */


// let sqr=(n)=>
// {
//     console.log(n*n);
// }
// sqr(5);

/*********************** */
// print hello after 2 sec and print 5 times

// let id =setInterval(()=>
// {
//     console.log("Hellow");
// },2000);

// setTimeout(()=>
// {
//     console.log(clearInterval(id));
// },10000)

// let id=setInterval(()=>
// {
//     console.log("Tejas Jagtap");
// },2000);

// setTimeout(()=>
// {
//     console.log(clearInterval(id));
// },12000);


// let id =setInterval(()=>
// {
//     console.log("Tejas Jagtap");
// },2000);

// setTimeout(()=>
// {
//     console.log(clearInterval(id));
// },12000);

// /*************************************************** */

// let t=setInterval(()=>
// {
//     console.log("Tej");
// },2000);

// setTimeout(()=>
// {
//     console.log(clearInterval(t));
// },10000);