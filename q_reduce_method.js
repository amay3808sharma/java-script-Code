let arr=[];
let n=prompt("Enter a number");
for(let i=1;i<=n;i++){
    arr[i-1]=i;
}
console.log(arr);
 
console.log("Sum is here :-")
let sum = arr.reduce((res,pre)=>{
    return res+pre;
})
console.log(sum);
console.log("multiple is here :- ");
let mul=arr.reduce((res,pre)=>{
    return res*pre;
})
console.log(mul);