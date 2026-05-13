// Template 

// EJS ( Embedded Javascript Templates)
// * Its a simple templeting language that lets you generate HTML language with plain Javascript
// # Its is a very popular tool 
// # with the help of EJS we can create a HTML Language and write a javascript language 
const express=require("express");
const app=express();
const path=require("path");  // This is the package like express for understand the location of view folder 
let port=8080;
// Note:
// 1: ejs also package like express but we are not require ejs because when we call express() function ejs also internal access ejs
// 2:app.set ( use for set something here we set view engine to ejs)
// 3: view = template 
// 4: res.send ( we can send array , string ,html , obj , boolean etc)
// 5:res.render ( we send html code in the forms of ejs file ( home.ejs))

// 6:Create new dir or folder  inside the EJS and in that folder create ejs file like( home.ejs)
// 7: Basics
// a:intall package( npm init -y)
// b:install express ( npm i express)
// c:install ejs ( npm i ejs)
// d:install nodemon( npm i nodemon )

// 8: we can download EJS language support extension 


app.set("view engine", "ejs");
app.set("views",path.join(__dirname,"/views")); // if you are in Documents still want to run index.js from EJS so this like help you
// Note: path.join ( its a function for join the two path )
// 2:__dirname( which show index.js from EJS ( its show the view path like ( Express Js -> EJS -> views)))
// 3:views ( show the folder name contain html code )

app.get("/",(req,res)=>
{
    res.render("home.ejs");  // we can run code if remove .ejs also 
})

app.get("/apple",(req,res)=>
{
    res.send("This is the apple response");
})

app.listen(port,()=>
{
    console.log("The request listen");
})

/*************************************************************************** */
// Interpolation syntax 
// # we make our HTML dynamic( At runtime we change out information) with the help of EJS 
// 2: visit ejs.co 

app.get("/roll",(req,res)=>
{
    let random=Math.ceil(Math.random()*6);
    res.render("roll.ejs",{random})  // here we create a object ( key value pair ( key=random and pair=random) both are same wo write one time)
    
})

/************************************************************* */

// EJS template for instagram 

app.get("/ig/:username",(req,res)=> //(:username = not fix depends on input)
{
    let arrs=["Tejas","Sarthak","Harshad","Atharva"];   // Create the arr instagram follwer
    let {username}=req.params;
    res.render("instagram.ejs",{username,arrs});  // The object is send in the curly bracis ( { })

})

app.get("/igm/:username",(req,res)=>
{
    const instagram=require("./data.json");
    const {username}=req.params;
    let data=instagram[username];
    res.render("insta.ejs",{data});
 

})

/******************************************************************** */
// Includes : Most part in html is same ( head part )
// Steps : 
// 1: Make new folder in EJS and make file_name.ejs includes
// 2: copy the head portion in the includes file_name.ejs
// 3: in main code just write
// <%-include("include/file_name")%>
// 4: we can use for header and footer 

