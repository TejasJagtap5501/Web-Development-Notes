const express=require("express");
const app=express();
const port=8080;

app.use(express.urlencoded({extended:true}));  // With the help of this line we can access the data from post request
app.use(express.json());  // Access the json data 

app.get("/resister",(req,res)=>
{
    let { user,pass}=req.query;
    res.send(`Welcome  and the user is ${user}`);
})

app.post("/resister",(req,res)=>
{
    // Note: in real we use post to store the data in the database
    // console.log(req.body);  // Which show the post data ( username and password)
    let { user,pass}=req.body;    // for post use body   
    res.send(`Welcome to  and the user is ${user} and the password is ${pass}`);
})

app.listen(port,()=>
{
    console.log(`Listen to port ${port}`);
})