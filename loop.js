//loops or iterations

//for loop

for (let i = 0; i <= 10; i++) {
    const element = i;
    if(element==5){
        //console.log("5 is best number");
    }
    //console.log(element);

}

for(let i =0; i<= 10; i++){
    //console.log(`outer loop : ${i}`);
    
    for(let j = 0; j<= 10; j++){
        //console.log(`inner loop : ${j}`);
       // console.log(i + "*"+ j + "=" +i*j);
        

    }
}



let myArray = ["flax","batman"]
for (let index = 0; index < myArray.length; index++) {
    const element = myArray[index];
    //console.log(element);
    
}


//keywords

// break and continue

for (let index = 0; index <= 20; index++) {
    if(index==5){
        //console.log(`detected 5`);
        break;
    }
    //console.log(`value of i is ${index}`);
}



for (let index = 0; index <= 20; index++) {
    if(index==5){
        //console.log(`detected 5`);
        continue;
    }
    //console.log(`value of i is ${index}`);
}


//?********************** while loop ******************

let index = 0;
while(index<=10){
  //console.log(`value of index is ${index}`);
  index= index+2;
  

}


let myArray2 = ["a","b", "c"];
let arr =0
while(arr <myArray2.length){
    //console.log(`value is ${myArray2[arr]}`);
    arr = arr+1;
}



//?---------------------- for of ---------------------

//for of loop
const Arr = [1,2,3,4,5]
for (const element of Arr) {
    //console.log(element);
    
}

const greeting = "hello world"
for (const greet of greeting) {
    //console.log(`Each char of ${greet}`);
    
}



//map 
const map = new Map ()
map.set('IN', "India")
map.set('USA',"Unites state od America")

//console.log(map);

// for(key of map){
   // console.log(key);
    
// }

for(const [key, value] of map){
    //console.log(key, ":-",value);
    
}


// const myObject = {
//     game1: 'ns',
//     game2 : 'gs'
// }
// for (const [kye , value] of myObject) {
//     console.log(key, ":-",value);
    
// }