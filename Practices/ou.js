// import pi,{greet,n} from "./index.js";
// console.log(pi)
// greet()
// console.log(n)

// class ClassName {
//     constructor() {
//         // properties
//     }

//     method1() {
//         // method logic
//     }
// }

// class s{
//     constructor(name,age,city) {
//         this.book1 = name;
//         this.book2 = age;
//         this.book3 = city;
//     }

//     introduce() {
//         console.log(`Hi,I am ${this.name}. and I am ${this.age} year old. the living in ${this.city} (Rajasthan.)`)
//     }
// }
// let s1 = new s("Prakash Dev",18,"Nagaur")
// console.log(s1)
// s1.introduce();


// class s{
//     constructor(book1,book2,book3) {
//         this.book1 = book1;
//         this.book2 = book2;
//         this.book3 = book3;
//     }

//     introduce() {
//         console.log(`Hi,my classbook1 ${this.book1}. and classbook2 ${this.book2} and classbook3 ${this.book3}`)
//     }
// }
// let s1 = new s("Hindi","Physics","Chemistry")
// console.log(s1)
// s1.introduce();
// console.log(s1.book1)

// class product{
//     constructor(name,price) {
//         this.name = name;
//         this.price = price;
//     }

//     displayDetails() {
//         console.log(`Hi,my product Name => ${this.name}. and price =>  ${this.price}.`)
//     }
// }
// let s1 = new product("Laptop","96,000 Rs.")
// console.log(s1)
// s1.displayDetails();
// console.log(s1.name,",",s1.price)


// class Person {
//     constructor(name, age) {
//         this.name = name;
//         this.age = age;
//     }

//     introduce() {
//         console.log(`Name =>  ${this.name}`);
//         console.log(`Age =>  ${this.age}`);
//     }
// }
// class Student extends Person {
//     // study() {
//     //     console.log(`${this.name} is studying`);
//     // }
// }
// const s1 = new Student("Rahul", 21);
// console.log(s1.name, ",", s1.age)
// s1.introduce();

// class BankAccount {
//     constructor(accHolder,balance) {
//         this.accHolder = accHolder;
//         this.balance = balance;
//     }

//     deposit(amont) {
//         this.balance += amont;
//     }

//     withdrawn(amount){
//         if(this.balance > 0 && amount <= this.balance){
//             this.balance -= amount;
//         }else{
//             console.log("I")
//         }
//     }

//     checkBalance(){
//         return this.balance
//     }
// }
// const b1 = new  BankAccount("Vinod", 50000);
// console.log(b1.accHolder, ",", b1.balance)
// b1.deposit(5000);
// console.log(b1.balance)
// console.log(b1.checkBalance())
// b1.withdrawn(55000);
// console.log(b1.checkBalance())

// class  Vehicle{
//     constructor(br,mo){
//         this.br = br;
//         this.mo = mo;
//     }
//     start(){
//         console.log("Vehicle Started!")
//     }
// }

// class Car extends  Vehicle{
//     drive(){
//         console.log("Drive is driving a Car")
//     }
// }
// let c1 = new Car("TATA","Nexon")
// console.log(c1.br,c1.mo)
// c1.start();
// c1.drive();

// class Person {
//     constructor(name, age) {
//         this.name = name;
//         this.age = age;
//     }
// }

// class Student extends Person {
//     constructor(name, age, course) {

//         super(name, age);

//         this.course = course;
//     }

//     display() {
//         console.log(this.name);
//         console.log(this.age);
//         console.log(this.course);
//     }
// }

// const s1 = new Student("Prakash Dev", 18, "B.Tech CSE");
// s1.display();
// console.log(s1.course)


// class Employee {
//     constructor(name, e, d) {
//         this.name = name;
//         this.e = e;
//         this.d = d;
//     }

//     displayDetails() {
//         console.log("Name :- ", this.name);
//         console.log("Employee ID :- ", this.e);
//         console.log("Department :- ", this.d);
//     }
// }

// class Manager extends Employee {
//     constructor(name, e, d, teamSize) {
//         super(name, e, d);
//         this.teamSize = teamSize;
//     }

//     displayDetails() {
//         super.displayDetails();
//         console.log("Team Size :- ", this.teamSize);
//     }
// }

// const m = new Manager("Prakash Dev", 101, "IT", 5);
// m.displayDetails();

class Boy {
    sound() {
        console.log("Hi, I Am Prakash Dev");
    }
}

class Dog extends Boy {
    sound() {
        console.log("Cry");
    }
}

const d1 = new Dog();

d1.sound();