// let arr1=[1,2,3];
// let arr2=[1,2,3];
// arr1.fun=()=>
// { 
//     console.log("This is the arr1");
// }

// arr2.fun=()=>
// { 
//     console.log("This is the arr2");
// }

// Console:
// ->arr1.__proto__.push=(n)=>{console.log("Push the number :",n);} 
// ->arr1.push(3); output ( Push the number : 3);
// Note : in real arr there is no change 

// /*********************************************** */
// arr1.fun===arr2.fun ( this both function are not same)
// Reason : Both create diff object for them 

// "xyz".toUpperCase==="abc".toUpperCase ( this are same )
// Reason: They belong to same object and come under protopype


/****************************************************************************** */
// Store the info about the many person like ( name , age ) in  factory function
// function Store(name,age)
// {
//     const Person=
//     {
//         name:name,
//         age:age,
//         talk()
//         {
//             console.log("I talk to ",this.name);
//         }
//     }
//     return Person;
// }

// let p1=Store("Tejas",20);
// console.log(p1.talk());

// let p2=Store("Sarthak",30);

// Note: This is not good approach 
// In console: ( p1.talk===p2.talk ) ans is false ( create new obj for every person )
// Reason: For every person there is copy of talk() function so if we create lots of  person so lots of copy of talk function which is not good 
// Question : how to create a blueprint for Store the person data ( ans = New Operator is use )

/************************************************************************************************* */

// New Operator ( With the help of constructor)
// Note: The function is call with the new key word the function is used as a constructor
// 1: When we write new key word then for p1 create a blank space and at that time this value is Person info like name and age 

// 2: if we remove this and console.log(this) output is window ( Function is create in window)

// 3: p1.talk===p2.talk ( true ) bcz : the function is create inside the prototype so both talk is same 


// function Person(name,age)
// {
//     this.name=name; 
//     this.age=age;
// }

// Person.prototype.talk=()=>  // In prototype talk function is add and p1 can use it 
// {
//     console.log(`This is a ${this.name}`);
// }
// let p1=new Person("Tejas",20);  // p1 and p2 is a instance 
// let p2=new Person("Sarthak",20); // new object is use for create the object

// There is more better way is present which is class 


/************************************************************************************************** */

class Person
{
    constructor(name,age)
    {
        this.name=name;
        this.age=age;
    }
    talk()
    {
        console.log(`This is a ${this.name}`);
    }
}
let p1=new Person("Tejas",20);
let p2=new Person("Sarthak",25);
console.log(p1.talk());
console.log(p1.name);