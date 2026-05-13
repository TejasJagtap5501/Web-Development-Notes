// 1.Shell:Suppos an ATM machine in this machine work with innersoftware so this is called as a Shell;
// 2. There is various type of shell is there 
// a: Bash : Popular Shell on Mac OS/Linux
// b: Z-Shell: Anouther Shell ( already present in the mac )

// 3. IN terminal above there is ( zsh) is there means it is a Z-shell

// 4. ~ ( tilde) This is at the last of terminal command line means ( its a home of cumputer ) all folder save in it

// Some Comands : 

// 1. git --version ( Which tell the version of git)

// 2. clear ( claer all data in the terminal)

// 3. ls ( which show the folder and directories)
// Note: 1. Directories ( Multiple folder is come in One folder )

// 4. pwd ( The path of working directories ( where we are right now ))

/******************************************************************************** */

// Navigation Command 

// 1. cd ( change directories)
// Note : we can enter in the folder 
// Syntax: cd forder_Name

// 2. cd .. ( For Back )
// Note :Space between cd & ..

// 3. cd folder_name/folder_name ( we can enter in Folder in folder at a time )

// 4. cd ../..  ( For move to main folder)
// Note : we can back number of steps just print ../ like that 

// 5. cd ~ ( Go direct in the root directories ( Main folder ))

// /******************************************************************************** */

// Meke Directories

// 1. mkdir ( Make new foder )
// Sysntax : mkdir folder_name 

// Note: At starting we are at home 
// Steps : 1. use cd command ( for enter in Main folder like Documents , Download etc )
// Note : we can't create the same folder name 

// 2. We can crete the folder by give path
// Ex : mkdir forlder_name/folder_name ( This is known as relative path)

/********************************************************************************* */

// Flags : It is a character that we pass with a command to modify there beheaviour 

// Some command to show Flags is : 

// Mam say Manual Command 
// EX  : man ls ( but not work in a computer )

// So use :
// ls --help

// Some Flags are :

// 1. ls -l ( Which show the extra information about the folder )

// Steps: Enter in folder by ( cd ) command

// /+++++++++++++++++++++++++++++++++++++++++++++++

// 2. ls -a (  It shows ALL files and folders, including hidden ones.

// 🔍 What are hidden files?

// Files/folders starting with a dot (.)

// Example:
// .git
// .env
// .bashrc

// Normal ls ❌ does NOT show them
// ls -a ✅ shows them   )


// 🧠 Special entries you’ll see
// When you run ls -a, you will also see:

// Symbol	Meaning
// .	Current directory
// ..	Parent directory

// /+++++++++++++++++++++++++++++++++++++++++++++++++++++ */

// 3. ls -l ( Shows files and folders in long (detailed) format. )


// 4. ls -la (Shows all (including hidden) files with details.)
// Hidden file = starting with (.) 


/***************************************************************************************************** */

// Touch Command 

// 1. touch file_name.type ( With mkdir we can create a folder but with touch command we can create a file )
// Ex : touch index.html

// Steps: first with cd command enter in the folder 
// EX :a. cd Music/abc
// b.touch index.html


/*************************************************************************************************** */

// Deleting file and folder 

// Note: Once you delete the file you cant recover it ( not present in the recycle bin )

// 1.Remove File 

// Syntax : rm file_name
// Note: weith (rm ) command we can only delete the file name not the folder 
// Note : if you want to delete multiple file at a time use : rm file_name file_name file_name ( space between files)

// 2.Remove the empty Folder 

// Syntax : rmdir folder_name ( delete only empty folder ( if one folder or file is present inside that folder it is not delete ))


// 3. Remove the foder even some file or folder is present inside it 

// Sysntx : rm -rf folder_name 
// learning Technique: remove forcefully 

// -rf meaning :
//     r: Recursively 
//     f: force Delete ( No need permision deleter forfully )
