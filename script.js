// Total Questions: 30
// Section 1 – Objects (1–5)

// Q1.
// JavaScript Object kya hota hai? Real-world example ke sath explain karein.

// Object ek data structure hai jo key-value pairs me data store karta hai.

// Real-world Example:

// const student = {
//   name: "Ali",
//   age: 20,
//   city: "Karachi"
// };

// Q2.
// Dot notation aur Bracket notation me kya difference hai?
// Difference:
// Dot Notation Simple property access kar ti ha or Bracket Notation Dynamic property access kar ti ha.

// const user = {
//   name: "Hasan",
//   age: 22
// };

// // Dot notation
// console.log(user.name);

// // Bracket notation
// console.log(user["name"]);

// Dono tarikon se name access karke dikhayein.

// Q3.
// Niche diye object ka output batayein.

// const student = {
//   name: "Ali",
//   age: 20
// };

// student.city = "Karachi";
// delete student.age;

// console.log(student);

// // Output

// {
//   name: "Ali",
//   city: "Karachi"
// }

// Q4.
// Object.keys(), Object.values(), aur Object.entries() kya return karte hain?

// Example ke sath explain karein.

// const student = {
//   name: "Ali",
//   age: 20,
//   city: "Karachi"
// };

// console.log(Object.keys(student));
// Output: ["name", "age", "city"]

// console.log(Object.values(student));
// Output: ["Ali", 20, "Karachi"]

// console.log(Object.entries(student));
// Output: [["name", "Ali"], ["age", 20], ["city", "Karachi"]]

// Q5.
// Ek function likhein jo object ke andar total properties count kare.

// Expected:

// function countProperties(obj) {
//   return Object.keys(obj).length;
// }

// console.log(
//   countProperties({
//     name: "Ali",
//     age: 20,
//     city: "Lahore"
//   })
// );

// Output
// 3

// Section 2 – Arrays (6–10)

// Q6.
// Array aur Object me kya difference hai?

// | Array              | Object               |
// | ------------------ | -------------------- |
// | Ordered collection | Key-value collection |
// | Index se access    | Key se access        |
// | `[]` use hota hai  | `{}` use hota hai    |


// Q7.
// Output predict karein.

// const arr = [10,20,30];

// arr.push(40);
// arr.pop();

// console.log(arr);

// Output

// [10,20,30]


// Q8.
// Array ke first aur last element ko print karne ke 2 methods likhein.

// console.log(arr[0]);
// console.log(arr[arr.length-1]);

// const first = arr.at(0);
// const last = arr.at(-1);

// console.log(first);
// console.log(last);

// Q9.
// Ek function likhein jo array ka sum return kare.
// Example

// function sum(arr){
//     return arr.reduce((a,b)=>a+b,0);
// }

// console.log(sum([10,20,30]));

// Output

// 60

// Q10.
// Ek array me duplicate values remove karein.

// const arr = [1,2,2,3,4,4,5];

// const unique = [...new Set(arr)];

// console.log(unique);

// Output

// [1,2,3,4,5]

// Section 3 – Destructuring (11–14)

// Q11.
// Destructuring kya hoti hai?

// Array aur Object dono ki syntax likhein.
// Array
// const arr = [10,20];
// const [a,b] = arr;

// Object
// const user = {
//     name:"Ali",
//     age:20
// };

// const {name,age} = user;

// Q12.
// Output predict karein.

// const colors = ["red","blue","green"];

// const [a,b,c] = colors;

// console.log(b);

// Output

// blue

// Q13.
// Output batayein.

// const user = {
//     name:"Hasan",
//     age:22
// };

// const {name,age}=user;

// console.log(age);

// Output

// 22

// Q14.
// Nested Object destructuring karein.

// const user = {
//     name:"Ali",
//     address:{
//         city:"Karachi"
//     }
// };

// const {
//     address:{city}
// }=user;

// console.log(city);

// Output

// Karachi


// City ko destructuring se nikalein.

// Section 4 – Shallow Copy & Deep Copy (15–18)

// Q15.
// Shallow Copy aur Deep Copy me kya difference hai?

// Shallow Copy
// Sirf first level copy hoti hai.
// Nested objects same reference share karte hain.
// Deep Copy
// Har level ki new copy banti hai.
// Original object affect nahi hota.

// Q16.
// Output predict karein.

// const user1 = {
//     name:"Ali",
//     address:{
//         city:"Karachi"
//     }
// };

// const user2 = user1;

// user2.address.city="Lahore";

// console.log(user1.address.city);

// Output

// Lahore

// Q17.
// Spread operator se object copy karne par nested object me kya issue hota hai?

// Explain karein.

// const copy = {
//     ...user
// };

// Sirf top-level properties copy hoti hain.
// Nested object ya array ka reference same rehta hai.
// Isliye nested object change karne se original bhi change ho jata hai.


// Q18.
// JavaScript me Deep Copy banane ke 3 methods likhein.
// 1
// structuredClone(obj)
// 2
// JSON.parse(JSON.stringify(obj))
// 3
// _.cloneDeep(obj)

// Section 5 – Rest & Spread Operator (19–22)


// Q19.
// Rest Operator aur Spread Operator me kya difference hai?

// | Rest (...)                        | Spread (...)                           |
// | --------------------------------- | -------------------------------------- |
// | Multiple values collect karta hai | Values ko expand karta hai             |
// | Function parameters me            | Arrays/Objects copy aur merge karne me |

// Q20.
// Output predict karein.

// const arr=[10,20,30];

// const newArr=[...arr,40];

// console.log(newArr);

// Output

// [10,20,30,40]

// Q21.
// Output batayein.

// function total(...numbers){
//     console.log(numbers);
// }

// total(10,20,30,40);

// Output

// [10,20,30,40]

// Q22.
// 2 Objects ko merge karein.

// const obj1={
//     name:"Ali"
// };

// const obj2={
//     age:20
// };

// const result={
//     ...obj1,
//     ...obj2
// };

// console.log(result);

// Output

// {
//   name:"Ali",
//   age:20
// }

// Section 6 – Array Higher Order Methods (23–26)


// Q23.
// map() aur forEach() me kya difference hai?

// | map()                      | forEach()                            |
// | -------------------------- | ------------------------------------ |
// | New array return karta hai | Kuch return nahi karta (`undefined`) |
// | Data transform karta hai   | Sirf loop chalata hai                |


// Q24.
// filter() ka use karke sirf even numbers return karein.

// const arr=[1,2,3,4,5,6];

// const even=arr.filter(num=>num%2===0);

// console.log(even);

// Output

// [2,4,6]


// Q25.
// reduce() ka use karke array ka total sum nikalein.

// const arr=[10,20,30];

// const total=arr.reduce((sum,num)=>sum+num,0);

// console.log(total);

// Output

// 60

// Q26.
// find() aur filter() me kya difference hai?

// | find()                                       | filter()                                |
// | -------------------------------------------- | --------------------------------------- |
// | Sirf pehla matching element return karta hai | Sare matching elements return karta hai |
// | Object ya value return karta hai             | Array return karta hai                  |



// Section 7 – call(), apply(), bind() (27–29)

// Q27.
// call(), apply(), aur bind() me difference explain karein.

// | call()                             | apply()                   | bind()                        |
// | ---------------------------------- | ------------------------- | ----------------------------- |
// | Function immediately call hota hai | Immediately call hota hai | New function return karta hai |
// | Arguments separately               | Arguments array me        | Baad me call hota hai         |

// Q28.
// Output predict karein.

// const user={
//     name:"Hasan"
// };

// function greet(city){
//     console.log(this.name,city);
// }

// greet.call(user,"Karachi");

// Output

// Hasan Karachi

// Q29.
// Output batayein.

// const user={
//     name:"Ali"
// };

// function sayHello(country){
//     console.log(this.name,country);
// }

// const result=sayHello.bind(user);

// result("Pakistan");

// Output

// Ali Pakistan

// Final Mixed Question (30)

// Q30.
// Niche diye code ka exact output likhein aur har line explain karein.

// const user = {
//     name:"Hasan",
//     skills:["HTML","CSS"]
// };

// const copy={
//     ...user
// };

// copy.skills.push("JavaScript");

// console.log(user.skills);

// console.log(copy.skills);
// Output
// ["HTML","CSS","JavaScript"]

// ["HTML","CSS","JavaScript"]


// Is code me Shallow Copy hui hai ya Deep Copy?
// Shallow Copy.

// Is problem ko Deep Copy se kaise solve karenge?
// is tara:
// const copy = structuredClone(user);

// copy.skills.push("JavaScript");

// console.log(user.skills);
// // ["HTML","CSS"]

// console.log(copy.skills);
// // ["HTML","CSS","JavaScript"]

// Agar structuredClone() use karein to output me kya farq padega?
// Output:

// console.log(user.skills);
// // ["HTML","CSS"]

// console.log(copy.skills);
// ["HTML","CSS","JavaScript"]

// Kyunke structuredClone() nested arrays aur objects ki bhi deep copy banata hai, isliye copy me ki gayi changes original user ko affect nahi karta.