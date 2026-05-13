// Faker Package :
// 1: We are not write manually data 
// 2:data is create in huge amount 
// 3: in npm -> faker -> search( @faker-js/faker ) 
// 4:create the package json and install faker by ( npm i @faker-js/faker ) and create index.js file 
// 5: Scroll and in Usage copy the CJS below part till function 
//     a: remove the export and make it arrow function 
// 6:Only take Id, name ,email and password

/*************************************************************** */
// mysql2 package :

// 1:This is the package and which help to joing the server to the database ( To connnect node with my sql)
// Note: Create package json package first 
// Note : install it ( npm i mysql2)
// 2: in npm -> mysql2 -> scroll ( First Query )
// 3: Require the mysql in index.js and copy below (the create the connection in database ) 

/******************************************************************** */

// We can write SQL by various way 

// 1: MySql Workbench 
// 2: MySQL package = in node.js
// 3:CLI ( in terminal )
// /****************************** */
// 4:Using sql file 
// Steps:
// 1:create sql file inside the folder ( schema.sql)
// 2:Run this ( & "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -u root -p )
// 3:use database 
// 4:source file_name.sql; ( query is run )

/****************************************************************************** */
// Routing (REST API Basics)
// 🔹 What is Routing?
// Routing means:
// Mapping a URL + HTTP method → to a specific action in the backend.

// 🔹 REST API Concept
// REST uses different HTTP methods to perform operations on resources (like users).
// 📌 Routes Explained

// 1. GET /
// 👉 Purpose: Get total number of users in database
// Used for: Fetching basic info
// Output: Count of users

// 2. GET /user
// 👉 Purpose: Get all users
// Returns user data like:
// email,
// id,
// username

// 3. PATCH /user/:id
//  Purpose: Update a specific user
// :id → dynamic parameter
// Example:
// /user/101
// Use case:
// Edit username
// Update partial data (not full object)

// 4. POST /user
// 👉 Purpose: Create a new user
// Sends data to server
// Adds new entry in DB

// 5. DELETE /user/:id
// 👉 Purpose: Delete a user
// Example:
// /user/101
// Removes user from database
