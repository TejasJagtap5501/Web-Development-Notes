const mongoose=require("mongoose");
const Chat=require("./models/chat.js"); 

main()
.then((res)=>
{
    console.log("Successfully run ");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');
}

let manyChat=[
    {
        from:"A",
        to:"B",
        created_at:new Date(),
        msg:"This is A"
    },
    {
        from:"C",
        to:"D",
        created_at:new Date(),
        msg:"This is C"
    },
    {
        from:"E",
        to:"F",
        created_at:new Date(),
        msg:"This is E"
    }
]

Chat.insertMany(manyChat);