//for loop
// for(let i=0; i<=10; i++){
//     console.log("Hello world!!");
// }

//while loop
let i=0;
while(i<3){
    console.log("num:",i);
    i++;
}

//do-while
let j=0;
do{
    console.log(j);
    j++;
}while(j<5);


//for-in
const obj={
    name:"Hemu",age:21
};
for(let key in obj){
    console.log(key,":",obj[key]);
}
