// Immediately invoked function expression

(function one (){
    console.log("sam");
})();

//?********************************

(()=>{
    console.log("sam");
})();

//!********************************

((name)=>{
    console.log(`${name}`);
})("sam");



