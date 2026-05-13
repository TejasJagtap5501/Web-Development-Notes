const express=require("express");
const app=express();
const path=require("path");
const port=8080;

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/EJS"));
app.get("/",(req,res)=>
{
    res.send("Sumit is a king in a shelarwadi");
})

app.get("/search",(req,res)=>
{
    console.log(req);
    console.log(req.query);
    let {q}=req.query;
    res.send(`The search is @${q}`);
})

app.get("/roll",(req,res)=>
{
    let random=Math.ceil(Math.random()*6);
    res.render("roll.ejs",{random});
});

app.listen(port,()=>
{
    console.log(`The port number is ${8080}`);
})


