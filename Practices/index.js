// let a = 10;
// let b = 20;
// console.log(a+b);

// let baseRent = 7000;
// let maintainanceCharges = 2000;
// console.log(baseRent + maintainanceCharges,"Rs");

// let x = 23;
// let y = 43;
// console.log(x*y,"ans");

// x = 23;
// y = 43;
// console.log(x-y,"ans");


// x = 23;
// y = 43;
// console.log(x%y,"ans");

// x = 23;
// y = 43;
// console.log(x/y,"ans");

// x = 23;
// y = 43;
// console.log(x**y,"ans");

// let caloriesperserving = 200;
// let numberserving = 45;
// console.log(caloriesperserving*numberserving,"ans");

// let dailystudent = 20;
// let ailystudent= 100;
// console.log(dailystudent/ailystudent,"ans");

// let login = 5;
// console.log(`the login limet= ${login} mints last`)

// let score = 25;
// score +=10;
// console.log(`the bonus Point player scoure= ${score}`)

// let steps = 200;
// steps += 100;
// console.log(`the total steps for  is= ${steps}`)

// let price = 200;
// let cp = 100;
// price -= cp;
// console.log(`the total price of cp = ${price}`)

// let reduce = 100;
// reduce -= 50;
// console.log(`the Reduce remaining EMI count after paying one monthly installment = ${reduce}`)

// let totalinternetdata = 500;
// let totalfamilymembers = 6;
// totalinternetdata /= totalfamilymembers;
// console.log()

// let totalprofit = 1000;
// let totalpartner = 10;
// totalprofit /= totalpartner;
// console.log(`total share in money = ${totalprofit }`)


// let prompt = require("prompt-sync")();
// let i =  prompt("Enter your Shifg:");
//     if(i==0){
//         console.log("morning shift")
//     }else if(i==1){
//         console.log("afternoon shift")
//     }else if(i==2){
//         console.log("nigth shift")
//     }else{
//         console.log("No shift")
//     }


// console.log(7 == 7)
// console.log(7 == 8)
// console.log(null == false)
// console.log(null == undefined)
// console.log("" == false)
// console.log(7 == 70)
// console.log(0 == false)
// console.log(7 == "7")
// console.log(7 == "07")
// console.log(0 == {})
// console.log({} == null)
// console.log(7 != 7)
// console.log(7 === "7")
// console.log(7 !== "7")

// // true = 1
// let num1 = Number(true);
// console.log(num1)

// // false = 0
// let num2 = Number(false);
// console.log(num2)

// // null = 0
// let num3 = Number(null);
// console.log(num3)

// // undefind = NaN
// let num4 = Number(undefined);
// console.log(num4)

// // Empty Array = 0
// let num5 = Number([]);
// console.log(num5)

// // Empty object = NaN
// let num6 = Number({});
// console.log(num6)

// let enteredPIN = 112603;
// let storedPIN = 112603;
// console.log(`This is PIN = ${enteredPIN===storedPIN}`)

// let savedtheme = "dark";
// let currenttheme = "light";
// console.log(`The Theme is Same = ${savedtheme==currenttheme}`)

// let savedlanguagecode = "Python";
// let currentlanguagecode = "js";
// console.log(`The Fanil Result = ${savedlanguagecode != currentlanguagecode }`)

// let userAge = 18;
// let usernotequalAge = 20;
// console.log(`The Age is Not Equal to = ${userAge != usernotequalAge}`)

// let scannedproductID = "pra1230";
// let storedproductID =  "123abc";
// let verifyproductID = (scannedproductID === storedproductID) ;
// console.log(verifyproductID)

// let selectedpayment = "case"
// let savedpayment = "online"
// let Verifypayment = (selectedpayment  === savedpayment) ;
// console.log(`The Payment is = ${Verifypayment}`)

// let savedcountrycode = "+91";
// let selectedcountrycode = "+89"
// let isDifferent = (savedcountrycode !== selectedcountrycode);
// console.log(`The Country Code is = ${isDifferent}`)

// let roomTemperature = 28;
// let ACTemperature = 25;
// let isACTemperature = (roomTemperature >ACTemperature);
// console.log(isACTemperature)

// let StudentAttendance = 85;
// let StudentMinimumAttendance = 80;
// let isAttendance = (StudentAttendance > StudentMinimumAttendance);
// console.log(`The Student Attendance Percentage = ${isAttendance}`)

// let isEmailVerified = true;
// let isPhoneVerified = false;
// let Result = (isEmailVerified && isPhoneVerified );
// console.log(`The Verigied is = ${Result}`)

// console.log(null && 7);
// console.log(7 && undefined);
// console.log(0 && 5);             // 0 (first falsy)
// console.log(10 && 20);           // 20 (last truthy)
// console.log("a" && "b");         // "b"
// console.log("" && "b");          // "" (first falsy)
// console.log(false && "x");       // false
// console.log("x" && false);       // false


// for (let i = 1; i <= 30; i++) {
//     if (i % 3 === 0 && i % 7 === 0) {
//         break;
//     }
//     console.log(i)
// }

// for (let i = 1; i<=15; i++){
//     if(i%3 == 0){
//         continue;
//     }
//     console.log(i)
// }

// for (let i = 1; i<=20; i++){
//     if(i%2 == 0){
//         continue;
//     }
//     console.log(i)
// }



// function main() {
//     function helper() {
//         return "Helper function called";
//     }

//     return helper();
// }

// for (let i = 1; i <= 25; i++) {
//     if (Number.isInteger(Math.sqrt(i))) {
//         continue;
//     }
//     console.log(i);
// }




// for (let i = 5; i >= 1; i--) {
//   console.log(i);
// }

// let arr = [10, 20, 30, 40, 50];
// for (let i = arr.length - 1; i >= 0; i--) {
//   console.log(arr[i]);
// }



// for (let i = 80; i >= 8; i--) {
//     if(i%8 == 0){
//         console.log(i)
//     }
// }

// let arr = [10, 20, 30, 40, 50];
// let bag = ""
// for (let i = arr.length - 1; i >= 0; i--) {
//     bag+= arr[i] +" "
// }
//  console.log(bag);

// let text = "CodingGita";
// let reversedText = "";
// for (let i = text.length - 1; i >= 0; i--) {
//     reversedText += text[i];
// }
// console.log(reversedText);

// let Total = 1;
// for (let i = 5; i >= 1 ; i--){
//     Total = Total*i
// }
// console.log(Total)


// for (let i = 1; i <= 5; i++) {
//   let row = "";
//   for (let j = 1; j <= i; j++) {
//     row = row + "* ";
//   }
//   console.log(row);
// }


// for (let i = 1; i <= 5; i++) {
//   let row = "";
//   for (let j = 1; j <= 5; j++) {
//     row = row + "* ";
//   }
//   console.log(row);
// }

// for (let i = 1; i <= 5; i++) {
//   let row = "";
//   for (let j = 1; j <= i; j++) {
//     row = row + "* ";
//   }
//   console.log(row);
// }

// for (let i = 1; i <= 5; i++) {
//   let row = "";
//   for (let j = 1; j <= 5; j++) {
//     row = row + i + " ";
//   }
//   console.log(row);
// }

// for (let i = 1; i <= 5; i++) {
//   let row = "";
//   for (let j = 1; j <= i; j++) {
//     row = row + i + " ";
//   }
//   console.log(row);
// }

// for (let i = 1; i <= 5; i++) {
//   let row = "";
//   for (let j = 1; j <= i; j++) {
//     row = row + j + " ";
//   }
//   console.log(row);
// }


// let num = 1;
// for (let i = 1; i <= 3; i++) {
//   let row = "";
//   for (let j = 1; j <= 3; j++) {
//     row += num + " ";
//     num++;
//   }
//   console.log(row);
// }

// let num = 1;
// let row = "";
// for (let i = 1; i <= 3; i++) {
//   for (let j = 1; j <= 3; j++) {
//     row += num + " ";
//     num++;
//   }
// }
// console.log(row);



// for (let i = 1; i <= 4; i++) {
//   let row = "";
//   for (let j = 1; j <= 4; j++) {
//     row += (i * j) + " ";
//   }
//   console.log(row);
// }


// for(let i = 1; i<=10; i++){
//   let row = ""
//   for(let j = 1; j<=10; j++){
//     row += (i*j)+ " ";
//   }
//   console.log(row)
// }

// for (let i = 1; i <= 3; i++) {
//   let row = "";
//   for (let j = 1; j <= 3; j++) {
//     row += (i * 3 - (j - 1)) + " ";
//   }
//   console.log(row);
// }


//  let row = "";
// for (let i = 1; i <= 3; i++) {
//   for (let j = 1; j <= 3; j++) {
//     row += (i * 3 - (j - 1)) + " ";
//   }
// }
// console.log(row);


// for(let i = 1; i<=5; i++){
//     let bag = ""
//     for(let j = 1; j<=5; j++){
//         bag += "* "
//     }
//     console.log(bag)
// }


// for(let i = 1; i<=5; i++){
//     let bag = ""
//     for(let j = 1; j<=i; j++){
//         bag += "* "
//     }
//     console.log(bag)
// }



// for(let i = 1; i<=5; i++){
//     let bag = ""
//     for(let j = 1; j<=i; j++){
//         bag += j + " "
//     }
//     console.log(bag)
// }

// let num = 1;
// for (let i = 1; i <= 4; i++) {
//     let row = "";
//     for (let j = 1; j <= i; j++) {
//         row += num + " ";
//         num++;
//     }
//     console.log(row);
// }


// for (let i = 1; i <= 5; i++) {
//     let row = "";
//     for (let j = 1; j <= i; j++) {
//         if (j == 1 || j == i || i == 5) {
//             row += "* ";
//         } else {
//             row += "  ";
//         }
//     }
//     console.log(row);
// }


// for(let i = 5; i>=1; i--){
//     let bag = ""
//     for(let j = 1; j<=i; j++){
//         bag += "* "
//     }
//     console.log(bag)
// }

// for(let i = 5; i>=1; i--){
//     let bag = ""
//     for(let j = 1; j<=i; j++){
//         bag += i + " "
//     }
//     console.log(bag)
// }


// for(let i = 5; i>=1; i--){
//     let bag = ""
//     for(let j = 1; j<=i; j++){
//         bag +=  j+ " "
//     }
//     console.log(bag)
// }



// for(let i = 1; i<=5; i++){
//     let bag = ""
//     for(let j = 1; j<=i; j++){
//         bag += j + " "
//     }
//     console.log(bag)
// }



// for(let i = 5; i>=1; i--){
//     let bag = ""
//     for(let j = 1; j<=i; j++){
//         bag += j + " "
//     }
//     console.log(bag)
// }

// let num = 1;
// for (let i = 5; i >= 1; i--) {
//     let row = "";
//     for (let j = 1; j <= i; j++) {
//         row += num + j+ "  ";
//         num++;
//     }
//     console.log(row);
// }




// let matrix = [[10,20,30], [40,50,60], [70,80,90]];
// console.log(matrix[2][0])


// let matrix = [[10,20,30], [40,50,60], [70,80,90]];
// console.log(matrix[2][2])

// 0,1,1,2,3,5,8,...

// let arr=[0,1];
// let prev = 1;
// let prevToPrev=0
// for(let i=2;i<15;i++){
//     let fib_num = arr[prev]+arr[prevToPrev];
//     arr.push(fib_num);
//     prev+=1;
//     prevToPrev+=1;
// }
// console.log(arr)







// function reportCard(name, m1, m2) {
//     const total = m1 + m2;
//     const average = total / 2;
//     return { name, total, average };
// }

// const course = "JavaScript";
// function printCourse() {
//     console.log(course);
// }
// printCourse();

// function displayAge() {
//     const age = 20;
//     console.log(age);
// }
// displayAge();
// console.log(age);
// while (condition) {
//   // code
//   // update the condition (very important!)
// }


// let count = 5;
// while (count > 0) {
//   console.log(count);
//   count--;
// }

// let sum = 0;
// let i = 1;
// while (i <= 10) {
//   sum = sum + i;
//   i++;
// }
// console.log("Sum is => " + sum);



// let i = 1;
// while (i <= 4) {
//   console.log(i);
//   i++;
// }

// let i = 4;
// while (i >= 1) {
//   console.log(i);
//   i--;
// }


// let num = 1234;
// let reverse = 0;
// while (num > 0) {
//     let lastdigit = num % 10;
//     reverse = reverse * 10 + lastdigit;
//     num = Math.floor(num / 10);
// }
// console.log(reverse);





// function functionName(parameter1, parameter2, ...) {
//     // code to run
//     return result;
// }


// function greet(name) {
//     return "Welcome to CodingGita => " + name;
// }
// console.log(greet("prakash prajapat"));


// let greet = function(name){
//     return "Welcome to Nagaur => " + name
// };
// console.log(greet("Prakash Prajapat"))

// function area() {
//     a = 10
//     b = 5
//     return "Ther Total Answer is => " +  a * b
// }
// console.log(area());


// function multiply(a, b) {
//     return a * b;
// }
// console.log(multiply(5,10))


// function fullName(first, last) {
//     return first + " " + last
// }
// console.log(fullName("Prakash","Prajapat"))


// function Even(num) {
//     if(num % 2 == 0){
//         return true
//     }else{
//         return false
//     }
// };
// console.log(Even(2))


// function maxOfTwo(a, b) {
//     if(a > b){
//         return "larger Number => " + a
//     }else{
//         return "larger Number => " + b
//     }
// }
// console.log(maxOfTwo(2,1))


// function isPositive(num) {
//     return num > 0;
// }
// console.log(isPositive(10));
// console.log(isPositive(-5));

// function calu(x,y,z){
//     let avg = (x+y+z)/3;
//     return avg.toFixed(2);
// }
// let S1avg = calu(45, 75, 97);
// let S2avg = calu(48, 74, 87);
// console.log(S1avg, S2avg)


// function sumOfThree(a, b, c) {
//     return a + b + c;
// }
// console.log(sumOfThree(10, 20, 30));


// function showMarks() {
//     let marks = 90;
//     console.log(marks);
// }
// showMarks();
// console.log(marks); // Error: marks is not defined


// let batch = "CSE";
// function printBatch() {
//     console.log(batch);
// }
// printBatch(); // CSE


// function displayAge() {
//     const age = 20;
//     console.log(age); // 20
// }
// displayAge();
// console.log(age); // ReferenceError: age is not defined

// let course = "JavaScript";
// function printCourse() {
//     console.log(course);
// }

// printCourse();

// let x = 10;
// function myFunc(){
//     console.log(x)
// }
// myFunc();
// console.log(x);


// function processStudent(name, m1, m2, m3) {
//         let total = m1 + m2 + m3;
//         let avg = (total/3).toFixed(2);
//         return { total, average: total / 3 };
// }


// function checkPass(avg) {
//     if(avg>=40){
//         return "Pass"
//     }else{
//         return "Fail"
//     }
// };
// let result = checkPass(82) ;
// console.log(result)


// function checkPass(avg) { 
//   return avg >= 40 ? "Pass" : "Fail";
// }
// console.log(checkPass(80))


// function main() {
//     function helper() {
//         return "Helper function called";
//     }
//     return helper();
// }
// console.log(main());



// function calculatedimentions(r){
//     function findarea(r){
//         let area = 3.14*r*r;
//         return area.toFixed(2); 
//     };
// function findperameter(r){
//     let perameter = 2*(22/7)*r;
//     return perameter.toFixed(2)
// };
// let area = findarea(r);
// let perameter = findperameter(r);
// return `The area is cricle => ${area} & a perameter => ${perameter}`
// };
// console.log( calculatedimentions(3))





// var college = "CodingGita";
// function showCollege() {
//     console.log(college);
// }
// showCollege();       // CodingGita
// console.log(college); // CodingGita

// var name = "Prakash"; 
// function studentname() {
//     console.log(name); //Prakash
// }
// studentname(); // 85
// console.log(name); // Prakash


// function studentname() {
//     var name = "Prakash"; 
//     console.log(name); //Prakash
// }
// studentname(); // 85
// console.log(name); // Error: marks is not defined


// if (true) {
//     let name = "Prakash";
//     console.log(name); // Prakash
// }
// console.log(name); // ReferenceError: name is not defined

// function first() {
//     var number = 100;
// }
// function second() {
//     console.log(number);
// }
// first();
// second();

// let variable1 = "Hello";

// function functionOfVariable() {
//     let variable2 = "World";

//     console.log(variable1);
//     console.log(variable2);
// }

// functionOfVariable();

// console.log(variable1);

// function displayMarks() {
//     console.log(marks);
// }
// var marks = 75;
// displayMarks();

// var color = "Red";
// function showColor() {
//     var message = "Favorite color: ";
//     console.log(message + color);
// }
// showColor();
// console.log(color);
// console.log(message);

// function main(){
//     function inner(){
//         return "dwev"
//     }
//     console.log(inner());
//     return "Prakash"
// }
// console.log(main());


// function processStudent(name, m1, m2, m3) {
//     function calculate() {
//         let total = m1 + m2 + m3;
//         let average = total / 3;
//         return { total, average };
//     }

//     let { total, average } = calculate();
//     let result = m1 >= 33 && m2 >= 33 && m3 >= 33 ? "Pass" : "Fail";

//     return (`Student Name => ${name}\n` + `Marks => ${m1}, ${m2}, ${m3}\n` + `Total => ${total}\n` + `Average => ${average.toFixed(2)}\n` + `Result => ${result}\n`);
// }

// function compareAverages(avg1, avg2) {
//     if (avg1 > avg2) return "First average is higher";
//     if (avg2 > avg1) return "Second average is higher";
//     return "Both averages are equal";
// }

// console.log(processStudent("Prakash", 80, 75, 90));
// console.log(processStudent("Dev", 60, 70, 65));
// console.log(processStudent("Dev P", 30, 80, 75));

// console.log(compareAverages(81.67, 65.00));


// function generateReport(name, m1, m2, m3) {
//     let total = m1 + m2 + m3;
//     let average = total / 3;
//     let result = average >= 40 ? "Pass" : "Fail";
//     return ` Student Name => ${name}\n Total marks => ${total}\n Average => ${average.toFixed(2)}\n Result => ${result} `;
// }
// console.log(generateReport("Prakash", 80, 75, 90)); 
// console.log(generateReport("Dev", 30, 35, 25));


// let school = "Sunrise School";
// function showSchool() {
//     console.log(school)
// };
// function updateSchool() {
//     school = "Green Valley School"
// };
// showSchool();
// updateSchool();
// console.log(school);

// let variable1 = "Hello";
// function functionOfVariable() {
//     let variable2 = "World";
//     console.log(variable1);
//     console.log(variable2);
// }
// functionOfVariable();
// console.log(variable1);

// function calculateTotal() {
//     var first = 100;
//     var second = 200;
//     console.log(first + second);
// }
// calculateTotal();
// console.log(first);
//  // Output
//  // 300
//  // Error

// var number = 15;
// function test() {
//     var number = 25;
//     console.log(number);
// }
// test();
// console.log(number);

// function calculate() {
//     var result = 40;
//     result = result + 10;
//     console.log(result);
// }
// calculate();
// calculate();

// function calculateArea() {
//     let length = 8;
//     let width = 4;
//     let area = length * width;

//     console.log(area); 
// }
// calculateArea();

// function calculateArea() {
//     let length = 8
//     let width = 4
//     let area = length * width
//     console.log(area)
// }



// for(var i = 0; i <= 5; i++){
//     console.log(i)
// }
// console.log(i)



// for(let i = 0; i <= 5; i++){
//     console.log(i)
// }
// console.log(i)


// for(const i = 0; i <= 5; i++){
//     console.log(i)
// }
// console.log(i)


// function test() {
//     for (var i = 1; i <= 3; i++) {
//         console.log(i); // 1 2
//     }

//     console.log(i); //4
// }


// test();
// console.log(i); // ReferenceError: i is not defined


// var a = 10;
// console.log(a); //10


// console.log(a);
// var a = 10;  // undefined


// var a 
// console.log(a);  // undefined


//  console.log(a);
// let a = 10; // ReferenceError: Cannot access 'a' before initialization



// let x =  10;
// function outer(){
//     let y = 20;
//     function inner(){
//         let z = 30

//         console.log(z);
//         console.log(y);
//         console.log(x);
//     }

//     inner()
// }
// outer();


// A local variable can override a global variable with the same name.
// let a = 50;
// function test() {
//     let a = 90;
//     console.log(a)
// }
// test();
// console.log(a)

// let a = 50;
// function test() {
//     a = 90;
//     console.log(a)
// }
// test();
// console.log(a)


// var a = 50;
// function test() {
//    var a = 90;
//     console.log(a)
// }
// test();
// console.log(a)


// var a = 50;
// function test() {
//     a=90;
//     console.log(a)
// }
// test();
// console.log(a)


// const a = 50;
// function test() {
//    const a = 90;
//     console.log(a)
// }
// test();
// console.log(a)

// const a = 50;
// function test() {
//      a = 90;
//     console.log(a)
// }
// test();
// console.log(a)


//  function outer() {
//     let a = 20;
//     function inner() {
//         let b = 30;

//         console.log(b);
//         console.log(a);
//     }
//     inner();
// } 
// outer();


// function studentInfo() {
//    let name = "rakash Prajapat"
//    let course = "B.Tech CSE AI";

//     function display() {
//         console.log("Name =>", name);
//         console.log("Course =>",course)
//     }

//     display();
// }
// studentInfo();


//  const marks = [
//     [85, 90, 92], // Jenil
//     [70, 75, 80], // Arjun
//     [88, 82, 89]  // Krishna
// ];

// for (let i = 0; i < marks.length; i++) {
//     const studentMarks = marks[i];
//     const total = studentMarks[0] + studentMarks[1] + studentMarks[2];
//     const avg = total / 3;
//     console.log("Student " + (i + 1) + " average => " + avg + "  The Total => " + total);
// }



// let arr = [85, 90, 75, 95, 80];
// let highest = 0;
// let lowest = 100;
// let sum = 0;
// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > highest) {
//         highest = arr[i];
//     }
//     if (arr[i] < lowest) {
//         lowest = arr[i];
//     }
//     sum += arr[i];
// }
// let average = sum / arr.length;
// console.log("Highest Marks => ", [highest]);
// console.log("Lowest Marks => ", [lowest]);
// console.log("Total Marks => ",[sum]);
// console.log("Average Marks => ", [average]);


// let arr = [85, 90, 80, 95, 80];
// arr[2] = 85;
// console.log(arr);

// let arr = [5, 6, 7, 5, 9, 10];
// console.log(arr.length-1);

// let arr = [5, 6, 7, 5, 9, 10];
// for (let i = 0; i < arr.length; i++) {
//     console.log(arr[i]);
// }

// let i = 0;
// let arr = [5, 6, 7, 5, 9, 10];
// while (i < arr.length){
//     console.log(arr[i]);
//     i++;
// }


// let students = [1, 2, 3, 4, 5];

// for (let student of students) {
//     console.log(student);
// }

// let arr = [1, 2, 3, 4, 5];
// arr.push(6);
// console.log(arr);

// let arr = [1, 2, 3, 4, 5];
// arr.unshift(0);
// console.log(arr);

// let arr = [1, 2, 3, 4, 5];
// arr.pop();
// console.log(arr);

// let arr = [1, 2, 3, 4, 5];
// arr.shift();
// console.log(arr);

// const data = [100, "Hello", true, null];
// console.log(typeof(data[0]));

// let arr = [100, "prakash", "dev", true, null];
// for (let i = 0; i < arr.length; i++) {
//     console.log(typeof arr[i]);
// }


// let codingGitaStudents = [
//     ["Jenil", [85, 90, 92]],
//     ["Mahir", [78, 80, 75]],
//     ["Yashvi", [88, 92, 89]]
// ];

// for (let i = 0; i < codingGitaStudents.length; i++) {

//     let name = codingGitaStudents[i][0];
//     let marks = codingGitaStudents[i][1];

//     let total = marks[0] + marks[1] + marks[2];
//     let average = total / marks.length;

//     console.log("Name => ", name);
//     console.log("Marks => ", marks[0], marks[1], marks[2]);
//     console.log("Total => ", total);
//     console.log("Average => ", average);
//     console.log("**************************************************");
// }


// const attendance = [
//     ["Jenil", ["P", "P", "A", "P", "P"]],
//     ["Mahir", ["P", "A", "P", "P", "A"]],
//     ["Yashvi", ["P", "P", "P", "P", "P"]],
//     ["Arjun", ["A", "A", "P", "P", "A"]]
// ];
// let highestAttendence = 0;
// let topAttendence = ""
// for(let i=0; i<=attendance.length-1; i++){
//     let stName = attendance[i][0];
//     let stAttendence = attendance[i][1];
//     let c1=0
//     let c2=0;
//     for(let j=0; j<=stAttendence.length-1; j++){
//         stAttendence[j]=="P" ? c1++ : c2++;
//     }
//     let attPercentage = (c1/(c1+c2)) * 100;
//     if(attPercentage>highestAttendence){
//         highestAttendence = attPercentage
//         topAttendence = stName;
//     }
//     let status = attPercentage>=75 ? "Good" : "Low attendence";
//     console.log("Name => ", stName);
//     console.log("Present => ", c1);
//     console.log("Absent => ", c2);
//     console.log("Attendance => ", attPercentage);
//     console.log("Status => ", status);
//     console.log("----------------")
// }

// console.log("Highest Attendence => ", topAttendence)




// var students = ["Jenil", "Mahir"];
// students.push("Yashvi");
// console.log(students); // ["Jenil", "Mahir", "Yashvi"]

// let numbers = [];
// numbers.push(10);
// numbers.push(20);
// numbers.push(30);
// console.log(numbers);        // [10, 20, 30]
// console.log(numbers.length); // 3


//   var nums = [10, 20, 30];
// var removed = nums.pop();
// console.log(nums);     // [10, 20]
// console.log(removed);  // 30

// const languages = ["CSS", "JavaScript"];
// languages.unshift("HTML");
// console.log(languages);

// const Multiple = ["CSS", "JavaScript"];
// console.log(Multiple.unshift("HTML", "TypeScript"));
// console.log(Multiple);

// let arr = [10, 20, 30, 40];
// console.log(arr.shift());
// console.log(arr);

// const cities = ["Tokyo", "London", "Paris", "Sydney"];
// console.log(cities.shift());
// console.log(cities);

// const tasks = ["Email", "Report", "Meeting"];
// console.log(tasks.shift());
// console.log(tasks.pop());
// console.log(tasks);

// const fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes", "Pineapple"];
// console.log(fruits.indexOf("Mango")); // 2
// console.log(fruits.indexOf("Kiwi"));  // -1

// const repeatedFruits = ["Apple", "Banana", "Apple", "Orange"];
// console.log(repeatedFruits.indexOf("Apple")); // 0 

// const colors = ["Red", "Blue", "Red", "Green", "Red"];
// console.log(colors.lastIndexOf("Red")); // 4

// const numbers = [10, 20, 30, 20, 40];
// console.log(numbers.indexOf(20));     // 1
// console.log(numbers.lastIndexOf(20)); // 3

// const friends = ["Rahul", "Amit", "Rohit", "Vikas"];
// const name = "Amit";
// if (friends.includes(name)) {
//     console.log(name + " Present");
// } else {
//     console.log(name + " Not Present");
// }

// const data = ["Prakash", "Dev", "Rohit", 10, 20, 30];
// console.log(data.includes("Dev")); // true
// console.log(data.includes("Sumit")); // false
// console.log(data.includes(20)); // true
// console.log(data.includes(50)); // false

// const numbers = [10, 20, 30, 40, 50];
// console.log(numbers.reverse());
// console.log(numbers.reverse());

// const studentNames = ["Rahul", "Aarav", "Zoya", "Meera", "Kiran"];
// console.log(studentNames.sort());

// let arr = ["Python", "Java", "JavaScript", "C++"];
// console.log(arr.join("//"))

// var arr1 = [1, 2];
// var arr2 = [3, 4];
// console.log(arr1.concat(arr2));

// let arr1 = [10, 20, 30];
// let arr2 = [40, 50, 60];
// let arr3 = [70, 80, 90];
// console.log(arr1.concat(arr2, arr3));
// console.log("Array 1 => ", arr1);
// console.log("Array 2 => ", arr2);
// console.log("Array 3 => ", arr3);

// var arr = [1, 2, 3];
// console.log(arr.toString()); // "1,2,3"

// var arr = [1, 2, 3, 4];
// console.log(arr.fill("Dev"))

// var nums = [5, 10, 15, 20, 25, 30];
// console.log(nums.slice(2, 5));
// console.log("arr = >", nums);

// var arr = [1, 4, 5];
// arr.splice(1, 0, 2, 3);
// console.log("New Arr => ",arr)


// const person = {
//     name: "John",                    // String
//     age: 25,                         // Number
//     isStudent: true,                 // Boolean
//     hobbies: ["reading", "coding"],  // Array
//     address: {                       // Nested object
//         city: "Delhi",
//         pincode: 110001
//     },
//     greet: function() {              // Method (function)
//         return "Hello, " + this.name;
//     }
// };

// console.log(person.name);        // John
// console.log(person.hobbies[0]);  // reading
// console.log(person.address.city);// Delhi
// console.log(person.greet());     // Hello, John


// function Book(name, author){
//     this.name = name;
//     this.author = author;
// }
// let book1 = new Book("Dev","Prakash")
// let book2 = new Book("Godara","Prajapat")
// console.log("book1 =>",book1,"book2 =>",book2)

// const stu = {
//     name: "Dev",
//     city: "Nagaur"
// }
// console.log(stu.name)
// console.log(stu.city)



//    const cart = [
//     ["Laptop", 45000, 1],
//     ["Mouse", 800, 2],
//     ["Keyboard", 1500, 1],
//     ["Headphones", 2500, 1]
// ];
// let grandTotal = 0;
// for (let i = 0; i < cart.length; i++) {
//     let name = cart[i][0];
//     let price = cart[i][1];
//     let quantity = cart[i][2];
//     let itemTotal = price * quantity;
//     console.log("Product => ", name);
//     console.log("Price => ", price);
//     console.log("Quantity => ", quantity);
//     console.log("Item Total => ", itemTotal);
//     console.log("");
//     grandTotal = grandTotal + itemTotal;
// }
// console.log("Grand Total => ", grandTotal);
// if (grandTotal > 50000) {
//     let discount = grandTotal * 10 / 100;
//     let finalAmount = grandTotal - discount;
//     console.log("Discount => ", discount);
//     console.log("Final Payable Amount => ", finalAmount);
// } else {
//     console.log("Final Payable Amount => ", grandTotal);
// }

// const attendance = [
//     ["Jenil", ["P", "P", "A", "P", "P"]],
//     ["Mahir", ["P", "A", "P", "P", "A"]],
//     ["Yashvi", ["P", "P", "P", "P", "P"]],
//     ["Arjun", ["A", "A", "P", "P", "A"]]
// ];
// let highestAttendence = 0;
// let topAttendence = ""
// for(let i=0; i<=attendance.length-1; i++){
//     let stName = attendance[i][0];
//     let stAttendence = attendance[i][1];
//     let c1=0
//     let c2=0;
//     for(let j=0; j<=stAttendence.length-1; j++){
//         stAttendence[j]=="P" ? c1++ : c2++;
//     }
//     let attPercentage = (c1/(c1+c2)) * 100;
//     if(attPercentage>highestAttendence){
//         highestAttendence = attPercentage
//         topAttendence = stName;
//     }
//     let status = attPercentage>=75 ? "Good" : "Low attendence";
//     console.log("Name => ", stName);
//     console.log("Present => ", c1);
//     console.log("Absent => ", c2);
//     console.log("Attendance => ", attPercentage);
//     console.log("Status => ", status);
//     console.log("----------------")
// }
// console.log("Highest Attendence => ", topAttendence)

// const student = {
//     name : "Prakash Dev",
//     Age : 18,
//     "last name" : "Prajapat",
//     email : "Prakash.Prajapat.cg@gmail.com"
// }
// console.log(student.name);
// console.log(student.Age);
// console.log(student["last name"]);
// let key = "email";
// console.log(student[key])

// let car1 = {
//     brand : "TATA",
//     model : "Nexon",
//     year : 2026
// }
// let car2 = new Object();
//   car2.brand = "TATA";
//    car2.model = "Nexon";
//   car2.year = 2027
// console.log(car1)

// const student = {
//     name: "Prakash Dev",
//     age: 18
// };
// student.course = "CSE";
// student["batch"] = "2025";
// student["email => "] = "Prakash.Prajapat.cg@gmail.com";
// student["Total % => "] = 98;
// student["Semester => "] = 1;
// let keyName = "behaviour";
// student[keyName] = "V.Good";
// console.log(student);

// const person = {};
// person.name = "Prakash";
// person.age = 18;
// person.city = "Nagaur";
// console.log(person);

// const person = {};
// person.name = "Prakash";
// person.age = 18;
// person.city = "Nagaur";
// person["full name"] = "Prakash Dev";
// console.log(person);

// const student = {
//     name: "Prakash",
//     age: 18,
//     course: "CSE"
// };
// student.age = 19;
// student["name"] = "Prakash Dev";
// console.log(student);


// const student = {
//     name: "Prakash",
//     age: 18,
//     course: "JavaScript"
// };
// console.log("Before => ", student);
// student.age = 19;
// student["name"] = "Prakash Dev";
// console.log("After => ", student);

// student.course = "Python";
// console.log("Course => ", student.course)

// const student = {
//     name: "Prakash Dev",
//     age: 18,
//     course: "CSE"
// };
// delete student.age;
// console.log(student);   

// const studentRecord = {
//     name: "Prakash Dev",
//     age: 18,
//     course: "JavaScript"
// };
// delete studentRecord.age;
// console.log(studentRecord);


// const product = {
//     name: "Laptop",
//     colors: ["Black", "Silver", "Gray"],
//     manufacturer: {
//         name: "TechCorp",
//         country: "Japan"
//     }
// };
// product.getDetails = function() {
//     return `${this.name} is made by ${this.manufacturer.name}`;
// };
// console.log(product.getDetails());
// console.log("Manufacturer's country => ", product.manufacturer.country);
// console.log("Second color => ", product.colors[1]); 


// const course = {
//     title: "JavaScript",
//     duration: 30,
//     topics: ["Basics", "Functions", "Scope", "Arrays"],
//     instructor: {
//         name: "Prakash Dev",
//         experience: 12
//     },
//     getInfo: function() {
//         return this.title + " by " + this.instructor.name;
//     }
// };
// console.log(course.getInfo());


// const person = {
//     "first name": "Prakash",
//     "last name": "Dev",
//     getFullName: function() {    // Method => getfullname
//         return this["first name"] + " " + this["last name"];  
//     }
// }
// console.log(person.getFullName());


// const person = {
//     age: 17,
//     isAdult: function() {
//         return this.age >= 18;
//     }
// };
// console.log(person.isAdult()); // false
// person.age = 18;
// console.log(person.isAdult()); // true
// person.age = 25;
// console.log(person.isAdult()); // true

// const student = {
//     name: "Prakash Dev",
//     age: 18,
//     course: "CSE With AI",
//     isEnrolled: true
// };
// for (const key in student) {
//     console.log(key + " => " + student[key]);
// }

// let Count = 0;
// for (const key in student) {
//     Count++;
// }
// console.log("Total properties => ", Count); // 4


// const student = {
//     name: "Prakash Dev",
//     address: {
//         city: "Nagaur",
//         pincode: 341001,
//         k:{
//             name:"Prakash",
//             age:18
//         }
//     }
// };
// console.log(student.address.city);
// console.log(student.address.k.name);
// for (let key in student.address) {
//     console.log(key + " => ", student.address[key]);
// }


// const company = {
//     name : "Prajapat Tech",
//     address: {
//         city: "Nagaur",
//         pincode: 341001
//     },
//     employees: ["Asha", "Ravi", "Neha"]
// };
// console.log("City => ", company.address.city);
// console.log("First employee => ", company.employees[0]);
// for (const key in company.address) {
//     console.log(key + " => " +company.address[key]);
// }

// const students = [
//     { name: "Neha", marks: 85 },
//     { name: "Raj", marks: 90 },
//     { name: "Amit", marks: 92 }
// ];

// for (let i = 0; i < students.length; i++) {
//     let c = students
//     console.log(c[i].name, " => ", c[i].marks);
// }

// const products = [
//     { name: "Laptop", price: 799.99 },
//     { name: "Headphones", price: 49.99 },
//     { name: "Keyboard", price: 29.99 },
//     { name: "Mouse", price: 19.99 }
// ];

// for (const product of products) {
//     console.log(`${product.name} =>  $${product.price}`);
// }

// let h = 0
// let t = ""
// const students = [
//     { name: "Neha", marks: 85 },
//     { name: "Raj", marks: 90 },
//     { name: "Amit", marks: 92 }
// ];

// for (let i = 0; i < students.length; i++) {
//     let c = students[i]
//     if(c.marks>h){
//         t = c.name
//         h = c.marks
//     }
// }
// console.log(h,t)

// (a) Object — one employee has related details stored as named properties.
// (b) Array — a shopping cart contains multiple items in an ordered collection.
// (c) Array — city names form a list of multiple values.

// const book = {
//     title: "The Hobbit",
//     author: "J.R.R. Tolkien",
//     pages: 310
// };
// const books = [
//     { title: "1984", author: "George Orwell", pages: 328 },
//     { title: "Pride and Prejudice", author: "Jane Austen", pages: 432 },
//     { title: "The Little Prince", author: "Antoine de Saint-Exupéry", pages: 96 }
// ];
// console.log(book);
// console.log(books);


// const s = {
//     name: "Prakash Dev",
//     age: 18,
//     course: "CSE"
// };
// console.log("name" in s);           // true
// console.log("marks" in s);          // false



// const student = {
//     name: "Prakash Dev",
//     age: 20,
//     course: "JavaScript",
//     city: "Nagaur"
// };
// console.log("Keys => ", Object.keys(student));
// console.log("Values => ", Object.values(student));
// console.log("Entries => ", Object.entries(student));

// if ("age" in student) {
//     console.log(student.age);
// } else {
//     console.log("Age not found");
// }

// const student = {
//     name: "Sarah",
//     scores: [85, 92, 88],
//     getAverage: function() {
//         let total = 0;
//         for (let i = 0; i < this.scores.length; i++) {
//             total += this.scores[i];
//         }
//         return total / this.scores.length;
//     }
// };
// console.log(student.getAverage());

// const student = { name: "Rohan" };
// const key = "name";
// console.log(student.key);   // undefined (wrong)
// console.log(student[key]);  // Rohan (correct)

// let person = {
//     name: "Prakash",
//     age: 18,
//     isStudent: true,
//     hobbies: ["Coding", "Cricket", "Reading"],
//     address: {
//         city: "Surat",
//         state: "Gujarat"
//     }
// };
// console.log(person);

// let student = {
//     name: "Prakash",                
//     age: 18,                        
//     isStudent: true,                
//     subjects: ["HTML", "CSS"],     
//     address: {                      
//         city: "Surat"
//     },
//     greet: function() {             
//         console.log("Hello!");
//     }
// };
// console.log(student);
// student.greet();

// const student = {
//   scores: [70, 80, 90],
//   getTotal: function () {
//     let total = 0;
//     for (const score of this.scores) {  
//       total += score;
//     }
//     return total;
//   }
// };
// console.log(student.getTotal());

// let a = 10;
// let b = a;
// b = 40;
// console.log(a)
// console.log(b)

// var x = 50;
// var y = x;
// y = 100;
// x = 1;
// console.log(x);
// console.log(y);

// let a = [1,2,3];
// let b = a;
// b[1] = 4;
// console.log(a)

// const person = {
//   name: "Prakash",
//   age: 25
// };
// const anotherPerson = person;
// console.log(person === anotherPerson); // true

// var student1 = {
//     name: "Arvind",
//     age: 18
// };
// var student2 = student1;  
// student2.name = "Prakash Dev";
// student2.city = "Nagaur"
// console.log(student1); // "Prakash Dev"

// var person1 = { city: "Ahmedabad" };
// var person2 = person1;
// person2.city = "Surat";
// console.log(person1.city);


// let arr1 = [5, 10, 15];
// let arr2 = arr1;
// arr2[0] = 100;
// console.log(arr1)

// let s1 = {
//     name: "Dev"
// }
// let s2 = s1;
// s2.name = "Prakash"
// console.log(s1)

// let arr = ["Ashok","2","3"];
// let arr1 = arr
// arr[1] = "Dev"
// arr1.push("Prakash")
// console.log(arr)

// function greet(stu){
//     stu.name = "Dev";

// }
// let user = {
//     name: "Praksha"
// }
// greet(user)
// console.log(user)

// let g = "d";
// g[0]="g";
// cons

// let s1 = {name:"dev", marks:100}
// let s2 = {age:18}
// Object.assign(s1,s2);
// console.log(s1)


// let profile = {
//     username:"Dev123"
// }
// let profile2 = {...profile}
// profile2.username = "Prakash123"
// console.log(profile)

// let obj = {
//     age: 18
// }
// let obj1 = {}
// obj1.age = obj.age;
// obj1.age = 20
// console.log(obj, obj1)

// let arr1= [10, 20, 30]
// var arr2 = [...arr1];
// arr2[0] = 99;
// console.log(arr1, arr2);       

// let person = {
//     name: "Ravi",
//     age: 23,
//     city: "Jaipur"
// };
// let personJSONSTR = `{
//     "name": "Ravi",
//     "age": 23,
//     "city": "Jaipur"

// }`
// console.log(person)
// console.log(personJSONSTR)

// var s = { name: "Sneha", marks: 91 };
// var jsonStr = JSON.stringify(s);
// console.log(jsonStr);  

// var student = {
//     name: "Rohan",
//     address: {
//         city: "Pune",
//         pincode: 411001
//     }
// };
// console.log(student.address.city);           
// console.log(student["address"]["pincode"]);  

// let students = [
//     { name: "Meera", marks: 88 },
//     { name: "Kabir", marks: 76 },
//     { name: "Ananya", marks: 92 }
// ];
// var toppers = [];
// for (var i = 0; i < students.length; i++) {
//     if (students[i].marks >= 85) {
//         toppers.push(students[i]);
//     }
// }
// console.log(toppers)

// let students = [
//     { name: "Meera", marks: 88 },
//     { name: "Kabir", marks: 76 },
//     { name: "Ananya", marks: 92 }
// ];
// let d = students.sort(function(a, b) {
//     return a.marks - b.marks;
// });
// console.log(d)


// let students = [
//     { name: "Meera", marks: 88 },
//     { name: "Kabir", marks: 76 },
//     { name: "Ananya", marks: 92 }
// ];
// let d = students.sort(function(a, b) {
//     return b.marks - a.marks;
// });
// console.log(d)



// let num = parseInt(prompt("Enter Your Number => "))
// let a = 10
// let b = 0
// try {
//    if(b==0){
//     throw "Dev"
//    }
//    console.log(a/b);
// } catch (error) {
//     console.log(error)
   
// }



// function divide(a, b) {
//   if (b === 0) {
//     throw "Cannot divide by zero";
//   }
//   return a / b;
// }

// try {
//   console.log(divide(10, 0));
// } catch (error) {
//   console.log("Caught:", error);
// }

// let num = parseInt(prompt("ENTER A NUMBER:"));

// try {
//     if (isNaN(num)) {
//         throw {
//             err_code: 403,
//             message: "TAKE A VALID input(number)"
//         };
//     }

//     console.log("User took a valid number", num);

// } catch (error) {
//     console.log(error.err_code);
//     console.log(error.message);
// }

// let a = '10';
// let b = 20;

// try {
//     if (typeof a != 'number' || typeof b != 'number') {
//         throw {
//             message: "Both operands should be numbers!",
//             code: 505
//         };
//     }

//     console.log(a + b);

// } catch (err) {
//     console.log(err.code);
//     console.log(err.message);
// }

// let prompt = require("prompt-sync")();
// let a = Number(prompt("Enter a valid Number 1: "));
// let b = Number(prompt("Enter a valid Number 2: "));
// try {
//     if (typeof a != 'number' || typeof b != 'number') {
//         throw {
//             message: "Both operands should be numbers!",
//             code: 505
//         };
//     }

//     console.log(a + b);

// } catch (err) {
//     console.log(err.code);
//     console.log(err.message);
// }


// let prompt = require("prompt-sync")();

// let a = Number(prompt("Enter a valid Number 1 => "));
// let b = Number(prompt("Enter a valid Number 2 => "));

// // console.log(a * b);

// try {
//     if (typeof a != "number" || typeof b != "number") {
//         throw { message: "Both operands should be numbers!", code: 505 };
//     }

//     console.log(a * b);

// } catch (err) {
//     console.log(err.code);
//     console.log(err.message);
// }

// function test() {
//     try {
//         return (username);
//     } catch (err) {
//         return (err.message);
//     } finally {
//         console.log("Task completed!");
//     }

//     console.log("End");
// }
// console.log(test());

// let marks = [80, 90, 70];
// for (let i = 1; i <= marks.length; i++) {  // Starts from 1 → wrong
//   console.log(marks[i]);
// }


// const greet = () => {
//     console.log("Hello Students!");
// };
// greet();

// let welcome = () => {
//     console.log("Welcome to JavaScript");
// }
// welcome();

// const add = (a, b) => {
//     console.log(a + b);
// };
// add(15, 25);

// const square = num => {
//     console.log(num * num);
// };
// square(5);


// const g = ( ) => {
//     return "Dev"
// };
// console.log(g());

// const g = ( ) => "Dev"
// console.log(g());

// const getStudent = () => ({name: "Rahul",age: 20});
// console.log(getStudent());

// const greet = (name = "Dev") => {
//     console.log("Hello " + name);
// };
// greet("Prakash");
// greet();

// const numbers = [10, 20, 30, 40];
// numbers.forEach(num => {
//     console.log(num);
// });



// const employees = [
//     {id: 1, name: "Rahul", department: "IT", salary: 50000},
//     {id: 2, name: "Amit", department: "HR", salary: 35000},
//     {id: 3, name: "Priya", department: "IT", salary: 75000},
//     {id: 4, name: "Neha", department: "HR", salary: 45000},
//     {id: 5, name: "Raj", department: "Sales", salary: 60000},
//     {id: 6, name: "Simran", department: "IT", salary: 90000},
//     {id: 7, name: "Karan", department: "Sales", salary: 40000}
// ];

// let result = {};

// for (let i = 0; i < employees.length; i++) {
//     let d = employees[i].department;

//     if (result[d] == undefined) {
//         result[d] = {total: 0, count: 0, highest: 0, name: ""};
//     }

//     result[d].total += employees[i].salary;
//     result[d].count++;

//     if (employees[i].salary > result[d].highest) {
//         result[d].highest = employees[i].salary;
//         result[d].name = employees[i].name;
//     }
// }

// for (let d in result) {
//     console.log(d);
//     console.log("Total Salary => ", result[d].total);
//     console.log("Average Salary => ", result[d].total / result[d].count);
//     console.log("Highest Paid => ", result[d].name);
// }


// let arr = [1,4,9,16,25];
// arr.forEach((ele,idx,arr) => {
//     console.log(ele**(1/2))
// })
// console.log(arr)


// const colors = ["Red", "Green", "Blue"];
// colors.forEach((color, index, arr) => {
//     console.log(color, index, arr);
// });

// let arr = [1,2,3,4]
// let n = arr.forEach(num=>{
//     return num**2
// })
// console.log(n)


// const numbers = [1, 2, 3, 4];
// const squares = numbers.map(num => num * num);
// console.log(squares);

// const numbers = [1, 2, 3, 4];
// const squares = numbers.map(num => num * num);
// console.log(squares);


// let f = ["Apple", "Mango", "Orange"];
// let data = f.map(fr=> fr.toUpperCase())
// console.log(data)

// let cart = {st:[{name:"Dev",age:13},{name:"Dev",age:14},{name:"Dev",age:15}]}
// cart.st.forEach((ele,ind,arr)=>{
//     console.log("The st => ", ind+1, "The Age => ",ele.age,)
// })

// let stname = cart.Position.st.map(sts=>st.name);
// console.log(stname)

// const cities = [1,2,3,4,5,6,7,8,9,10];
// let f = Array.f(num=>num%2!=0);
// console.log(f)


// const cities = ["Ahmedabad", "Surat", "Rajkot", "Vadodara"];
// const result = cities.filter((city, index, arr) => {
//     return index % 2 === 0;
// });
// console.log(result);


// let cart = {st:[{name:"Dev",age:13},{name:"Dev",age:14},{name:"Dev",age:15}]}
// cart.st.forEach((ele,ind,arr)=>{
//     console.log("The st => ", ind+1, "The Age => ",ele.age,)
// })

// let prompt = require("prompt-sync")();
// let inputstr = prompt("Enter Your Number => ")
// let arr = inputstr.split(" ").map(Number)
// console.log(arr);


// let n = [10, 20, 30, 40];
// let total = n.reduce((sum, num) => {
//     return sum + num;
// }, 0);
// console.log(total);

// let nums = [78,77,66,99,88,100];
// let max = nums.reduce((acc,curr)=>{
//     return curr > acc ? curr : acc;
// }, 0);
// console.log(max)

// const cart={
//   products:[
//     {name:"Samsung TV",price:25000,rating:4.5},
//     {name:"Redmi SmartPhone",price:33000,rating:4.1},
//     {name:"LG Fridge",price:40000,rating:4.9}
//   ]
// }
// let product=cart.products.reduce((acc,curr)=>{
//   acc.push(curr.name);
//   return acc;
// },[])
// console.log(product)

// const Cart = {
//   products: [
//     { name: "Samsung TV", price: 25000, rating: 4.5 },
//     { name: "Redmi SmartPhone", price: 33000, rating: 4.1 },
//     { name: "LG Fridge", price: 40000, rating: 4.9 }
//   ]
// };

// const productNames = cart.products.reduce((names, product) => {
//   names.push(product.name);
//   return names;
// }, []);

// console.log(productNames);

// let studentName = "krishnakant";
// let studentArr = studentName.split("");
// let freqObj = studentArr.reduce((acc, curr, index, arr) => {
//     if (acc[curr] === undefined) {
//         acc[curr] = 1;
//     }
//     else {
//         acc[curr]++;
//     }
//     return acc;
// }, {});
// console.log(freqObj);

// let subjects = ["html","css","Python","js"];
// let [sub1, sub2, sub3, sub4] = subjects;
// console.log(sub3,sub1)

// let m = [99,100,90];
// let [maths,chemistr,physics] = m;
// console.log(chemistr)

// let m = [99,100,90];
// let [maths,physics] = m;
// console.log(maths, "," ,physics)

// let m = ["Prakash","Dev","Ashok","Praveen"];
// let [ ,s2,s3 ] = m;
// console.log(s2,s3)

// let arr = ["Prakash Dev"];
// let [name, age = 18] = arr;
// console.log(name, "," ,age); 

// let a = 10;
// let b = 20;
// [a, b] = [b, a];
// console.log("a =>" ,a, "," ,"b =>" ,b);

// let students = ["Dev", "Arjun", "Prakash", "Ashok"];
// let [first, second, ...others] = students;
// console.log(others, "," ,first); 

// let student = {
//   name: "Prakash Dev",
//   age: 18,
//   branch: "CSE in AI"
// };
// let { name, age, branch, address} = student;
// console.log(name, "," ,age, "," ,branch, "," ,address);


// let student = {
//   name: "Prakash Dev",
//   age: 18,
//   branch: "CSE in AI"
// };
// let { name: studentName, age: studentAge } = student;
// console.log(studentName);

// let student = { name: "Yashvi" };
// let { name, branch = "CSE" } = student;
// console.log(branch); 

// let student = {
//   name: "Dev",
//   marks: {
//     math: 90,
//     physics: 88
//   }
// };
// let { name, marks: { math, physics } } = student;
// console.log(name, "," ,math, "," ,physics);

// function g({age,name}){
//     console.log("the user",name,"is",age);
// }
// let u = {
//     name: "Dev",
//     age:15
// }
// g(u); 


// let name = "Prakash";
// let city = "Nagaur";
// console.log(`The student ${name} is from ${city}.`)

// let a = 90;
// let b = 95;
// let Total = a + b;
// console.log(` The student gets a =>  ${a}, marksin maths & =>  ${b}, marks in science & => ${Total} Total marks `)

// let m = `How Are You Dev\n I Am Fine Prakash`;
// console.log(m)

// let h = `<h2>Hey <em style="color:red">Folks</em></h2>`
// document.body.innerHTML="h"

// let html = ["HTML", "Tags"];
// let css = ["CSS", "Selectors"];
// let topics = [...html, ...css];  
// console.log(topics)

// let arr = [1, 2, 3];
// let result = [-1,0, ...arr, 4]; 
// console.log(result)

// let name = "Prakash Dev";
// let letters = [...name];
// console.log(letters)

// let student = { name: "Prakash Dev", age: 18 };
// let newStudent = { ...student,city: "Nagaur" };
// console.log(newStudent)

// let student = { name: "Prakash Dev", age: 18 };
// let newStudent = {City:"Nagaur",School:"Kamdhenu"};
// let s = {...student,...newStudent}
// console.log(s)

// let student = { name: "Prakash Dev", age: 19 };
// let updated = { ...student, age: 18, branch: "CSE" };
// console.log(updated)

// let get = (m,n,o)=>{
//     console.log(`The g ${m},${n},${o}`)
// }
// let marks = [10,20,30]
// get(...marks)

// let m = [85, 92, 78]
// console.log(Math.max(...m));  

// let m = [85, 92, 78]
// let k = [l, ...o] = m
// console.log(o,l);  

// let student = {name: "Prakash Dev",age: 18,branch: "CSE",city: "Ahmedabad"};
// let { name, ...details } = student;
// console.log(name);    
// console.log(details);  

// const greet = () => {
//     console.log("Hello Students!");
// };
// greet();


// const name = "Prakash Dev";
// const age = 19;

// const student = {
//   name: name,
//   age: age
// };
// console.log(student)

// const name = "Prakash Dev";
// const age = 19;

// const student = {
//   name,
//   age
// };
// console.log(student)

// function c(b,m,t){
//     return {b,m,t};
// }
// let c1 = c("T","f","p")
// console.log(c1)

// const student = {
//     name:"Prakash Dev",
//   greet() {
//     return `Hi, I Am ${this.name}`
//   }
// };
// console.log(student.greet())

// const student = {
//     name:"Prakash Dev",
//   greet:()=> {
//     return `Hi, I Am ${this.name}`
//   }
// };
// console.log(student.greet())

// const key = "age";
// const student = {
//   name: "Prakash Dev",
//   [key]: 18
// };
// console.log(student); 

// const n = 1;
// const obj = {
//   ["item" + (n)]: "Laptop",
//   ["item" + (n + 1)]: "Keyboard"
// };
// console.log(obj)

// const name = "Prakash Dev";
// const age = 18;
// const subject = "Maths";
// const student = {
//   name,              
//   age,
//   [subject]: 90,     
//   greet() {            
//     console.log(`Hi, I am ${this.name}`);
//   }
// };
// student.greet();


let pi = 3.14
 export function greet(){
    console.log("Prakash Dev")
}
export let n = 20;
export default pi;












// import say, { get, a, b} from "./ou.js";
// console.log(get());
// console.log(say());
// console.log(a);
// console.log(b)