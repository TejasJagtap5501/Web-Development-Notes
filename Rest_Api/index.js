const express=require("express");
const app=express();
const path=require("path");
const port = 8080;
const { v4: uuidv4 } = require("uuid");  // uuid ( need to require first then we can use unction like uuidv4() )
const methodOverride=require('method-override');

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views")); 
app.use(express.static(path.join(__dirname,"public")));  // use for css file connect 
app.use(express.urlencoded({extended:true}));
app.use(methodOverride('_method'));

// uuidv4(); // ⇨ '9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d'// we are not use here 

/********************************************************************** */
// Implement GET/POST
// in GET request we send the path as /POST 
// we Make quara page where we add some post titile means Name and post information withe the help of get request;

// 1: create the Array object and store the info 

let Posts= //we use let because we change the info in arr ( update , delete etc )
[
    {
        id:uuidv4(),
        userName:"Tejas",
        content:"Sucessful person in the village"
    },
    {
        id:uuidv4(),
        userName:"Aditya",
        content:"Get bad job"
    },
    {
        id:uuidv4(),
        userName:"Rushikesh",
        content:"Most dirty boy in family"
    },
    {
        id:uuidv4(),
        userName:"Ravindra",
        content:"Become the best father"
    }
];

app.get("/Posts",(req,res)=>
{
    res.render("index.ejs",{Posts});
})

app.get("/Posts/new",(req,res)=>
{
    res.render("new.ejs");
})

app.post("/Posts",(req,res)=>
{
    let {userName, content}=req.body;
    // console.log(req.body);
    let id=uuidv4();
    Posts.push({userName,content,id});
    // res.send("Add Sucessfully ");
    res.redirect("/Posts");
})
app.get("/Posts/:id",(req,res)=>
{
    let {id}=req.params;
    let post=Posts.find((p)=>id===p.id);
    res.render("show.ejs",{post});
})

app.get("/Posts/:id/edit",(req,res)=>
{
    let {id}=req.params;
    let post=Posts.find((p)=>id===p.id);
    res.render("edit.ejs",{post});
})
app.patch("/Posts/:id",(req,res)=>
{
    let {id}=req.params;
    let post=Posts.find((p)=>id===p.id);
    let newContent=req.body.content;
    post.content=newContent;
    res.redirect("/Posts");
})

app.delete("/Posts/:id",(req,res)=>
{
    let {id}=req.params;
    Posts=Posts.filter((p)=>id!==p.id);
    res.redirect("/Posts");

})

app.listen(port,(req,res)=>
{
    console.log("The port number is 8080");
})