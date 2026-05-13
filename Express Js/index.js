const express=require("express");
const app=express();  // app help for server side and its an object
// console.dir(app); // Show all properties

// Express help to listen incomming request  ( use function app.listen)
// Note: ports ( ports is the logical endpoints of network connection use to exchange the information web server and client)
// 2: Some physical ports ( computer plug in , PD points , etc and ship goods transfer points in sea etc)
// 3: some network ports are ( 3000 and 8080)
let port=8080;
app.listen(port,()=>
{
    console.log(`App listen on port ${port}`);  // This is server side code 
})
// Note: we can send a request to server by ( localhost:port_number )eg localhost:3000  
// 2:if you search anouther port show err
// 3:if you change port number and search till err bez you need to run command again ( node index.js )
// 4: After run show cannot GET\ ( Server start but no response) 

//************************************** */

// app.use (To check our req is receive or not )
// Note: 
// 1: again run (node index.js) and your browser( localhost:8080 is loading) and you see in git bash message like request recieve

// app.use((req,res)=>
// {
//     console.log(req);  // print the all method and properties
//     console.log("request receive");
//     // res.send("This is the basic response");   // use for send the response
//     res.send({          // This java script object convert into the json with the help of express
//         name:"Tejas",
//         Div:"A",
//     }) ;
// });

/********************************************** */
// Send the request to for different path 
// Eg : www.google.com/apple
// use ( app.get() function )
// note: 
// 1:( /  )  is present every time after the url 
// 2: after / apple is write then we get the different response 
// 3: for one page there is only one response ( for different page different response can be there)
// 4: Ex in amazon web if we click on nav button ( mobile ) we get url like www.amazon.com/mobile so we are in mobile page
// 5: This is the res for specific route
// app.get("/", ( req,res)=>
// {
//     res.send("This is the root path");

// })

// app.get("/apple", ( req,res)=>
// {
//     res.send("This is the apple path");

// })

// app.get("/banana", ( req,res)=>
// {

//     res.send("This is the banana path");

// })


 
/***************************************************** */
// # nodemon (Automatically restart server with code changes)
// Command: npm install -g nodemon ( -g means globaly)
// note: Just change the code and save it 

// app.get("/help", ( req,res)=>
// {
//     res.send("This is the help path");
// })

// // if the path or page is not find ( not present in above path then waht) then we can print our err message by ussing ( * )
// app.get("*",(req,res)=>
// {
//     res.send("Page is not found ");
// })

/*************************************************** */
// Q: we are searching many thing in google like ( instagram mr_tejas5501 ) so for every search we can not crete different app.get fucntion
// Note: 
//  1: we create the username for that with the help of " : "
// app.get("/:username",(req,res)=>
// {
//     // console.log(req.params); // which is show with request which type of parameter is display or show ( {username:'help'})
//     let {username,Id}=req.params;
//     res.send(`This is the @${username}`);

// })

/*************************************************** */
// Q: If query string is there then we can send like that

app.get("/search",(req,res)=>
{
    // console.log(req);
    // console.log(req.query);
    let {q}=req.query;
    if(!q)
        {
            res.send("<h1>Nothing search</h1>");
        }
    res.send(`This are the search result :${q}`);
})

// searc = http://localhost:8080/search?q=apple

