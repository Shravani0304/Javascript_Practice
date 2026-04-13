//Arrays
//let arr=["ram","sham","ravi","bipasha","love","kush"];
//accessing array elements
// console.log(arr[0]);
// console.log(arr[1]);
// console.log(arr[2]);
// console.log(arr[3]);
// console.log(arr);

//Array creation 
//we can create array using three ways

//1. using array constructor
// let fruits=new Array("apple","banana","lichy","coconut");
// console.log(fruits);

//2.using Array literal
// let fruits=["papaya","mango","grapes","chiku"];
// console.log(fruits);

//3.we can also create an empty array
// let fruits=[];
// fruits.push("papaya");
// console.log(fruits);

//Accessing array elements
// let fruits=["banana","mango","papaya","graphs"];
// console.log(fruits[3]);
// console.log(fruits[1]);

//modifying array elements
// let fruits=["banana","papaya","chiku","coconut"];
// console.log(fruits);
// fruits[1]="mango";
// console.log(fruits);

//iterating over array

//let fruits=["papaya","mango","banana","grapes","coconut"];

//1. using for loop
// for(let i=0;i<fruits.length;i++){
//     console.log(fruits[i]);   
// }

//2.using for of loop
// for(let items of fruits){
//     console.log(items)
// }

//3.for in loop
// for(let items in fruits){
//     console.log(items);
// }

//4.forEach method
//let a=fruits.forEach((currentValue,index,array)=>{
//console.log(currentValue);
//console.log(index);
//console.log(array);


//})

// let a=fruits.forEach((currentValue,index,array)=>{
//     return (`${currentValue } : ${index}`);

// });
// console.log(a);


// let b=fruits.map((currentValue,index,array)=>{
//     return(`${currentValue}:${index}`)
// });
// console.log(b)

//let arr=[2,4,2,5,7,8];
// let a=arr.map((values)=>{
//     return values*2;
// })
// console.log(a);


// arr.map((values)=>{
//     console.log(values*2);
// })

//let arr = [1, 2, 3, 4, 5, 6, 7];
//adding and removing at the end of the array
//arr.push(8);
//arr.pop();
//adding and removing to starting of the array
//arr.unshift(8);
//arr.shift();
//splice(start,deletcount,item1,item2,....);
//arr.splice(1,2,0,9);
// arr.splice(1);
// console.log(arr);



// let months=["jan","feb","march","apr","may","june","july","Aug","sep","oct","nov"];
// console.log(months);
// months.push("dec");
// console.log(months);
// months.splice(2,0,"March");
// console.log(months);

//months.splice(5,1);
// console.log(months);

// let nums=[1,2,4,6,8,1,2,3,1,4,5,90];
// let result=nums.filter((curEle)=>{
//     let count=0;
//     for(let i=0;i<=nums.length;i++){
//         count++;
//     }
//     if(count==1)
//          console.log(curEle);
         
// })
//console.log(result);



// let months=["jan","feb","march","apr"];
// let result=months.map((currEle)=>{
//     console.log(currEle);
// })
//console.log(result);
// let no=[1,2,3,4,5,7];
// let result=no.map((currEle)=>{
   
// });
// console.log(result);

// for(let i=97;i<=122;i++){
//     console.log(String.fromCharCode(i));
    
// }

let str="hii my name is shravani";
let count=0;
for(let i=0;i<=str.length;i++){
    let str1=str.charAt(i);
    if(str1==='a'|| str1==='e' || str1==='i' || str1==='o' || str1==='u'){
        count++;
    }
}
console.log(count);