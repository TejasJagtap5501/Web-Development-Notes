// This folder is create for how mongo db connection is create and use in project 
// We Make the project Which is notmal chat like 
// 1:Show name 
// 2:Edit chat 
// 3:Delete chat 
// 3:Add chat etc 
// We create this with the help of Restful api 
const express=require("express");
const app =express();
const path=require("path");
const mongoose=require("mongoose");
const Chat=require("./models/chat.js");   // for use the model in the index.js file we have to reuqire first 
const methodOverride = require("method-override")
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));

const port = 8080;
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
// getting-started.js

main()
.then((res)=>
{
    console.log("Successfully run ");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

// Note: 
// As we know that we write schema in the index.js file but in big project we need multiple dataset and multiple connection in database 
// we cant write in index.js file we we create anouther folder for schema and create multiple model in new file 
// 2:We create new folder in Mongo3 and we create new models means new collection 

app.get("/",(req,res)=>
{
    res.send("This is the root ");
});


app.get("/chats",async (req,res)=>
{
    let chat=await Chat.find();   // Chat.find : its an asynchronous function and its return a promise 
    // Note:await is use only in async function so we need to make it async 
    console.log(chat);
    // res.send("Working ");
    res.render("index.ejs",{chat});
})

app.get("/chats/new",(req,res)=>
{
    res.render("new.ejs");
})

app.post("/chats",(req,res)=>
{
    let {to,from,msg}=req.body;
    let user1=new Chat({
        from:from,
        to:to,
        created_at:new Date(),
        msg:msg,
    });
    user1.save().then((res)=>{console.log("Save successfully")}).catch((err)=>{console.log(err)});
    res.redirect("/chats");
})

app.put("/chats/:id",async (req,res)=>
{
    let {id}=req.params;
    let {msg:newMsg}=req.body;   // there is nothing in newMsg so we rename msg to newMsg
    let newChat=await findByIdAndUpdate(id,{msg:newChat},{runValidators:true},{new:true});
    console.log(newChat);
    res.redirect("/chats");

})

app.get("/chats/:id/edit", async (req,res)=>
{
    let {id}=req.params;          // Find the dynamic id by params
    let chat=await Chat.findById(id);    //  find all infor about that id with the help of id 
    res.render("edit.ejs",{chat});
})



// let chat1=new Chat({
//     from:"Tejas",
//     to:"Om",
//     created_at:new Date(),    // new Date() : create random date 
//     msg:"I am the king "
// })
// chat1.save().then(res=>console.log(res));
app.listen(port,()=>
{
    console.log("This is the port 8080 ");
});

