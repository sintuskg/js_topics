const tinderUser = {}
tinderUser.id = "1234556";
tinderUser.name = " alice";
tinderUser.email = "Aliceskg@gmail.com";
//console.log(tinderUser);

const info = {
    id : "12255",
    name : " alice",
    fullName:{
        FirstName : " shiv",
        LastName : "Skg",
        id : "12345",
    }
}
//console.log(info.fullName.FirstName);

const {fullName:num}=info  // destructuring
console.log(num);


const obj1 = {1: "q", 2: "b", 3:"l"};
const obj2 = {4: "q", 5: "b", 6:"l"};

//const obj3 = Object.assign({},obj1, obj2);
//spread operator
const obj3 = {...obj1,...obj2}
//console.log(obj3);


const obj4= [
    {
    id : "123545",
    name: "alice",
    email : "alice.com",
    },
    {
        id : "123545",
        name: "alice",
        email : "alice.com",
    },
    {
            id : "123545",
            name: "alice",
            email : "alice.com",
    },
  ]
  obj4[1].email
 //console.log(obj4);
//  console.log(Object.keys(info));
//  console.log(Object.values(info));
//  console.log(Object.entries(info));
//  console.log(Object.hasOwnProperty('name'));
 

//destructuring 

const course= {
    courseName : "Js in hindi",
    price : "5251",
    courseInstructor : "alice"
}
const {courseInstructor:instructor} = course
//console.log(instructor);



// {
//    name : " java"

// }
//json
