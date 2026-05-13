const mongoose = require('mongoose');
// mongoose.connect('mongodb://127.0.0.1:27017/test');   // We are not use it like this 
// We create the connection with the help of mongose this is the syntax for check the connection ( get it from website )
// # Now we can perform out CURD operation 
main()
.then(()=>    // In syntax .then function is not present we create this by own ( always check connection is create or not )
{
    console.log("Connection Sucessful");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');
}

const userSchema = new mongoose.Schema({
    name:String,
    email:String,
    age:Number
});



/*********************************************************************** */

// #Models: When we create a blue print of collection the main question is that how we can create the Document inside the collection so that why we use models 
// 2: its use to create document have a syntax ( we need to learn )

// const User = mongoose.model("User", userSchema ); 
// const User : its a model class
// "User": its a collection name ( Note : model and collection name should be same and first letter should be capital )
// Note: if you give name to the Collection like singular its convert to the plural 
// Ex: 
// 1:User => users 
// 2:Employee => employees

const User = mongoose.model("User",userSchema);

// /***************************************************************************** */
// # Inserting 
// How to insert a data in the collection :
// Note: 
// 1: Model is class we create a collection 
// 2:For class We have to create an object 
// 3: like that  

// let user1=new User({
//     name:"Tejas",
//     email:"tejasjagtap5501@gmail.com",
//     age:20,
// });


// let user2=new User({
//     name:"Sarthak",
//     email:"sarthakjagtap5501@gmail.com",
//     age:22,
// });

// 4:After create document if we run the code still its not insert into collection but cut its store in the memory 
// We can check it :
// Steps: 
// 1:In terminal ( node ) // We enter in the node 
// 2:.load index.js ( )  // We load the index.js in the node 
// 3: our instance or object name like  ( user1 ) we see the user 1 data 
// 4: Note: Automatic assign the primary key to that document 

// 5:use Save Method to save data in data base ( its return a promise )


// user1.save();
// user2.save()                            // Just show the result in the terminal 
// .then((res)=>{console.log(res)})
// .catch((err)=>
// {
//     console.log(err);
// });


/******************************************************************** */

// Inser Many data at a time :
// Note: No need to use save method 

User.insertMany([
    {
        name:"Rutuja",
        email:"rutuja@123",
        age:20,
    },
    {
        name:"Atharva",
        email:"atharva@123",
        age:25
    },
    {
        name:"Sneha",
        email:"sneha@123",
        age:29,
    },
]).then((res)=>
{
    console.log(res);
})

/************************************************************* */
// Note:Mongoosh uses operation buffering 
// When you create a connection we are not write the insert or create models query inside the .then function ( at time of connection create ) 
// because mongoDB give a permision beforre connection create you can write your query dont wait for connection creation 

/************************************************************* */
// Find Method 

// modelname.find({condition if require}).then().catch()   // Syntax for find or show data 

// User.find({age:{$gte:28}}).then(res=>{console.log(res)}).catch(err=>console.log(err));


// # we can search on the basis of id 

User.find({_id:"69d480ffe97d91a99cf4ede1"})   // use _id:" user ID "
.then(res=>console.log(res))
.catch(err=>console.log(err))

/**************OR***************** */
// # With the help of findById
// Note:we get the id in terminal 

User.findById("69d480ffe97d91a99cf4ede1") 
.then(res=>console.log(res))
.catch(err=>console.log(err))


/*************************************************************************************** */
// #Update 

// WE use methods like  
// 1: User.updateOne({})
// 2:User.updateMany({})
// 3:User.findOneAndUpdate() // insted of print the metadata in the terminal its print the actual data before update show updated data in the comp terminal 
// 4:User.findByIdAndUpdate()
/*++++++++++++++++++++++++++++++++++++++++++++++*

// User.updateOne({name:"Rutuja"},{name:"Tanvi"})
// .then(res=>console.log(res))
// .catch(err=>console.log(err))

/*+++++++++++++++++++++++++++++++++++++*/


/*++++++++++++++++++++++++++++++++++++++++++++++*/

// User.findOneAndUpdate({name:"Tejas"},{name:"Harshad",age:50})
// .then(res=>{console.log(res)})
// .catch(err=>{console.log(err)})  // Print before update data 

/********************OR **************** */
// If we want the updated data in the vs terminal then just add { new:true } its default false we have to convert in true 
// User.findByIdAndUpdate("69d480ffe97d91a99cf4ede1",{name:"Namrata", age:60},{new:true})
// .then(res=>{console.log(res)})
// .catch(err=>{console.log(err)});


/***************************************************************************************** */

// #Delete 
// 1:User.deleteOne()
// 2:User.deleteMany()
// 3:User.findOneAndDelete()
// 4:User.findByIdAndDelete()

// User.deleteOne({Name:"Rutuja"})
// .then(res=>{console.log(res)})
// .catch(err=>{console.log(err)})

// # deleteMany 

// User.deleteMany({name:"Rutuja"})
// .then(res=>{console.log(res)})
// .catch(err=>{console.log(err)})

User.findOneAndDelete({name:"Namrata"})
.then(res=>{console.log(res)})
.catch(res=>{console.log(err)})

