// Take the input and print the table 

// let n=prompt("Enter the number");
// n=parseInt(n);                         //  convert the string into the interger
// for (let i=n;i<=n*10;i+=n)
// {
//     console.log(i);
// }


// nested Loops

// for(let i=1;i<=3;i++)
// {
//     console.log(`Outer loop ${i}`);   
//     for(let j=1;j<=3;j++)
//     {
//         console.log(j);
//     }
// }


// Movie Guss

// let Movie="Pushpa";
// let Guss=prompt("Enter Movie:");
// while(Guss!=Movie && Guss!="quit")
// {
//     console.log("Wrong guss");
//     Guss=prompt("Enter Movie :");
// }
// if(Guss==Movie)
// {
//     console.log("Congratulation Write Movie"); 
// }


let arr=[["Tejas" , "Sarthak", "Atharva"], ["Aum","Rutuja"]];
for(let i=0;i<arr.length;i++)
{
    //    console.log(arr[i].length);
    //    console.log(arr[i]);
    console.log(`List is ${i}`);
    for(let j=0;j<arr[i].length;j++)
    {
        console.log(arr[i][j]);
    }
}
