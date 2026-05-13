// Steps : 
// 1:Enter : mongosh  ( To enter in the mongo shell )
// mongo shell : where we can make changes in the database 

// 2: press ctrl + L ( clear every thing in the terminal )

// 3: help ( Show all operation )

// 4: show dbs ( show all database ) 
// Note: Already 3 data base is created ( admin ,config , local )

// 5: quit or exit ( If you want go to the terminal ) 

// 6: Mongo shell internally contain java script ( 1+1 = 2 we get the ans in the mongosh )
// Note: we can use anouther property like 
// a: toUppercase()  : "tejas".toUpperCase() 
// b:toLowercase() 

// 7: test ( we are on tempary database test )
// Note: 
// a:use dataBaseName;
// b:Ex: use Tejas 
// c:if use ( show dbs ) then still only 3 database is show and if you exit the mongosh then ( Tejas ) database is delete ( its temparary )
// d:When you insert the value then this is add to the database 

// 8:db ( this command show the presesnt database )

// /************************************************************************************** */
// Insersion of data 
//  BSON data ( Binary JSON )
// We have two format for data 

// 1: JSON 
// a: Text base data ( key:value data is present ) when we store the data in file the data is store in text base 
// b:Space inefficient ( text base data require large space ) which is solve by BSON format 
// c: less data type is present 
// d:JSON data can read machine and human 

// 2:BSON 
// a:Its a binary JSON 
// b: BSON have more data types 
// c: BSON data can read only machine
// NOte: We send data in the form of JSON but mongo db store data in the form of BSON  

/*************************************************************************************** */
// Collection 

// Ducument: MongoDB store data in the form of documents ( BSON Docs )
// Ex: 
// {
//     Name:"Tejas",
//     Age:19,
//     Status:"D",
//     Groups:["politics","news"]
// }   This is the konwn as the documents and 

// Collection : MongoDB store documents in the collection ( multiple documets combine togetger know collection ) 

// In Sql table is present inside the database and in mongodb Document is present

/************************************************************************************ */

// test> use college  // Create a database 
// switched to db college  // WE switch from test to college database 
// college> db.student.insertOne({Name:"Tejas",Marks:90,Div:"A"})   we create One collections and insert a one document
// {
//   acknowledged: true,
//   insertedId: ObjectId('69cd293f1398bc6656cebea4')    // This is the id which is assign by mongodb for every document
// }

// # if we want to see the data inside the student collection then use find() method
// Command: ( db.collection.find()   )
// EX: 
// college> db.student.find()
// [
//   {
//     _id: ObjectId('69cd293f1398bc6656cebea4'),
//     Name: 'Tejas',
//     Marks: 90,
//     Div: 'A'
//   }
// ]
// Note: The data is present in the array object 

/*********************************************************************** */

// In Mongodb Waht we can do ?
// 1:In Sql we insert data as per the column name but in mongo db we can insert any additional key
// 2:We can remove the key 
// 3: We can Store diff key in anouther document insted of follow the same sequence 

EX: 
// college> db.student.insertOne({Name:"Tejas",City:"Pune",Div:"A"})
// {
//   acknowledged: true,
//   insertedId: ObjectId('69cd2b6f1398bc6656cebea5')
// }
// college> db.student.find()
// [
//   {
//     _id: ObjectId('69cd293f1398bc6656cebea4'),
//     Name: 'Tejas',
//     Marks: 90,
//     Div: 'A'
//   },
//   {
//     _id: ObjectId('69cd2b6f1398bc6656cebea5'),
//     Name: 'Tejas',
//     City: 'Pune',
//     Div: 'A'
//   }
// ]
// Note: WE can store diff key value pair in documets 
// 2:When you store data inside the collection then only connection create 
/********************************************************************************** */
// Syntax: db.collection_name.inserMany([{document},{document}])
// Ex:
// college> db.student.insertMany([{Name:"Sarthak",City:"Pune",Div:"A"},{Name:"Bharat",City:"Sambhajinagar",Div:"B"}])
// {
//   acknowledged: true,
//   insertedIds: {
//     '0': ObjectId('69cd50fd1398bc6656cebea6'),
//     '1': ObjectId('69cd50fd1398bc6656cebea7')
//   }
// }

/************************************************************************** */
// #Read
// Syntax:db.collection.find({key:Pair}) // find all value ( print in the form of array object  or written a cursor )
// Syntax:db.collection.findOne({key:Pair}) // find one value  ( print only document )


// college> db.student.findOne({Name:"Tejas"})
// {
//   _id: ObjectId('69cd293f1398bc6656cebea4'),
//   Name: 'Tejas',
//   Marks: 90,
//   Div: 'A'
// }
/********************************************************************** */

// (a) Comparison Operators
// Used for comparing values:
// $eq → equal
// $ne → not equal
// $gt → greater than
// $gte → greater than equal
// $lt → less than
// $lte → less than equal

EX: 
college> use Tej
switched to db Tej
Tej> db.Stu.insertMany([{Name:"Tejas",Marks:90,City:"Pune"},{Name:"Sarthak",Marks:95,City:"Bharamati"},{Name:"Bharat",Marks:80,City:"Sambhajinagar"},{Name:"Ruti",Marks:60,City:"Satara"}])
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('69cfc6c34fc30d25e9cebea6'),
    '1': ObjectId('69cfc6c34fc30d25e9cebea7'),
    '2': ObjectId('69cfc6c34fc30d25e9cebea8'),
    '3': ObjectId('69cfc6c34fc30d25e9cebea9')
  }
}
Tej> db.Stu.find()
[
  {
    _id: ObjectId('69cfc6c34fc30d25e9cebea6'),
    Name: 'Tejas',
    Marks: 90,
    City: 'Pune'
  },
  {
    _id: ObjectId('69cfc6c34fc30d25e9cebea7'),
    Name: 'Sarthak',
    Marks: 95,
    City: 'Bharamati'
  },
  {
    _id: ObjectId('69cfc6c34fc30d25e9cebea8'),
    Name: 'Bharat',
    Marks: 80,
    City: 'Sambhajinagar'
  },
  {
    _id: ObjectId('69cfc6c34fc30d25e9cebea9'),
    Name: 'Ruti',
    Marks: 60,
    City: 'Satara'
  }
]
Tej> db.Stu.find({Marks:{$gt:75}})
[
  {
    _id: ObjectId('69cfc6c34fc30d25e9cebea6'),
    Name: 'Tejas',
    Marks: 90,
    City: 'Pune'
  },
  {
    _id: ObjectId('69cfc6c34fc30d25e9cebea7'),
    Name: 'Sarthak',
    Marks: 95,
    City: 'Bharamati'
  },
  {
    _id: ObjectId('69cfc6c34fc30d25e9cebea8'),
    Name: 'Bharat',
    Marks: 80,
    City: 'Sambhajinagar'
  }
]
Tej> db.Stu.find({Marks:{$gt:90}})
[
  {
    _id: ObjectId('69cfc6c34fc30d25e9cebea7'),
    Name: 'Sarthak',
    Marks: 95,
    City: 'Bharamati'
  }
]
Tej> db.Stu.find({Marks:{$gte:90}})
[
  {
    _id: ObjectId('69cfc6c34fc30d25e9cebea6'),
    Name: 'Tejas',
    Marks: 90,
    City: 'Pune'
  },
  {
    _id: ObjectId('69cfc6c34fc30d25e9cebea7'),
    Name: 'Sarthak',
    Marks: 95,
    City: 'Bharamati'
  }
]
Tej> db.Stu.find({Name:{$ne:"Tejas"}})
[
  {
    _id: ObjectId('69cfc6c34fc30d25e9cebea7'),
    Name: 'Sarthak',
    Marks: 95,
    City: 'Bharamati'
  },
  {
    _id: ObjectId('69cfc6c34fc30d25e9cebea8'),
    Name: 'Bharat',
    Marks: 80,
    City: 'Sambhajinagar'
  },
  {
    _id: ObjectId('69cfc6c34fc30d25e9cebea9'),
    Name: 'Ruti',
    Marks: 60,
    City: 'Satara'
  }
]

/*************************************************** */

Tej> db.Stu.find({$or:[{Marks:{$gte:88}},{City:"Pune"}]})
[
  {
    _id: ObjectId('69cfc6c34fc30d25e9cebea6'),
    Name: 'Tejas',
    Marks: 90,
    City: 'Pune'
  },
  {
    _id: ObjectId('69cfc6c34fc30d25e9cebea7'),
    Name: 'Sarthak',
    Marks: 95,
    City: 'Bharamati'
  },
  {
    _id: ObjectId('69cfc98f4fc30d25e9cebeaa'),
    Name: 'Manoj',
    Marks: 88,
    City: 'Pune'
  },
  {
    _id: ObjectId('69cfc98f4fc30d25e9cebeab'),
    Name: 'Nikhil',
    Marks: 70,
    City: 'Pune'
  }
]
Tej> db.Stu.find({$and:[{Marks:{$gte:88}},{City:"Pune"}]})
[
  {
    _id: ObjectId('69cfc6c34fc30d25e9cebea6'),
    Name: 'Tejas',
    Marks: 90,
    City: 'Pune'
  },
  {
    _id: ObjectId('69cfc98f4fc30d25e9cebeaa'),
    Name: 'Manoj',
    Marks: 88,
    City: 'Pune'
  }
]

// (b) Logical Operators
// Used to combine conditions:
// $and → all conditions must be true
// $or → any condition true
// $not → negates condition
// $nor → none should match


// (c) Element Operators
// Check field existence/type:
// $exists → field exists or not
// $type → check data type

/******************************************************************* */

// Update Operators : 
// Note: When we do update the id is not change just update the data 

// db.collection.updateOne({condition},{$set:{new  value }}) // Syntax 

// Tej> db.Stu.updateOne({Name:"Ruti"},{$set:{Name:"Rutuja",Marks:98}})
// {
//   acknowledged: true,
//   insertedId: null,
//   matchedCount: 1,
//   modifiedCount: 1,
//   upsertedCount: 0
// }


// 🔹 1. Update One Document
// db.collection_name.updateOne(
//   { condition },        // filter
//   { $set: { field: value } }
// )
// ✅ Example:
// db.Stu.updateOne(
//   { Name: "Tejas" },
//   { $set: { Marks: 95 } }
// )
// 👉 Updates only first matching document

// 🔹 2. Update Multiple Documents
// db.collection_name.updateMany(
//   { condition },
//   { $set: { field: value } }
// )
// ✅ Example:
// db.Stu.updateMany(
//   { City: "Pune" },
//   { $set: { City: "Mumbai" } }
// )
// 👉 Updates all matching documents

// 🔹 3. Replace Entire Document
// db.collection_name.replaceOne(
//   { condition },
//   { new_document }
// )
// ⚠️ Example:
// db.Stu.replaceOne(
//   { Name: "Tejas" },
//   { Name: "Tejas", Marks: 100, City: "Delhi" }

/****************************************************** */
// Increment the value 
// db.collection_name.updateOne(
//   { condition },
//   { $inc: { field: value } }
// )
// Ex:
// db.Stu.updateOne(
//   { Name: "Tejas" },
//   { $inc: { Marks: 5 } }
// )



// Decrement the value 
// db.collection_name.updateOne(
//   { condition },
//   { $inc: { field: -value } }
// )
// Ex:
// db.Stu.updateOne(
//   { Name: "Tejas" },
//   { $inc: { Marks: -5 } }
// )


// /******************************************************************************** */
// Nesting in MongoDB

// 📌 Nesting in MongoDB (Notes)
// 🔹 What is Nesting: Nesting means storing one document inside another document
// Instead of flat data, you keep related data grouped together.
// /*+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++*/
// #Data Add 
//  db.Stu.insertOne({Name:"Aryan",College:"MIT",Subject:{Math:40,Eng:50,Marathi:80,Sci:45}})
// {
//   acknowledged: true,
//   insertedId: ObjectId('69d37bcdc4de3837a6cebea4')
// }

// How data show
// {
//     _id: ObjectId('69d37bcdc4de3837a6cebea4'),
//     Name: 'Aryan',
//     College: 'MIT',
//     Subject: { Math: 40, Eng: 50, Marathi: 80, Sci: 45 }
// }

// Tej> db.Stu.find({"Subject.Math":40})   // WE can access the data in double quotes 
// // /++++++++++++++++++++++++++++++++++++++++++++++++++++

// 🔹 Example Document (Nested)
// {
//   Name: "Tejas",
//   Marks: 90,
//   Address: {
//     City: "Pune",
//     State: "Maharashtra"
//   }
// }

// 👉 Address is a nested object
// 🔹 1. Query Nested Fields
// Use dot notation
// db.Stu.find({ "Address.City": "Pune" })

// 👉 Access field inside object
// 🔹 2. Update Nested Fields
// db.Stu.updateOne(
//   { Name: "Tejas" },
//   { $set: { "Address.City": "Mumbai" } }
// )


// 🔹 3. Nested Array Example
// {
//   Name: "Tejas",
//   Subjects: [
//     { name: "Math", marks: 90 },
//     { name: "Science", marks: 85 }
//   ]
// }

// 👉 Array of nested objects

// 🔹 4. Query Inside Nested Array
// db.Stu.find({ "Subjects.name": "Math" })


// 🔹 5. Update Inside Nested Array
// db.Stu.updateOne(
//   { "Subjects.name": "Math" },
//   { $set: { "Subjects.$.marks": 95 } }
// )

// 👉 $ → updates first matching element

// 🔹 6. Deep Nesting Example
// {
//   Name: "Tejas",
//   Address: {
//     City: "Pune",
//     Location: {
//       Area: "Shivaji Nagar",
//       Pin: 411005
//     }
//   }
// }
// Query:
// db.Stu.find({ "Address.Location.Area": "Shivaji Nagar" })

// /********************************************************************************** */

// 📌 Delete in MongoDB (Notes)
// 🔹 1. Delete One Document
// db.collection_name.deleteOne({ condition })
// ✅ Example:
// db.Stu.deleteOne({ Name: "Tejas" })

// 👉 Deletes first matching document only

// 🔹 2. Delete Multiple Documents
// db.collection_name.deleteMany({ condition })
// ✅ Example:
// db.Stu.deleteMany({ City: "Pune" })

// 👉 Deletes all documents matching condition

// 🔹 3. Delete ALL Documents (Danger ⚠️)
// db.Stu.deleteMany({})

// 👉 Empty filter = matches everything → deletes entire collection data

// 🔹 4. Drop Entire Collection
// db.Stu.drop()

// 👉 Deletes:

// All documents ❌
// Collection itself ❌

// 🔹 5. Delete with Condition
// db.Stu.deleteMany({ Marks: { $lt: 40 } })

// 👉 Deletes students who failed



/******************************************************************************************************* */
/******************************************************************************************************* */
/******************************************************************************************************* */





// MongoDB part 2 

// Mongoose : The library that create the connection between mongodb and node javascript runtime envirment 
// :Its and ODM ( Object data modeling ) library 
// Steps for connnection between mongo and express 
// Step 1 : Mongose official web :mongoosejs.com 
// Step 2 : Require and connect with the help of this command ( we get this on ODM website )
// const mongoose = require('mongoose');  // This require the mongoose 
// mongoose.connect('mongodb://127.0.0.1:27017/test');  // This is connect the mongoose  
// 127.0.0.1: Local host 
// 27017 : Port number 
// /test : its a database name ( Which database you want to connect )

// Step3: When you run the code ( node index.js ) in terminal continue run no output then press Ctrl+C to exit 
// Reason: MongoDB is wait for the promise 
// 2: its require there own time to connect or perform the query operation ( its an asyncronous )


// Step 4 :Go to the website mongoosejs.com -> read the docs -> Quick Start ( left side ) ->Connection Code is the at start 

/***************************************************************************************** */

// Topic : Schema 
// IN SQl : Schema is the set of rules like in table ( data types , constrain etc )
// IN MongoDB : Schema define the shape of the documents within that collection ( Give the shape to the document )
// Use : WE use mongoose.Schema({ Schema }) method for that 
// Syntax: WE create the blue print for the document 
// const userSchema = new mongoose.Schema({
//     name:String,
//     email:String,
//     age:Number
// });
// Note: Use when only data type is constraint 

/*+++++++++++++++++++++++++++++++++++++++++++++++++++++++*/ 

// More profection or many contrains is use then use 

const bookScheme = new mongoose.Schema({
  name:{
    type:String,
    required:true,
    maxLength:20        //  Title of the book is maximum 20 
  },
  price:
  {
    type:Number,
    // min:20 
    min:[20,"Price is too low for seeling "]  // This error will occur if the price is lower than 20 ( custom error )

  },
  email:
  {
    type:String
  },
  age:
  {
    type:String
  },
  discount:
  {
    type:Number,
    default:0           // By default discount is 0 
  },
  catogary:
  {
    type:String,
    enum:["fiction","non-fiction"]    // This mean when we enter the catogary then its should be fictoin or non-fiction any other string is not accept 
  },
  helper:[String]   // you can store multiple data in the form of string like in DB ( helper:["Tejas","Sarthak","Harshad"])

});

// Note:This rule are follow at the time of insertion the data when we update somthing this rule not work we can set any different value without follow rule 
// 2:But schema should follow rules at a time of update then use ( runValidators:true ) inside the update 


/************************************************************************************* */

// #Models: When we create a blue print of collection the main question is that how we can create the Document inside the collection so that why we use models 
// 2: its use to create document have a syntax ( we need to learn )

// const User = mongoose.model("User", userSchema ); 
// const User : its a model class
// "User": its a collection name ( Note : model and collection name should be same and first letter should be capital )




/************************************************************************** */
// How to set a day and date ;
// 1:We use : new Date() function and its print like 
// * Fri Apr 10 2026 16:34:28 GMT+0530 (India Standard Time)
// <p><%=ch.created_at.toString().split(" ")[4]%></p>  output:16:34:28
// <p><%=ch.created_at.toString().split(" ").slice(0,4).join(" ")%></p>  output:Fri Apr 10 2026
// 1:toString= convert it into String
// 2:split(" ")=split the data on the basis of space 
// 3:join(" ") = join the data add space between them 