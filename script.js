// var a=10
// var b="Hi"
// var c=false
// var d=4.5
// var e
// var f=null

// console.log(a);
// console.log(b);
// console.log(c);
// console.log(d);
// console.log(e);
// console.log(f);

// console.log(typeof a);
// console.log(typeof b);
// console.log(typeof c);
// console.log(typeof d);
// console.log(typeof e);
// console.log(typeof f);

// <-- == and === -->
// var a=10
// var b="10"
// if (a==b){
//     console.log(-1);
    
// }

// var a=10
// var b="10"
// if (a===b){
//     console.log(-1);
    
// }

// if (condition){

// } else if(condition){

// } else{

// }

// if (0<1){
//     var a=10
// } 
// console.log(a);


// var a=10
// var a=20
// console.log(a);


// Functions
// Decleration
// function myFun(a,b){
//     return a+b
// }
// console.log(myFun(4,1));

// //expression
// const add=function(a,b){
//     return a+b
// }
// console.log(add(4,1));

// //arrow
// const addd=(a,b) => {
//     return a+b
// }
// console.log(addd(4,1));

// //shorted arrow function
// const sum=(a,b)=> a+b
// const sub=(a,b)=>a-b
// console.log(sum(4,1));
// console.log(sub(4,1));


//Arrays

//let arr=new Array() -> old

// let arr=[234,845,779,647,906]
// console.log(arr);

// arr.push(100)
// console.log(arr)

// arr.pop(0)
// console.log(arr);

// arr.unshift()
// console.log(arr);

// arr.shift()
// console.log(arr);

// arr.splice(5)
// console.log(arr);

// arr.splice(3)
// console.log(arr);

// let array=[234,845,779,647,906]
// console.log(array);

// array.forEach((v,i,a)=>{
//     console.log(i,v,array);
// })

// // map
// let newArr=array.map(val=>val)
// console.log(newArr);

// // filter
// let newarr=array.filter(val=>val%2===0)
// console.log(newarr);

// for(let i=0;i<array.length;i++){
//     console.log(array[i]);
// }

// for (const val of array) {
//     console.log(val);
// }

let arr=[234,845,779,647,906]
let arr1=[100,200,300]
let newArr=[...arr,500,...arr1,6000]
console.log(newArr);

//Objects
//let obj=new Object() ->old

let obj={
    id:1,
    name:"anu",
    age:13,
    loc:"hyd",
    sayHi:function(){
        console.log("hello");  
    },
    techStack: ["Html","css","js"]
}
obj.salary= 567890
console.log(obj.name);
obj.sayHi()
console.log(obj.id);
console.log(obj.techStack[0]);
console.log(obj);



