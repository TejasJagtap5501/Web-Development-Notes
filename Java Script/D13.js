// Topic : Axios ( Library to take Http requests )
// To use axis we have to include the axios Library in our Html file using the CDN link
// The link is : <script src="https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js"></script>

// Note : 

// Q : Why we are using the Axios Library ? if fetch is present in javascript
// A : 1. Axios is easy to use
//     2. Axios has better browser support
//     3. Axios automatically transforms JSON data in to the javascript object 
//     4. Axios has built-in XSRF protection means it provide more security 

// let url="https://catfact.ninja/fact";

// async function getFact()
// {
//     try{
//     let result=await axios.get(url);
//     console.log(result);
//     console.log(result.data.fact);
//     }catch(err)
//     {
//         console.log("The error is : ",err);
//     }
// }

/********************************************************* */

// Q : when you click on button then automatic you get random fact about the cat in paragraph 

// let btn=document.querySelector("button");
// btn.addEventListener("click",async ()=>
// {
//     let fact=await Random();
//     console.log(fact);
//     let p=document.querySelector("#result");
//     p.innerText=fact;
// });


// let url="https://catfact.ninja/fact";
// async function Random()
// {
//     try{
//     let res=await axios.get(url);
//     return res.data.fact;
//     }catch(err)
//     {
//         return ("The error is: ",err);
//     }
// }

/************************************************************ */

// Q : Print the button and get the dog imag ;


let btn=document.querySelector("button");

btn.addEventListener("click",async()=>
{
    let img=document.querySelector("#dog");
    let imageUrl=await dogImage();
    img.src=imageUrl;

})
let url="https://dog.ceo/api/breeds/image/random";
async function dogImage()
{
    try{
    let res=await axios.get(url);
    return res.data.message;
    }catch(err)
    {
        return "Error is : ",err;
    }

}

/********************************************************** */

// Q : if we want data in a specific format then we can get by sending header in the axios request

// let url="https://icanhazdadjoke.com/";

// async function getJoke()
// {
//     try{
//         let config={headers :{ Accept : "application/json"}};
//         let res=await axios.get(url,config);
//         console.log(res.data);
//     }catch(err)
//     {  
//         console.log("The error is : ",err);
//     }
// }

/****************************************************** */

// Q : Give the input to the API and get the response 
// let url = "http://universities.hipolabs.com/search?name=";
// let input = document.querySelector("#uni");
// let btn = document.querySelector("button");
// let list = document.querySelector("#li");

// btn.addEventListener("click", async () => {
//     let country = input.value;
//     input.value = "";           // clear input

//     univercity(country);
// });

// async function univercity(country) {
//     try {
//         let res = await axios.get(url + country);
//         list.innerHTML = "";    // clear old results

//         for (let uni of res.data) {
//             console.log(uni.name);
//             let li = document.createElement("li");
//             li.innerText = uni.name;
//             list.appendChild(li);
//         }
//     } catch (err) {
//         console.log("The error is:", err);
//     }
// }
