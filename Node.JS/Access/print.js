const info =require("../Fruits");
console.log(info);

// Note: 
// 1: when you access the file from one folder to anouther folder use 
// require("..//Folder_name")

// 2: when you access the file from one folder to file use 
// require(".//Folder_name")

// 3: index.js must be present in the access file 

// 4:in index.js we access all the file by require("") function and create array or Object 
// and make module.export and store the array or object name 