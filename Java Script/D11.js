// Call Stack: This is the Tracker of function which is help us to understand the function calling and removing process 

function one()
{
    return 1;
}

function Two()
{
    return one()+one();
}

function Three()
{
    let ans=Two()+one();
    console.log(ans);
}
Three();


// Note :1. Java script is a Single Threaded Language means code can be run one by one ( Two code not run at a time ) 
// 2. Its a Asynchronous language means setTimeout function can be run at middle in the call Stack
// 3. The setTimeout function is run at a Browser bez java script is not wait for until the SetTimeout function time over 

/*****************************************************************************************************************/

// Call Back Hell

// Q: change the H1 color after every 1 sec and the color is our demand

h1=document.querySelector("h1");

// Note : This is not a good approach

// setTimeout(()=>{
//     h1.style.color="red"; 
// },1000)

// h1=document.querySelector("h1");
// setTimeout(()=>{
//     h1.style.color="orange"; 
// },2000)

// h1=document.querySelector("h1");
// setTimeout(()=>{
//     h1.style.color="blue"; 
// },3000)

/*++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++*/

// Apporach 2  ( create a function and call function )
// Note : This one is also not good approach 

// function same(color,delay)
// {
//     setTimeout(()=>
//     {
//         h1.style.color=color;
//     },delay);
// }
// same("red",1000);
// same("blue",2000);
// same("green",3000);

/*+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++*/

// Apporach 3 (CallBack Hell) CallBack hell means we add a new color in the calling function and this structure is so much complex
// thst why we call it CallBack hell 

function Same(color,delay,nextColor)
{
    setTimeout(()=>
    {
        h1.style.color=color;
        nextColor();
       
    },delay)
}
Same("red",1000,()=>
{
    Same("orange",1000,()=>
    {
        Same("blue",1000,()=>
        {
            Same("yellow",1000);
        });
    });
})

/************************************************************************************** */
// CallBack for data save in database 


// function Call(data,sucess,failure)
// {
//     let netspeed=Math.ceil(Math.random()*10);
//     if(netspeed>4)
//     {
//         sucess();
//     }else{
//         failure();
//     }
// }

// Call("Tejas",()=>{console.log("Sucess1: Data1 is saved")
//     Call("Data2",()=>{console.log("Sucess2 : Data2 is saved")},
// ()=>{console.log("Failure2 : Data2 is not saved")}
// );
// },

// ()=>{console.log("Failure1 : Data1 is not saved")}
// );


/************************************************************************************************** */

// Promise is like that the result is may be sucess or failure 
// 2. which reduce the level of nesting 
// 3 .Promise is an object ( Which contain 1.Resolve and 2.Reject )
// 4. Asynchronous : The output is depends on so many things 
// 5. There are 3 State : 1 : pending (Desition is not taken yet); 2. fulfilled: Means promiss complete (Sucess) ; 3. rejected(error);


// function Call(Data1)
// {
//     return new Promise((Resolve,Reject)=>
//     {
//         let netSpeed=Math.ceil(Math.random()*10);
//         if(netSpeed>4)
//         {
//             Resolve("Save the Data");
//         }else{
//             Reject("Not save the data");
//         }
//     });
// }
// Call("Teja");  //Note: Call the function in the console; 

/****************************************************************************** */

// IN Promise Two function is used 
// 1. then() : if data fulfilled then after that what should be do
// 2. catch(): if data rejected then after that what should be do 

// Steps: 
// 1. Create a object and in object store the calling function 
// 2.use then() : object.then( use arrow function inside) ;
// 3. use catch : .catch(use arrow function);
// Result : Error is not show insted the value inside the then() and catch() function 


// function Call(Data1)
// {
//     return new Promise((Resolve,Reject)=>
//     {
//         let netSpeed=Math.ceil(Math.random()*10);
//         if(netSpeed>4)
//         {
//             Resolve("Save the Data");    // This is the sucesses
//         }else{
//             Reject("Not save the data");  // This is the error
//         }
//     });
// }
// let request=Call("Teja"); 
// request.then((result)=>
// {
//     console.log("result:",result);
//     console.log("Promised is resolve");
//     return ("Sarthak");
// })
// .then(()=>
// {
//     console.log("result:",result);
//     console.log("Data2 is saved");
// })
// .catch((error)=>
// {   console.log("error:",error);
//     console.log("Promised is rejected");
// })


/********************************************************************************* */

//  Q: Change the color of the headline continue as per our need
// let h1=document.querySelector("h1");
// function change(color,delay)
// {
//     return new Promise((resolve,reject)=>
//     {
//         setTimeout(()=>
//         {
//             h1.style.color=color;
//             resolve("Color is change to +" , color);
//         },delay);
//     });
// }

// change("red",1000)
// .then(()=>{
//     console.log("color is change to red ");
//     return change("blue",1000);
// })
// .then(()=>{console.log("Color is chage to blue");
//     return change("pink",2000);
// })
// .then(()=>{console.log("color is change to pink");})

// .catch(()=>{console.log("color is not change ")});














