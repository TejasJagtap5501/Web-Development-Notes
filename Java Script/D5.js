const Student=
{
    Name:["Tejas"  , "Sarthak", "Aum", "Atharva"],       /* Use for create the object and store multiple value in it */
    Age:20,
    Marks:85
};

// console.log(Student);
// console.log(Student.Name);
// console.log(Student["Name"]);

// const arr=["Rutuja",20,85];            /* Also Create the array */

// Student["Name"]            /* Alternate Method use when we want to store in a vatiable */

// let N="Name";
// console.log(Student[N]);
// console.log(Student);
// console.log(arr);

// Student.Name;              /* Use for access the object value */ 
// Student.Name="Nikhil";        /* Use for update the object value */   NOte: use = sign between not : ( We assign a value)
// Student.Gender="Male";        /* Use for the add the value */
// Student.Marks=[12,13,14];      /* Also use array for Store the element */ 
// delete Student.Marks;         /* Use for the deleter the object */
// console.log(Student);

const Obj=
{
    1:"a",               /* when we use number as a key then it is consider as string eg ( obj[1] is use not work( obj.1 ) */
    null:"b",             
    true:"c",
    undefined:"d"
};
// console.log(Obj["1"]);
// console.log(Obj["null"]);      // Use null in the String
// // /********************************************************************************************************************** */

// // /* Nested Object of Object  */

// const classinfo=
// {
//     Tejas:
//     {
//         Name:"Tejas Ravindra jagtap",
//         Marks:87,
//         Phone:9699019910 
//     },
//     Sarthak:
//     {
//         Name:"Sarthak Viraj Jagtap",
//         Marks:99,
//         Phone:45438545

//     } 
// };
// classinfo.Tejas.Marks;        /* use for access the nested object value */

// /* ***********************************************************************************************************/


// /* Array of Object */ 

// const classInfo=
// [
//     {
//         Name:"Tejas Ravindra Jagtap",
//         Marks:65,
//         City:"PUne"
//     },
//     {
//         Name:"Harshad Bhalaso Jagtap",
//         Marks:65,
//         City:"Baramati"
//     }
// ];

// classInfo;           /* Access the whole array*/
// classInfo[0];        /* Access the index */
// classInfo[0].Name;     /* Access the index and their particular value */


/*  *********************************************************************************************************  */ 

// Math property 

// console.log(Math.PI);    // use for pi value
// console.log(Math.E);       // use of constant value

// console.log(Math.abs(12));
// console.log(Math.abs(-12));         // which is convert the negative number to Positive number 

// console.log(Math.pow(2,2));         // Use for calculate the power of the element 
// console.log(2**2);                   // Calculate the power 

// console.log(Math.floor(5.5));      // Use for round of the value (Eg give the Min value);
// console.log(Math.floor(-5.5));     

// console.log(Math.ceil(5.1));      // Round of the value but give the largest value
// console.log(Math.ceil(-5.5));       

// console.log(Math.random());         // Give random value in 0 to 9 
// console.log(Math.ceil(Math.random()*10));
// console.log(Math.ceil(Math.random()*100));

// console.log(Math.ceil(Math.random()*10)+10); // 11 to 20 
// console.log(Math.floor(Math.random()*10)+1);

/*************************************************************************************************** */

// Generate the random value from 1 to 10 
// let num=Math.random();
// num=num*10;
// num=Math.ceil(num);
// console.log(num);

// //Generate the ramdom value from 1 to 5 

// let num1=Math.random();
// num1=num1*10/2;
// num1=Math.floor(num1);
// num1+=1;
// console.log(num1);

// console.log(Math.floor(Math.random()*100) + 1);                // Generate the random from 1 to 100;
// console.log(Math.ceil(Math.random()*10));                       // From 1 to 10 

// Generate the random number from 50 to 70 ;

// console.log(Math.ceil(Math.random()*5)+10 );                   // from 11 to 15
// console.log(Math.ceil(Math.random()* 25)+50);


/**************************************************************************************************************** */

// 1. User Enter the range (Ege give 10 then range from 1 to 10);
// 2. User Guess the Number is equal to the random number 
// 3. If user not get the random number then user quit the game 


// let num=parseInt(prompt("Enter the range from 1 to What "));
// let random=Math.ceil(Math.random()*num);

// let Guess=prompt("Enter a number : ");
// while(true)
// {
//     if(Guess=="exit")
//     {
//         console.log("Better luck for next time");
//         break;
//     }
//     if(Guess==random)
//     {
//         console.log("Correct Number was  ", random);
//         break;
//     }else
//     {
//         if(random>Guess)
//         {
//             console.log("Greater")
//         }else{
//             console.log("Smaller");
//         }
//         Guess=prompt("Try Again ");
    
//     }
        
// }



 
const Objj=
{
    Name:"Tejas",
    Age:21,

};