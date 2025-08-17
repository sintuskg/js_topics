const myNum = [1,2,3,4]
const myTotal = myNum.reduce(function (acc,currentValue){
    console.log(`acc value : ${acc} & currentValue ${currentValue} `);
    
    return acc+currentValue;
},0)
console.log(myTotal);
