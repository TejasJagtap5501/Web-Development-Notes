const { faker } = require('@faker-js/faker');   // just run the fake file (just like figlet )
const mysql=require('mysql2');    
const express=require("express");
const app=express();
const path=require("path");
const methodOverride = require("method-override");


app.use(methodOverride("_method"));
app.use(express.urlencoded({extended:true}));

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

// Create the connection to the database 
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'Tejas',   // Write your database name 
  password:"123456789"
});


// Make the changes in the database ( simple query )
// q="Show tables";
// q="insert into user values( ?,?,?,?)"; // for single record insert 
// qs="insert into user values ?";  // For multiple record inserted
// let users=[   // Create a nested array for multiple data and ? is the placeholder ( if we dont know the value we use question mark)
//     ["2","Tejasb","tejasjagtap@gmail.comb","1234"],
//     ["3","Tejasc","tejasjagtap@gmail.comc","123"],
//     ["4","Tejasd","tejasjagtap@gmail.comd","12"],
// ]; 




// try{
//     connection.query(qs,[users],(err,result)=>
//     {
//         if (err) throw err;
//         console.log(result);   // Result is in array form 
//         // console.log(result.length);
//         // console.log(result[0]);
//         // console.log(result[1]);
//     });
// }catch (err)
// {
//     console.log(err);
// }
// connection.end(); // Use for end the connection ( If not written then we dont get the new line )

/**************************************************************************************/ 
// Note :This is anouther way to use sql command 
// After run in terminal it may be show err :
// 1: Create new terminal and write 
// a:cd "C:\Program Files\MySQL\MySQL Server 8.0\bin"
// then : .\mysql.exe -u root -p
// 2: password : 123456789
// 3: for exit print ( quit )
  
// /****************************************************** */
/********************************************************* */

// add data in bulk ( eg add 100 user data at a time )
// Steps: 
// 1:Convert the return in array from ( curly braces )
// 2: IN key value pair remove the key 
// 3:Comment out other part 

let getRandomUser= ()=>{
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
  ];
}
qs="insert into user values ?";

let data=[];  // create empty array
for( let i=0;i<100;i++)    // the getRandomUser create random data 
{
    // console.log(getRandomUser());  // just print the random 100 data
    data.push(getRandomUser());
}

// console.log(getRandomUser());  // print single random data 


// try{
//     connection.query(qs,[data],(err,result)=>
//     {
//         if (err) throw err;
//         console.log(result);   // Result is in array form 
//         // console.log(result.length);
//         // console.log(result[0]);
//         // console.log(result[1]);
//     });
// }catch (err)
// { 
//     console.log(err);
// }
// connection.end(); // Use for end the connection ( If not written then we dont get the new line )

/******************************************************************** */
// We create a home route 
// 1:WE create a database ( tejas ) and table ( user ) we insert more than 100 user data 
// 2:Now we count the number of user in database 

// app.get("/",(req,res)=>
// {
//   let q="Select count(*) from user";  // Make a query 
//   try{  
//     connection.query(q,(err,result)=> 
//     {
//       if (err) throw err;
//       // console.log(result); // output we get array object ( [ { 'count(*)': 104 } ] )
//       // console.log(result[0]);  // Get only object not array object (  { 'count(*)': 104 } )
//       console.log(result[0]["count(*)"]);  // we Get only number ( 104 as an output) 
//       // Note: We can access the object by ( . ) method or ["object name "]
//       res.send(result[0]);
//     });
//   }catch(err)
//   {
//     console.log(err);
//     res.send("The error is in database ");
//   }
// });





/************************************************************************ */

// Create the home page and in that home page we can see the number of user present 

app.get("/",(req,res)=>
{
  try
  {
    let q="Select count(*) from user";
    connection.query(q,(err,result)=>
  {  
    let count=result[0]["count(*)"];
    res.render("home.ejs",{count});
  });
  }catch(err){
    console.log(err);
    res.send("The error in a database ");
  }
});

/***************************************************************************** */


app.get("/users",(req,res)=>
{
  try{
    let q = "select * from user";
    connection.query(q,(err,request)=>
    {
      res.render("route.ejs",{request});
    });
  }catch(err)
  {
    res.send("The problem in DB");
  }
})

app.listen("8080",()=>
{
  console.log("The port number is 8080");

});

/******************************************************** */
// We want to edit the user name now after click the button we enter in anouther ejs file 


app.get("/user/:id/edit",(req,res)=>
{
  let {id}=req.params;
  try{
    let q=`Select * from user where id='${id}'`;  // Use single quote bez in backtic we get value but we want string  ( we click in edit form we get id )
    connection.query(q,(err,request)=>
    {
      if (err) throw err;
      console.log(request);    // Print the result and you cant direct access the with the help of table name ( user.id ) 
      let user=request[0];  // We take 0 index data and store in user 
      res.render("edit.ejs",{user});   // The request data is in array form and your cant send direct in render first conver it in object 
    });
  }catch{
    res.send("Error in Data base ");
  }
})


/******************************************************************* */
// When we click on the edit button then we have to edit the data 

app.patch("/user/:id",(req,res)=>
{
  let {id}=req.params;
  let {password:newPass , username:newUser}=req.body;
  try{
    
    let q=`Select * from user where id='${id}'`;  // Use single quote bez in backtic we get value but we want string  ( we click in edit form we get id )
    connection.query(q,(err,request)=>
    {
      if (err) throw err;
      let user=request[0];  // We take 0 index data and store in user 
      if(newPass!=user.password)
      {
        res.send("Wrong pass");
      }else{
        let q2=`Update user set user_name='${newUser}' where id='${id}'`;
       
          connection.query(q2,(err,request)=>
          {
            if (err) throw err;
            res.redirect("/users");
          }); 
      }
     });
    }catch{
    res.send("Error in Data base ");
  }
});



