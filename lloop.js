const myNum =[1,2,3,4,5,6,7,8,9,10]

const newNum = myNum.filter ((num)=>{
   return num>4
})
//console.log(newNum);


// when we are using scop then use the return function


const number =[1,2,3,4,5,6]

 //const myNumber=number.map((num)=>{
   // return num=num+10;
 //})
 const newNumber = number 
                .map((num)=>num*10)
                .map((num)=>num+1)
                .filter((num)=>num>=40)
 console.log(newNumber);
 

