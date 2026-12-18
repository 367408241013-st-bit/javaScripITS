console.log("Hello");
console.error("Hello");
//git add .
//git commit -m "ส่งงานสัปดาห์ที่ 2 work1-work6"
// Tamplate literals ===> $
// const name = "sumet";
// console.log(`I'm ${name}`);
// console.log(`I'm ${name} 
//     and 250 years old`);

//Arrow function

function addTwo(num1,num2) {
    return num1 + num2;
}

//expressiom function
// const pulusTwo = (num1, num2) => {
//     return num1 + num2;
// }

//Arrow function
const pulusTwo = (num1, num2) => {
    return num1 + num2
}

//Arrow function แบบ2
const pulusTwoVersion2 = (num1, num2) => num1 + num2;


//ขอฟังก์ชันแบบ คูณ 4 รูป แบบ Version 1 - 4
function multiplyTwoVersion1(num1,num2) {
    return num1 * num2;
}

const multiplyTwoVersion2 = (num1, num2) => {
    return num1 * num2;
 }

 const multiplyTwoVersion3 = (num1, num2) => {
    return num1 * num2
}

const multiplyTwoVersion4 = (num1, num2) => num1 * num2;

//spread operator ... กระจาย
let mx = Math.max(2, 4, 6, 8)
let mn = Math.min(2, 4, 6, 8)
console.log(mx);
console.log(mn);

const numbers = [100, 200, 300];

console.log( Math.max(...numbers)); //Nan
console.log( Math.min(...numbers));
console.log(mx);
console.log(mn);
// console.log( Math.max(...numbers))

const numOne = [10, 20, 30];
const numTwo = [40, 50, 60];
const total = [...numOne, ...numTwo];
console.log(total);

// rest parameter ...รวมเป็น array
function user ( ...userData ) {
     console.log(userData);
}

user("sumet", "250");

function person( firstName, lastName, ...hobbies ) {
    console.log("firstName", firstName);
    console.log("lastName", lastName);
    console.log("hobbies", hobbies);
}
person("sumet", "prathumthong", "read manga")

//Destructuring
//แกะค่าออกจาก Array
//Array Destructuring
const foo = ["one", "two", "three", "four"];
const [red, yellow, green, blue] = foo;
console.log(red);
console.log(yellow);
console.log(green);
console.log(blue);


//object Destructuring
const student = {
    name: "sumet",
    position: "student",
    age: 250,
}

console.log(student);

const {name, position, age} = student
console.log(name);
console.log(position);
console.log(age);

//map() การสร้าง Array ใหม่ จาก Array เดิม
const numbers2 = [1, 2, 3];

//const doubled=numbers2.map( (num) => {return num *2 } )
const doubled=numbers2.map( (num) => num *2 )

console.log(doubled); //[2, 4, 6]
console.log(numbers2); //[1, 2, 3]

//filter()

const computers = [
    {ram: 4, hdd: 100}, //computer
    {ram: 8, hdd: 200}, //computer
    {ram: 16, hdd: 300}, //computer
    {ram: 32, hdd: 400}, //computer
];
const iHaveCpu = computers.filter( (computer) => computer.ram === 32 )
console.log(iHaveCpu); //[ { ram: 32, hdd: 400 }]

const newCom = computers.filter(
    (com) => com.ram > 16, //
);

//reduce
