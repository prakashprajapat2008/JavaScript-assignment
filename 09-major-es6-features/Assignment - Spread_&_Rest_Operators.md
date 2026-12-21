# Assignment - Spread(...) & Rest(...) operator in JS(ES6)
---
### Spread with Arrays

1. Create a new array that is an exact copy of `[10, 20, 30]` using the spread operator. Then add the number `40` at the end of the new array without changing the original.

Output:

```js
let numbers = [10, 20, 30];
let newArray = [...numbers, 40];
console.log(numbers);
console.log(newArray);

=>

[10, 20, 30]
[10, 20, 30, 40]

```

2. You have two arrays:  
   `let frontend = ["HTML", "CSS"]`  
   `let backend = ["Node", "MongoDB"]`  
   Merge them into a single array called `fullStack` using spread.

Output:

```js
let frontend = ["HTML", "CSS"];
let backend = ["Node", "MongoDB"];
let fullStack = [...frontend, ...backend];
console.log(fullStack);

=>

["HTML", "CSS", "Node", "MongoDB"]

```

3. Given the array `let scores = [45, 67, 89, 32, 90]`, create a new array that contains `0` at the beginning, all the scores in the middle, and `100` at the end. Also convert the string `"JavaScript"` into an array of individual characters using spread.

Output:

```js
let scores = [45, 67, 89, 32, 90];
let newScores = [0, ...scores, 100];
console.log(newScores);


let language = "JavaScript";
let characters = [...language];
console.log(characters);

=>

[0, 45, 67, 89, 32, 90, 100]

["J", "a", "v", "a", "S", "c", "r", "i", "p", "t"]

```

---

### Spread with Objects

1. Make a shallow copy of this object using spread:  
   `let student = { name: "Arjun", age: 19 }`

Output:

```js
let student = { name: "Arjun", age: 19 };
let newStudent = { ...student };
console.log(newStudent);

=>

{ name: "Arjun", age: 19 }

```

2. Merge these two objects into one:  
   `let personal = { name: "Krishna", city: "Ahmedabad" }`  
   `let academic = { branch: "CSE", year: 2 }`

Output:

```js
let personal = { name: "Krishna", city: "Ahmedabad" };
let academic = { branch: "CSE", year: 2 };
let fullDetails = { ...personal, ...academic };
console.log(fullDetails);

=>

{
  name: "Krishna",
  city: "Ahmedabad",
  branch: "CSE",
  year: 2
}

```

3. Start with this object:  
   `let user = { name: "Jenil", age: 20, city: "Surat" }`  
   Create a new object that keeps all existing properties, changes the age to `21`, and adds a new property `college: "CodingGita"`. Make sure the original object remains unchanged.

Output:

```js
let user = { name: "Jenil", age: 20, city: "Surat" };

let newUser = {
  ...user,
  age: 21,
  college: "CodingGita"
};

console.log(newUser);
console.log(user);

=>

{
  name: "Jenil",
  age: 21,
  city: "Surat",
  college: "CodingGita"
}

{
  name: "Jenil",
  age: 20,
  city: "Surat"
}

```

---

### Spread in Function Calls

1. Write a function `multiply(a, b, c)` that returns the product of three numbers. Then call it by spreading the array `[2, 4, 5]`.

Output:

```js
function multiply(a, b, c) {
    return a * b * c;
}
let numbers = [2, 4, 5];
console.log(multiply(...numbers));

=>

40

```

2. Use the spread operator with `Math.max()` to find the highest number from the array `[78, 92, 65, 88, 95]`.

Output:

```js
let numbers = [78, 92, 65, 88, 95];
console.log(Math.max(...numbers));

=>

95

```

3. Create a function `introduce(name, age, city)` that prints a sentence using the three parameters. Call this function by spreading an array that contains a name, age, and city. Also demonstrate what happens if the array has more or fewer than 3 elements.

Output:

```js
function introduce(name, age, city) {
    console.log("My name is " + name + ", I am " + age + " years old and I live in " + city);
}
let student = ["Prakash", 18, "Ahmedabad"];
introduce(...student);

let student = ["Prakash", 18, "Ahmedabad", "CSE"];
introduce(...student);

let student = ["Prakash", 18];
introduce(...student);

=>

My name is Prakash, I am 18 years old and I live in Ahmedabad

My name is Prakash, I am 18 years old and I live in Ahmedabad

My name is Prakash, I am 18 years old and I live in undefined

```

---

### Rest in Function Parameters

1. Write a function `sumAll(...numbers)` that accepts any number of arguments and returns their total sum.

Output:

```js


=>


```

2. Create a function `showDetails(firstName, ...otherInfo)` that prints the first name separately and the remaining values as an array.

Output:

```js


=>


```

3. Write a function `calculateAverage(...marks)` that takes any number of marks, calculates their average, and returns it. If no marks are passed, return `0`. Also handle the case where only one mark is given.

Output:

```js


=>


```

---

### Rest in Array Destructuring

1. From the array `["HTML", "CSS", "JavaScript", "React"]`, extract the first element into a variable called `first` and put the remaining elements into an array called `rest`.

Output:

```js
let languages = ["HTML", "CSS", "JavaScript", "React"];
let [first, ...rest] = languages;
console.log(first);
console.log(rest);

=>

HTML
["CSS", "JavaScript", "React"]

```

2. Given `let colors = ["Red", "Green", "Blue", "Yellow", "Purple"]`, extract the first two colors into separate variables and collect the rest into a new array.

Output:

```js
let colors = ["Red", "Green", "Blue", "Yellow", "Purple"];
let [first, second, ...rest] = colors;
console.log(first);
console.log(second);
console.log(rest);

=>

Red
Green
["Blue", "Yellow", "Purple"]

```

3. You have an array of student names: `["Arjun", "Mahir", "Krishna", "Jenil", "Aryan", "Dev"]`. Extract the first name as `monitor`, the second name as `viceMonitor`, and put all remaining names into an array called `students`. Then write a small function that accepts any number of extra names using rest and adds them to the `students` array.

Output:

```js


=>


```

---

### Rest in Object Destructuring

1. From this object:  
   `let student = { name: "Arjun", age: 19, branch: "CSE" }`  
   Extract the `name` into a variable and put the remaining properties into a new object called `details`.

Output:

```js
let student = {name: "Arjun",age: 19,branch: "CSE"};
let { name, ...details } = student;
console.log(name);
console.log(details);

=>

Arjun
{ age: 19, branch: "CSE" }

```

2. Given:  
   `let product = { id: 101, title: "Laptop", price: 45000, brand: "Dell", rating: 4.5 }`  
   Extract `title` and `price` into separate variables and collect the rest of the properties into an object called `info`.

Output:

```js
let product = {id: 101,title: "Laptop",price: 45000,brand: "Dell",rating: 4.5};
let { title, price, ...info } = product;
console.log(title);
console.log(price);
console.log(info);

=>

Laptop
45000
{id: 101,brand: "Dell",rating: 4.5}

```

3. Start with this object:  
   `let user = { name: "Krishna", age: 20, city: "Ahmedabad", skills: ["HTML", "CSS", "JS"], college: "CodingGita" }`  
   Extract `name` and `skills`. Put everything else into a new object called `profile`. Then create a function that accepts any number of additional skills using rest and returns a new skills array that combines the original skills with the new ones.

Output:

```js
let user = {name: "Krishna",age: 20,city: "Ahmedabad",skills: ["HTML", "CSS", "JS"],college: "CodingGita"};

let { name, skills, ...profile } = user;
console.log(name);
console.log(skills);
console.log(profile);


function addSkills(...newSkills) {
    return [...skills, ...newSkills];
}
let updatedSkills = addSkills("React", "Python", "Java");
console.log(updatedSkills);

=>

Krishna

["HTML", "CSS", "JS"]

{age: 20,city: "Ahmedabad",college: "CodingGita"}

["HTML", "CSS", "JS", "React", "Python", "Java"]

```
