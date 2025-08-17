//date

let date = new Date();// always use capital later of Date in time Method {nem Date}
// console.log(date);
// console.log(date.toString());
// console.log(date.toDateString());
// console.log(date.toISOString());
// console.log(date.toLocaleDateString());
// console.log(date.toLocaleTimeString());
//console.log(typeof date);
// THE TYPE OF DATE IS OBJECT.

// different type of date pattern

// let myDate = new Date(2023,0,12);//moths start to 0.
// let myDate = new Date(2022,14,2,40);//moths start to 0.
let myDate = new Date("2023-01-12");//moths start to 0.

// console.log(myDate);
//console.log(myDate.toLocaleString());

//time stamp

let myTimeStamp = Date.now();

//console.log(myTimeStamp);
//console.log(Math.floor(Date.now()/1000));
// mili second



let newDate = new Date();
console.log(newDate);
console.log(newDate.getDate());
console.log(newDate.getMonth()+1);
console.log(newDate.getHours());

newDate.toLocaleString('default',{
    weekday:"long",
    timeZone:this.timeZone
})


console.log(newDate);
