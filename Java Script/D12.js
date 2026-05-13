// Topic : async function we can use for more simplicity with promises use then() and catch() 


// async function Check()
// {
//     // throw" 403 error";
//     return "hellow";
// }

// Check()
// .then((result)=>
// {
//     console.log("The result is : ", result);
//     console.log("Promise was Resolve");
// })
// .catch((error)=>
// {
//     console.log("The error is :", error);
//     console.log("Promis is reject");
// })


// /*++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++*/

// Create the async function with the help of arrow function 

// let demo= async ()=>
// {
//     return 5;
// }

/******************************************************************************* */

// Await :1. Await return before the function call 
// 2. Await can be use in async function 
// 3. Print the output one by one not  all at a time


// function Random()
// {
//     return new Promise((resolve,reject)=>
//     {
//         setTimeout(()=>
//         {
//             let random=Math.ceil(Math.random()*10);
//             console.log(random);
//             resolve();  // its mean Promise is done. You can continue. (.then function execute)
//         },1000);
//     });
// }

// async function Call()
// {
//     await Random();
//     await Random();
//     Random();
//     Random();
// }
// Call();

/************************************************************ */

// Q : change the color one by one 

// let h1= document.querySelector("h1");
// function randColor(color,delay)
// {
//     return new Promise((resolve,reject)=>
//     {
//         setTimeout(()=>
//         {
//             h1.style.color=color;
//             console.log(`Color is change to ${color}`);
//             resolve();

//         },delay);
//     });
// }

// async function Color()
// {
//     await randColor("red",1000);
//     await randColor("green",1000);
//     await randColor("yellow",1000);
//     await randColor("blue",1000);
// }
// Color();

// /***************************************************************************** */

// try & catch : Proble is that when we are deal with Promise the some time reject (error) is come then working of code is stop becaue error 
// the remaning part of the calling function is not execute that why we use try & catch



// let h1= document.querySelector("h1");
// function randColor(color,delay)
// {
//     return new Promise((resolve,reject)=>
//     {
//         let randomNum=Math.ceil(Math.random()*5);
//         if(randomNum>2)
//         {
//             reject("Error: Color not change");
//             console.log("Error is come");
//         }
//         setTimeout(()=>
//         {
//             h1.style.color=color;
//             console.log(`Color is change to ${color}`);
//             resolve();

//         },delay);
//     });
// }

// async function Color()
// {
//     try{
//     await randColor("red",1000);
//     await randColor("green",1000);
//     await randColor("yellow",1000);
//     await randColor("blue",1000);
//     }catch(error)
//     {
//         console.log(error);
//         console.log("Color is not change");
//     }

//     let a = 5;
//     console.log(a);
// }
// Color();


/****************************************************************************** */

// API is the : Application Programming Interface set of rules that allows different software entities to communicate with each other.
// EX : 

// 1. https://catfact.ninja/fact (get the random cat fact)
// 2.https://www.boredapi.com/api/activity ( get the ramdom activity to do when you are bored) 
// 3.https://dog.ceo/api/breeds/image/random ( get the random dog image )
// 4.https://universities.hipolabs.com/search?name=.... ( get the univercity details by giving the univercity name )

/********************************************************************************* */

// 1:JSON: ( javascript object notation) it is use to store & transfer the data
// Ex : 
// {
//     "name":"john",
//     "age":30,
//     "city":"New York"
// }

// More info of JSON : www.json.org

// Note :1. The JSON data is in key/value pair format. Key must be in double quotes.
// 2. API send the data in JSON format so we can use this data in javascript by command ( JSON.parse("data")) to convert JSON data into javascript object 

/*+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++*/
// Ex : JSON data is convert into javascript object 

// Note: 1. If use single quote then all data should be in single line otherwise error come
//     2. if use backtick then data can be in multiple line
// 3.The key must be in the double quotes otherwise error come

// let jsonData='{"Name": "Tejas","Age":20,"City":"Pune","Merrage": false}'; 
// let jsObj=JSON.parse(jsonData);
// console.log("The js object is :",jsObj);
// console.log("The Name is :", jsObj.Name);  // To access the value of key use dot operator


/*++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++*/

// Ex : javascript object is convert into JSON data ( Use when we create out own API)

// let jsObj=
// {
//     Name:"Teja",
//     Course:"BE",
//     Age:20
// }
// let jsonData=JSON.stringify(jsObj);
// console.log("The JSON data is :",jsonData);


/******************************************************************************** */

// 2: XML : (extensible markup language) it is use to strore & transport the data
// Ex :
// <person>
//     <name>john</name>
//     <age>30</age>
//     <city>New York</city>
// </person>    

/******************************************************************************* */

// Testing API requests 

// 1. Hoppscotch
// 2. Postman

/********************************************************************************* */

// Ajax : (Asynchronous javascript and XML )

// AJAX is a technique used in web development to send and receive data from a server without reloading the entire web page

/************************************************************************************ */

// Status Code 

// 1. 200 : Ok
// 2. 404 : Page Not found
// 3. 400 : Bad request 
// 4. 500 : Internal Server error

// Some Ranges :

// 1. Informational request ( 100 - 199)
// 2. Successful response  ( 200 - 299)
// 3. Redirection Message ( 300 - 399 )  // Move from one page to anouther page 
// 4. Client error Responses ( 400 - 499)  // Request wrong api 
// 5. Server error Responses ( 500 - 599)

/************************************************************************************** */

// Add information in the URLs 

// Syntax : 

// https://www.google.com/search?q=apple
// Here q is the key & apple is the value ( if more value is there just add + between them like apple+banana+)

/******************************************************************************************** */

// Q : How to get the data from API in Hoppscoach ?

// past the url in the url box and click on send button then you get the data from API

// 1. if you want html data then header message should be Accept : text/html
// 2. if you want JSON data then header message should be Accept : application/json
// 3. if you want plain text data then header message should be Accept : text/plain

/********************************************************************************************* */

// Q : How to send the data to API by using javascript ?

// 1. By using fetch(url) method
// Note : The result of fetch() method is show in Network tab -> Response

// let url="https://catfact.ninja/fact";
// fetch(url)
// .then((response)=>
// {
//     console.log(response);    
         
//     // console.log(response.json());  // To convert the data into JSON format but still API response is not show directly

//     response.json().then((data)=>      // The the response directly in the console 
//     {
//         console.log(data);
//     });
// })

// .catch((error)=>
// {
//     console.log("The error is : ",error);
// });

/*+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++*/

// let urll="https://dog.ceo/api/breeds/image/random";
// fetch(urll)
// .then((res)=>
// {
//     console.log(res);
//     return res.json(); 
// })
// .then((data)=>
// {
//     console.log(data.message);
//     return fetch(urll);
// })
// .then((res)=>
// {
//     console.log(res);
//     return res.json();
// })
// .then((data2)=>
// {
//     console.log(data2);
// })
// .catch((err)=>
// {
//     console.log("The error is : ",err); 
// })


/***************************************************************************************** */

// Topic : Send the request using the fetch with async & await

// let url="https://catfact.ninja/fact2";
// async function getFact()
// {
//     try{
//     let result=await fetch(url);
//     let data=await result.json();
//     console.log(data);
//     }catch(err)
//     {
//         console.log("The error is : ",err);
//     }

//     console.log("I will become the best codder in the colldege");
// } 
