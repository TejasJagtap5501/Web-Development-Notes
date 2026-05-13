// We create the model for chats 
// Note:
// 1:We have to require the mongoose 
// 2:Define the Schema for the database 
// Schema:id ,from , to  ,created_at ( message time )

const mongoose=require("mongoose");

const chatSchema=new mongoose.Schema({
    from:    // Sender 
    {
        type:String,
        required:true
    },
    to:     // Msg Receiver 
    {
        type:String,
        required:true
    },
    created_at:
    {
        type:Date,
        required:true
    },
    msg:
    {
        type:String,
        maxLength:50
    }
});

const Chat =mongoose.model("Chat",chatSchema);

module.exports=Chat;   // WE use export 





