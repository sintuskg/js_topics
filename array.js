//array in javaScript

//  const myArray = [1,2,3,4,5,6];
 //console.log(myArray[0]);
//array method
// myArray.push(70);
// myArray.push(80);
// myArray.push(7);
// myArray.pop(70);

//myArray.unshift(0); // add element first
//myArray.shift(); //dlt first element
// console.log(myArray.includes(9));
// console.log(myArray.indexOf(3));

//const newArr = myArray.toLocaleString()
// const newArr = myArray.join()
// console.log(newArr);
// console.log(typeof newArr);



// const myArray = [1,2,3,4,5,6];
//   const myn1 = myArray.slice(1,2);
//   console.log("A" ,myArray);
//   console.log(myn1);

// const myn2 = myArray.splice(1,2);
//   console.log("B" ,myArray);
//   console.log(myn1);
//   console.log(myn2);

const myArray = [1,2,3,4,5,6];
const my_Array = [11,22,33,44,555];

// myArray.push(my_Array);
// console.log(myArray);


// const ans = myArray.concat(my_Array);
// console.log(ans);

// const new1 = [...myArray,...my_Array]
// console.log(new1);


const anotherArray = [1,2,3,[4,5,6],[74,14,[1,47,52]]];
const newArray = anotherArray.flat(Infinity);
console.log(newArray);


console.log(Array.isArray("Ram"));
console.log(Array.from("Ram"));
