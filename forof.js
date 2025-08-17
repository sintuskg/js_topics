
//forin

const myLang = {
    js : "javascript",
    rb : "ruby",
    cpp : "c++"
}
for (const key in myLang) {
//console.log(`${key} shortcut is for ${myLang[key]}`);

    }


    // const programming = ["javascript","ruby","c++"]
    // for (const key in object) {
        

    //     }


    const coding  = ["javascript","ruby","c++"]
    coding.forEach(function (item){
        //console.log(item);
        
    })

// function printMe (item){
//     console.log(item)
// }
// coding.forEach(printMe);


// coding.forEach((item,index,arr)=>{
//     console.log(item,index,arr);
    
// })

const codingMy =[
    {
        js : "javascript",
    },

    {
        cpp : "javascript",
    },

    {
        py : "javascript",
    }
]
codingMy.forEach((item)=>{
    console.log(item.js);
    

})