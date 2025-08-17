//singleton
// obj create

//obj literal
const str1 = Symbol("key1");

const JsUser = {
    name : " Alice",
    id : 12,
    [str1]:"myKey",
    email: "skg@553@gmail.com",
    "name": "Alice is a Boy",
}
// console.log(JsUser.email);
//  console.log(JsUser["name"]);
// console.log(JsUser[str1]);
//console.log(JsUser);

// here some kye is not access using dot so special kye value is access by tha help of this bracket.




// JsUser.email ="alice@.com"
// Object.freeze(JsUser);
// console.log(JsUser);


JsUser.greeting = function (){
    console.log("hello JS user");
    
}

console.log(JsUser.greeting());
//greeting();

JsUser.greetingTwo = function(){
    console.log(`hello js user ${this.name} `);
}
//console.log(JsUser.greetingTwo());














