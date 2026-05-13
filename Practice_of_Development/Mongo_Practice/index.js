const express=require("express");
const app=express();
const path=require("path");
const Chat = require("./schema/list.js");
const mongoose = require('mongoose');

main()
.then((res)=>console.log("Mongoose run successfuly"))
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/chatbot');

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}


app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));


const port =8080;

app.listen(port,()=>
{
    console.log("The port run on 8080");
})