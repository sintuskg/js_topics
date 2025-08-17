// function

function myName(){
    console.log("hello world");
    
}
//myName();

function addTwuNumber (num1,num2){
   console.log(num1+ num2);
   //let num3 = num1+ num2;
  // return num1 + num2;
}
// const number = addTwuNumber(1,5);
// console.log(number);// if we use return type the we use the other variable and then print it.

//addTwuNumber(5,5);
 


function loggedIn (username){
  return `${username} just logged in`
}

//console.log(loggedIn("alice"));



function calculateCartPart(...num1){
  return num1

}
// console.log(calculateCartPart(100,20,203));

const user ={
  username: "alice",
}

function objectHandel(){
  console.log(`username is ${user.username}`);
  
}
//objectHandel(user);

const myNewArray = [100,200,300,400,500];
function returnNumber(getArray){
  return getArray[1]
}
//console.log(returnNumber(myNewArray));


//? *********************************************

//arrow function

 const userA ={
  name : "alice",
  price : 199,

  welcome : function (){
    //console.log(`${this.name}, welcome to website.`);
    // console.log(this);
    
    
  }
 }
 userA.welcome();
 userA.name = "sam";
 userA.welcome();
 //console.log(this);
 


 function chai (){
  console.log(this);
  
 }
 //chai()



//  const userB =function (){
//   let name = "alice";
//   console.log(this.name);
  
//  }
//  userB()

 const userB =()=>{
  let name = "alice";
  console.log(this);
  
 }
 //userB()


//arrow function

// const addTwoNumber =(num1,num2)=>{
//   return num1+num2;
// }
// console.log(addTwoNumber(4,4));



//const addTwoNumber =(num1,num2)=>(num1+num2);//implecite 
const addTwoNumber =(num1,num2)=>({userName:"ram"});

console.log(addTwoNumber(4,4));







