// Node Js is javascript Runtime Evvirment 
// ( all to run outside the browser )

// 2: Is is used for server side programing 
// 3: It is not a language,library , framework

/***************************************************** */

// Check the version of Node 
// Command:
// 1: node 
// 2: node -v
// // 3. for exit ( .exit)
// 4. .help  (which show all basic command )
// 5. control+ D or 2 time contro+c ( for exit )

/******************************************************* */

// Some basic things :
// 1. node ( to enter in the node )
// Note:
//     a: when we enter in the node we can not perform terminal command ( ls, pwd,etc)
//     b: we can perform the javascript command ( console command)
// // 
// 2. node (REPL)
// R:Read
// E:Evaluate
// P:Print
// L:loop

/********************************************************* */

// We can run js file with the help of node 
// command : 
// 1:node file_name.js
// Note: we should be in that folder and runthe command in normal git command not enter in the node terminal

/************************************************************* */

// Process: This object provide information about ,and control over, the current node.js process & some function 
// # first enter in the node js 
// * for run something ( process.object_name)

// Ex: 
// 1. process.version ( show the version of node js )
// 2. process.release ( show release related info)
// 3. process.cwd();   ( current working directories means show real path of the folders)

// 4. process.argv; ( in demo file ( we create a for loop which take input and printe the output ))
// Note : in git normal terminal (command:node file_name.js input input input )

/************************************************************************* */

// suppose we create two file and in one file we give input and this input we can access in anouther js file 

// # module.exports=some_value (Input_file)

// # require() = with the help of require we can access the input 
// Syntax: 
// const value = require("./input_file_name");  // write with .js ( ex: ./try not ./try.js)
// console.log(value);

/**************************************************************************** */

// Installing Pacages 

// npm install package_name ( also use: npm i package_name)
// Note: create a new folder and then install
// 1:figlet ( its a basic package for print the name or someting)
// command: npm install figlet

// when you install the figlet you show 
// 1: node_modules = its contain every install dependency for your package
// Ex: in code we use api ( so if api not work so code also not work so code is depends on api )

// 2: package-lock.json = It records the exact version of every install dependancy ,include the sub dependancy and there version 

// # if we want to use the figlet then in same folder create ( index.js ) file 
// # when you use require(package_name) (Dont use ./package_name)

// 3 : if code is not run ( check : ls node_modules ) if figlet is not there then intall it  ( npm install figlet)

/******************************************************************************** */

// Package.json : This is store the metadata ( info about our project like Version,auther , licence etc )
// # when we create our own package we have to give out name, version , dependancies

// # when we upload our project on git hub only upload the package.json ther is no need of node module ( we can download it easyli )
//   Syntax : npm install ( for install the node module )

// # npm init ( with the help of this command with can create our own package )
// init = initialization 

/************************************************************************************** */

// import : which is help to access the input from other file and import in anouther file 

// # we are use either import or require ( only one first to last in the project )

// Steps : 
// 1: we need to export first 
// Syntax : export const pi=3.14;
// Note : Use export before datatype

// 2:use import in anouther file
// syntax: import {value to import} from "./file_name.js";
// Note: use .js with file name 

// 3: create json file ( npm init) and write one thing at last 
// // in json : "type":"module"

// Ex: export file ( try.js)
// import file ( demo.js)

// # Different between import and require

// 1 : import is new 
// 2 : we can select a spevific part but in require we select all variable 
// 3 