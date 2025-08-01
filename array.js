let marks=[98,94,92,80];
console.log(marks);
console.log(marks.length);

console.log(marks[1]);
marks[0]=100;
console.log(marks);
//for loop
let frnd=["Aman","Karan","Narendra","Nitesh"];
for(let i=0;i<=frnd.length-1;i++){
    console.log(frnd[i]);
}
//for of loop
let cities=["sehore","bhopal","indore","ujjain"];
for(let city of cities){
    console.log(city.toUpperCase());
}