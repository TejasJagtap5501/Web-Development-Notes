// ✅ What is Git?
// Git is a version control system.
// 👉 In simple words:

// Git helps developers track changes in their code and work safely without losing old work.
// 🧠 Why Git is used?

// When you write code:
// You change files many times
// You may make mistakes
// You may want to go back to an old version
// Multiple people may work on the same project
// 💡 Git solves all these problems.

/********************************************************** */

// If you want to see which content inside the folder 
// command : cat file_name

/************************************ */
// If you want to enter in a file and write something :
// Step:
// 1:vi file name
// 2:Press i ( for enter in insert mode )
// 3:Enter ( esc)
// 4:Then type 
// a::wq ( w:write/save and q:quit)
// 5:q! ( exit without save )

// Github : Website where we host repositories online

/************************************************************ */

// 📄 What is README.md?

// 👉 README.md = Project introduction file
// It tells:

// What your project is
// What it does
// How to use it
// Which technologies you used

// 🧠 Think of it as:

// “First page of your project”
// When someone opens your GitHub repo, README.md is the first thing they see.

// 🔤 Why the name README.md?
// README → “Read this first”
// .md → Markdown (simple formatting language)

// GitHub understands .md and displays it beautifully.

/********************************************************** */

// ⚙️ What is Git Configuration?
// 👉 Git configuration tells Git who you are.
// When you make a commit, Git saves:

// Your name
// Your email

// So everyone knows who made the change.

// ❓ Why configuration is IMPORTANT
// ❌ Without configuration → Git may not allow commits
// ✅ With configuration → Proper author info in GitHub


// 1️⃣ Set your name
// git config --global user.name "Your Name"

// 2️⃣ Set your email (VERY IMPORTANT)
// Use the same email as GitHub account
// git config --global user.email "youremail@gmail.com"

//  git config --global --list : ( use for see username & gmail)


/***************************************************************************** */

// Basics Commands 

// 1. Clone : Cloning a repository in our local (vs code ) machine
// Syntax : git clone link_of_project_from_git (https link )

// Steps:
// 1.copy link of prject from git 
// 2.paste in vs code terminal by git clone link command 
// 3: if in terminal PowerShell is there no Git Bash command is work convert to Git Bash Terminal 
// 4: in README.md : when we do some changes then after press Control+S then in front of file name we can see M ( Modify dont forget to commit )

// 2: git status  ( which show how many folder are modified )

// Note : There are four status 
// a: untracked
// b: unmodified 
// c: modified
// d: staged  ( when all data is add or modified then its in a staged area )


// Note: Commit is two steps process
// 1. add ( means add changes in data or add the data to repo)
// 2. commit ( save the changes )

// /**************************************************************************** */



// Some Command : 

// 1: add ( add the file in a staged area ( middle area between add and commit ))
// Syntax: 
// a: for one ( git add file_name)
// b: for all file ( git add .)

// Note:If you add something and you want to delete that add and back to staged to unstaged then use 
// command :  git restore --staged file_name

// 2: commit ( commit the all changes  at a time )
// Syntax: git commit -m "message what you change"
// Note: After commit the new file is not shown in the git repository


// 3.push ( add all the changes (create html , css file in VS code)in the git repository meas new file is show in the repo )
// syntax : git push origin main 
// origin : it means location of git hub repo 
// main  : branch 


/************************************************************************************ */

// init Command 
// Syntax :git init

// The init command is most commonly used in Git to start a new repository.

// 🔹 git init
// It initializes a new Git repository in your project folder.

// 📌 What it does:
// Creates a hidden .git folder
// Starts version control for the project
// Lets you track changes, commits, branches, etc.

// git init is used to start Git tracking in a project folder.

// When you run:
// git init
// Git creates a hidden .git folder inside your project.
// That .git folder stores:

// # commit history ,branches,tracked files,configuration,version snapshots
// #Without git init, Git does not know your folder is a Git repository.
// Example:
// mkdir MyProject
// cd MyProject
// git init
// Now this folder becomes a Git repository.

// After that, you can use commands like:

// git add .
// git commit -m "First commit"
// What actually happens internally?

// Git creates:
// .git/

// Inside it:
// objects/ → stores commits and file versions
// refs/ → stores branches
// HEAD → points to current branch
// config → repository settings

// So git init basically says:

// “Start version control in this folder.”
// Real-world use
// Suppose you are building your MERN project.

// Without Git:
// one mistake = code lost
// no rollback
// no history
// hard collaboration

// With Git:
// * track every change,restore old cod,create branches,push to GitHub,collaborate safely,Important thing beginners miss

// git init does NOT connect to GitHub.

// It only creates a local Git repository.

// To connect with GitHub:

// git remote add origin <repo-url>
// git push -u origin main
// Common beginner mistake

// Running git init multiple times in nested folders:

// project/
//    .git/
//    client/
//       .git/   ❌

// This creates repository confusion.

// Usually you want:
// ONE .git
// at the root of the project

// For MERN:

// MERN_Project/
//    client/
//    server/

// Run:

// git init

// ONLY inside MERN_Project/.

/********************************************************************* */

// After git init ( all to perform add , commit operation )

// Note : you cant use ( git push origin main) for push the file 

// Steps : 

// 1: add the origin loaction by this command
// Syntax : git remote add origin <-link->
// git:command
// remote:YOu are working with url
// add:add new url
// origin:What is the namem of that url you are going to be add
// link: first create a repo in git and in repo you get the HTTPS link 

// 2.Check link is push or not 
// Syntax: git remote -v ( to verify remote)

// 3.Change or rename the branch name 
// Syntax : git branch -M main
// main: branch name 

// 4. Check the branch name 
// Syntax : git branch

// 5.Use this command to push all file in repository 
// Syntax : git push origin main 

// /****************************************************************************** */

// Topic : if you done any thing change in the project then how to store in minimum time 

// Steps 1 : first use command this 
// Syntax : git commit -am " What_Change "
// Note : you done with add and commit at a time 

// Step 2 : juse use ( git push )
// Note : all file is save to repo 


/*********************************************************************************** */

// 🌿 Branches in Git

// 🔹 What is a Branch?

// A branch in Git is a separate line of development.
// It allows developers to work on features or fixes without affecting the main code.

// 🔹 Default Branch

// The default branch is main (earlier it was master)
// It contains stable, production-ready code

// 🔹 Why Branches Are Used

// To develop new features
// To fix bugs
// To experiment safely
// To allow multiple developers to work at the same time

// Branches Command 

// // 1: git branch ( check the how many branches are present and we are on which branch  )

// 2: git branch -M branch_name (to rename the branch )

// 3:git checkout -b branch_name ( to create a new branch )

// 4:git checkout branch_name ( to move from one branch to anouther)

// 5:git branch -d branch_name ( to delete a branch )

// Note: if you done any changes in New branch then you have to post this with that brach name 
// Syntax :git post origin branch_name  

/******************************************************************************************** */

// Merge the branches 

// with the help of pull request you can merge 

// Note: if you merge in git but its not merge in VS code 
// Q: How to merge in vs code 
// Syntax : git pull origin main 

// Note: we can merge with command also 
// Syntax:git merge <-branch_name->  ( if we are on main branch then merge with sub-branch)
// Info: when we merge then some changes are there by check status and then solve by ( add and commit , push)


/****************************************************************************************** */

// Fixing Mistake 

// 1:Stage Changes ( if we add something and the file is in staged mode then we can undo the change )
// a: For undo change in only one file (in status stage mode  changed to modify ) 
// Syntax: git reset file_name 

// b: undo all changes from multiple file 
// Syntax: git reset 

// 2: Comited changes from one commit ( the status change  from commit to modidy) two steps reverse (first Commit->add->modify )
// Syntax: git reset HEAD~1 

// 3: If we want multiple commit back then 

// Step1  : git log ( show the history of commit ) new is at the top old is at the bottem
// step2  : copy the number ( this is know as hash number)
// step3  : Syntax : git reset hash_number
// Note: if you want to delete  the change in VS code then 
// Syntax : git reset --hard hash_number



/******************************************** */
// Fork:
// you can copy any one repo in your Github account :
// 2:YOu can clone this repo in your vs code 
// 3:upstream: 
// EG: git remote -v ( which show all links which is attach to your git repository )
// 4:You can add someone link in your repo which you have clone 
// Command:git remote add upstream <link> 
// Note:When you want to push your project into Github then YOu need origin then perform action 

/****************************************** */
// Senario:
// If you working on a project and just like other people
// 1:You want to change the code or add new feature
// 2:you cant change this thing on main project of team ( you are not a manager )
// 3:you first fork that project 
// 4:you create a new branch and make changes on this project 
// 5:you send pull request to the manager ( pull request: add my new feature to main branch )
// Send pull request: git push orgin branch_name 
// Note:
// a: you cant send multiple pull request for multiple update 
// b: 1 pull request with only one brach 
// c: if you want to add new feature create anouther branch send anouther pull request
// Note: Dont do 1 pull request for 10 changes ( create new branch for all request )