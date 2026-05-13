// Topic : Event Bublling : ( The html is in nested fromate and we have add event listener on all the tags when we click on the 
//     1. Outer tag : Only outer portion is clicked 
//     2. Inner tag : Both inner and outer portion is clicked )

// Solution : event.stopPropagation() which stop the event bubbling only print the clicked tag 

// let div=document.querySelector("div");
// let ul=document.querySelector("ul");
// let list=document.querySelectorAll("li");

// div.addEventListener("click",function(event)
// {
//     event.stopPropagation();
//     console.log("Div is clicked");
// })

// ul.addEventListener("click",function(event)
// {
//     event.stopPropagation();
//     console.log("ul is clicked");
// })

// for(let li of list)
// {
//     li.addEventListener("click",function(event)
//     {
//         event.stopPropagation();
//         console.log("li is clicked");
//     })
// }


/*************************************************************************** */

// Q :Todo app : ( when we give the text in input box then it is added to the list after clicking on on the add button )

// let but=document.querySelector("button");
// let input=document.querySelector("input");
// let ul=document.querySelector("ul");

// but.addEventListener("click",function()
// {
//     let item=document.createElement("li");
//     item.innerText=input.value;

//     let delbtn=document.createElement("button");
//     delbtn.innerText="Delete";
//     delbtn.classList.add("delete");


//     item.appendChild(delbtn);
//     ul.appendChild(item);
//     input.value="";
 
// })

// ul.addEventListener("click", function(event)
// {
//     if(event.target.nodeName=="BUTTON")
//     {
//         let item=event.target.parentElement;
//         item.remove();
//         console.log("delete");
//     }
// })

/***************************************************************************** */

// Q: Develop the simon game : clicked any button to start and some any ramdom button is blik and again the select the right sequence 


let gameSeq=[];   // under stand the color sequence of the game 
let userSeq=[];   // user click the color sequence of the game 
let level=0;        // Before start the game 
let h2=document.querySelector("h2");

let colors=["red","blue","green","yellow"];
let started=false;  // game is not started

document.addEventListener("keypress",function()
{
    if(started==false){
    console.log("Game Started");
    started=true;
    levelup();
    }
})

function gameColor(btn)
{
    btn.classList.add("gameFlash");
    setTimeout(function()
{
    btn.classList.remove("gameFlash");
},250);}

function userColor(btn)
{
    btn.classList.add("userFlash");
    setTimeout(function()
{
    btn.classList.remove("userFlash");
},250);}


function levelup()
{
    level++;
    userSeq=[];
    h2.innerText=`Level ${level}`;
    let randIdx=Math.floor(Math.random()*4);
    let randCol=colors[randIdx];
    let randButton=document.querySelector(`.${randCol}`);
    // console.log(randIdx);
    // console.log(randCol);
    // console.log(randButton);
    gameSeq.push(randCol);
    console.log(gameSeq);
    gameColor(randButton);
}

function press()
{
    console.log("Button is press");
    console.log(this);
    let btn=this;
    userColor(btn);

    let clickColor=btn.getAttribute("id");
    userSeq.push(clickColor);

    checkAns(userSeq.length-1);

}

function checkAns(idx)
{
    if(userSeq[idx]==gameSeq[idx])
    {
        if(userSeq.length==gameSeq.length)
        {
            setTimeout(levelup,1000);
            
        }
    }else{
        h2.innerHTML=`Game is over your Score is ${level}<br>Press any key to try Again`;
        reset();
    
    }
}

let Allbtn=document.querySelectorAll(".btn");
for(btn of Allbtn)
{
    btn.addEventListener("click",press);
}

function reset()
{
    level=0;
    gameSeq=[];
    userSeq=[];
    started=false;
}





