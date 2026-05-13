// DOM EVENTS : Events that signal something is happened after press the button
// (ex press the button give the output in consolle 

// let btn=document.querySelector("button");
// console.dir(btn);

// function hello()
// {
//     alert("Clicked is done");
//     console.log("Button is clicked");
// }

// btn.onclick=hello;

// or 

// btn.onclick=function()
// {
//     alert("BUtton is clicked");
// }


// If more button is there and print same output for different button 

// let buttons=document.querySelectorAll("button");

// function Student()
// {
//     alert("Ok done");
// }

// for(btn of buttons)
// {
//     btn.onclick=Student;         //Note : Dont write ( btn.onclick=Student()   ) Reason: Fuction execute first all alert not mean to click button after that
   
//     btn.onmouseenter=function()
//     {
//         console.log("Button is clicked automatic");  // Anouther property is ( onmouseenter ) when out cursor is touch the button the button is automatically clicked 

//     }
// }

/****************************************************************** */

// addEventListener : It is more adv than onclick property because with the help of this we can add more than one event to a single element 

// let btns=document.querySelectorAll("button");

// for(btn of btns)
// {
//     // btn.addEventListener("click", function(){alert("Tejas")});
//     // btn.addEventListener("click",function(){alert("Jagtap")});
//     btn.addEventListener("dblclick",function(){console.log("You double click")});
// }


/************************************************************************************************ */

// Activity : When we enter the button  the background color of div and text of h3 change to random color

// let btn=document.querySelector("button"); 
// btn.addEventListener("click",function()
// {
//     let h3=document.querySelector("h3");
//     // let changc=changeColor();
//     h3.innerText=changeColor();
//     let div=document.querySelector("div");
//     div.style.backgroundColor=changeColor();

//     console.log("Color updated");

// })

// function changeColor()
// {
//     let red=Math.floor(Math.random()*255);
//     let green=Math.floor(Math.random()*255);
//     let blue=Math.floor(Math.random()*255);

//     let color=`rgb(${red},${green},${blue})`;
//     return color;
// }


/*************************************************************************************** */

// let b=document.querySelector(".box");
// b.addEventListener("mouseenter",function()
// {
//     console.log("Mouse entered");
// })

/************************************************************************************** */

// let btn=document.querySelector("button");
// btn.addEventListener("click",function()
// {
//     console.log(this);
//     console.dir(this);
//     console.log(this.innerText);
//     this.style.backgroundColor="pink";
//     this.style.backgroundColor="red";
//     console.log(this);
// })


// let h=document.querySelector("h1");
// h.addEventListener("click",function()
// {
//     console.dir(this);

//     this.style.backgroundColor="pink";
// })


// let p=document.querySelector("p");
// p.addEventListener("click",function()
// {
//     console.dir(this);
//     this.style.backgroundColor="pink";
// })

/*+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++*/

// This is not a good aporach to do a program because we use same code again and again for different element 

// Right appoach is : Create a function and call that functoin again and again 

// function changeColor()
// {
//     this.style.backgroundColor="Red";
//     console.dir(this.innerText);
// }

// btn.addEventListener("click",changeColor);
// p.addEventListener("click",changeColor);
// h.addEventListener("click",changeColor);

/********************************************************************************************* */

// let int=document.querySelector("input");

// int.addEventListener("click",function(event)
// {
//     console.log(event);  // Print all the event related information  (Main : code and key(what you entered ))
// })

// int.addEventListener("keydown",function(event)   // When you Enter the key 
// {
//     console.log(event); 
//     console.log(event.key) ;
//     console.log(event.code);
//     console.log("key is pressed");
// })


// int.addEventListener("keyup",function(event)   // When you Released  the key 
// {
//     console.log(event);  
//     console.log(event.key);
//     console.log(event.code);
//     console.log("key is Released");
// })

/*************************************************************************************** */
// This is use for move the person to various direction 

// let int =document.querySelector("input");
// int.addEventListener("keydown",function(event)
// {
//     console.log(event.code);   // insted of button if we want to move the characte with the help of A,B,c,D
//     console.log(event.key);
//     if(event.code=="KeyW")
//     {
//         console.log("Move to upwards");
//     }else if(event.code=="KeyS")
//     {
//         console.log("Move to downwards");
//     }else if(event.code=="ArrowLeft")
//     {
//         console.log("Move to Left");
//     }else{
//         console.log("Move to Right");
//     }

    /************************************************************************************ */

    // Event Listener for the (form);
    // Example: Take input and buttom are made resisreation form 

    // let f=document.querySelector("form");
    // f.addEventListener("submit",function(event){
    //     event.preventDefault();       // When we use ( form ) then when we submit the form we are go to the anouther page but with the help of (preventDefault) we are on same page after submit the form 
    //     alert("Submit sucessfully");
    //     console.log("Done");
    // })

    /********************************************************************************* */

    // IN any website user name and password given and enter the submit button we can see the user and pass in the console 

//     let form=document.querySelector("form");
//     form.addEventListener("submit",function(event)
// {
//     event.preventDefault()

    // let user=document.querySelector("#user");
    // let pass=document.querySelector("#pass");

    // console.log(user.value);
    // console.log(pass.value);


 /*++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++*/

 // Anouther way to do with the help of dir like 

//  console.log(form);
//  let user = this.elements[0];   // or let user=form.elements[0]  bez in form elements is there and in element the tags is there 
//  let pass=document.querySelector("#pass");

//  console.log(user.value);
//  console.log(pass.value);

// })


/****************************************************************************** */

// Make html page when you enter in box this same tex copy in the paragraph;


let int=document.querySelector("#something");
let p=document.querySelector("p");
int.addEventListener("input",function()
{
    console.log(this.value);
    p.innerText=this.value;
})
