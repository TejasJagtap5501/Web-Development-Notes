const mongoose = require('mongoose');
main()
.then(()=>    
{
    console.log("Connection Sucessful");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/Amazon');
}

const bookSchema = new mongoose.Schema({
  name:{
    type:String,
    required:true
  },
  auther:
  { 
    type:String
  },
  price:
  {
    type:String
  }
});

const Book  = mongoose.model("Book",bookSchema);  // When you create the model then its show the database name in dbs 

// mongoose.connection.dropDatabase()              // If you want to delete the database then use connection not the model 
//   .then(() => console.log("Database deleted"))
//   .catch(err => console.log(err));

const user1=new Book({
    name:"Harry Porter",
    auther:"Tejas",
    price:1000
});
user1.save()
.then(res=>{console.log(res)})
.catch(err=>{console.log(err)})