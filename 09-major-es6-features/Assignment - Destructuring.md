# **Destructuring in JavaScript (ES6) – Assignment**

**Instructions:** Solve all the following questions using JavaScript. Read each question carefully and write the required code wherever necessary.

## **1. Array Destructuring**

1. What is array destructuring in JavaScript? Why do we use it?

Output:

```js
Array Destructuring is an ES6 feature in JavaScript. It allows us to extract values from an array and store them in separate variables easily.

let student = ["Prakash", 20, "Developer"];
let [name, age, role] = student;
console.log(name);
console.log(age);
console.log(role);

=>

Prakash
20
Developer

1. It makes code shorter and easier.
2. It helps extract values from arrays easily.

```

2. Predict the output of the following code:
   ```
   let employee = ["Riya", 25, "Developer"];

   let [name, age, role] = employee;

   console.log(name);
   console.log(age);
   console.log(role);
   ```
   
Output:

```js

Riya
25
Developer

```

3. Find and correct the error in the following code:
   ```
   let colors = ["Red", "Green", "Blue"];

   let {first, second, third} = colors;

   console.log(first, second, third);
   ```
   
Output:

```js
let colors = ["Red", "Green", "Blue"];
let [first, second, third] = colors;
console.log(first, second, third);

=>

Red Green Blue
[]

```

4. Create an array containing a product's name, price, and quantity. Use array destructuring to store these values in separate variables and print them.

Output:

```js
let product = ["Laptop", 45000, 2];

let [name, price, quantity] = product;

console.log("Product Name:", name);
console.log("Product Price:", price);
console.log("Quantity:", quantity);

=>

Product Name: Laptop
Product Price: 45000
Quantity: 2

```

5. Given an array of five programming languages, use array destructuring to extract the first three languages into separate variables. Display them.

Output:

```js
let languages = [
    "JavaScript",
    "Python",
    "Java",
    "C++",
    "PHP"
];

let [first, second, third] = languages;
console.log(first);
console.log(second);
console.log(third);

=>

JavaScript
Python
Java

```

6. Consider the following array:
   ```
   let employee = ["Karan", "IT", 25000, "Ahmedabad"];
   ```
   Use array destructuring to extract the employee's name, salary, and city into separate variables without directly accessing array indexes.
   
Output:

```js
let employee = ["Karan", "IT", 25000, "Ahmedabad"];

let [name, department, salary, city] = employee;

console.log("Name:", name);
console.log("Salary:", salary);
console.log("City:", city);

=>

Name: Karan
Salary: 25000
City: Ahmedabad

```

7. Create an array containing the details of a book: title, author, price, and publication year. Use array destructuring to extract all four values and display them in a meaningful sentence.

Output:

```js
let book = ["JavaScript", "John", 500, 2024];

let [title, author, price, year] = book;

console.log(`Book name is ${title}, written by ${author}.Price is ${price} and publication year is ${year}.`);

=>

Book name is JavaScript, written by John.
Price is 500 and publication year is 2024.

```


## **2. Skip Values in Array Destructuring**

1. How can we skip elements while using array destructuring? Explain with an example.

Output:

```js
We can skip elements in array destructuring by using commas (,) without writing a variable name for the element we want to skip.

let numbers = [10, 20, 30, 40, 50];
let [first, , third, , fifth] = numbers;

console.log(first);
console.log(third);
console.log(fifth);

=>

10
30
50

- first = 10
- Second element is skipped.
- third = 30
- Fourth element is skipped.
- fifth = 50

```

2. Predict the output:
   ```
   let numbers = [10, 20, 30, 40, 50];

   let [first, , third, , fifth] = numbers;

   console.log(first);
   console.log(third);
   console.log(fifth);
   ```
   
Output:

```js

10
30
50

```

3. Find and correct the mistake in the following code to extract the first and third elements:
   ```
   let fruits = ["Apple", "Mango", "Orange"];

   let [first, third] = fruits;

   console.log(first);
   console.log(third);
   ```
   
Output:

```js
let fruits = ["Apple", "Mango", "Orange"];

let [first, , third] = fruits;

console.log(first);
console.log(third);

=>

Apple
Orange

```

4. Given the following array, extract only the first and fourth elements using destructuring:
   ```
   let subjects = ["Maths", "Science", "English", "Computer", "Physics"];
   ```
   
Output:

```js
let subjects = ["Maths","Science","English","Computer","Physics"];

let [first, , , fourth] = subjects;

console.log("First Subject:", first);
console.log("Fourth Subject:", fourth);

=>

First Subject: Maths
Fourth Subject: Computer

```

5. Given an array containing a person's name, age, gender, city, and profession, use destructuring to extract only the name, city, and profession.

Output:

```js
let person = ["Prakash",20,"Male","Nagaur","Developer"];

let [name, , , city, profession] = person;

console.log("Name:", name);
console.log("City:", city);
console.log("Profession:", profession);

=>

Name: Prakash
City: Nagaur
Profession: Developer

```

6. Consider the following array:
   ```
   let details = ["Laptop", 45000, "Dell", 2, "Electronics"];
   ```
   Use destructuring to extract the product name, brand, and category. Skip the remaining values.
   
Output:

```js
let details = ["Laptop",45000,"Dell",2,"Electronics"];

let [productName, , brand, , category] = details;

console.log("Product Name:", productName);
console.log("Brand:", brand);
console.log("Category:", category);

=>

Product Name: Laptop
Brand: Dell
Category: Electronics

```

7. Create an array containing seven days of the week. Use destructuring to extract the first, third, fifth, and seventh days. Skip the remaining elements and display the extracted values.

Output:

```js
let days = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];

let [first, , third, , fifth, , seventh] = days;

console.log("First Day:", first);
console.log("Third Day:", third);
console.log("Fifth Day:", fifth);
console.log("Seventh Day:", seventh);

=>

First Day: Monday
Third Day: Wednesday
Fifth Day: Friday
Seventh Day: Sunday

```


## **3. Default Values in Array Destructuring**

1. What are default values in array destructuring? When are they used?

Output:

```js
Default values are values assigned to variables when the corresponding array element is undefined or missing.

They are used when an array element does not have a value.

let user = ["Prakash"];
let [name, age = 20] = user;
console.log(name);
console.log(age);

=>

Prakash
20

```

2. Predict the output:
   ```
   let employee = ["Amit"];

   let [name, department = "IT"] = employee;

   console.log(name);
   console.log(department);
   ```
   
Output:

```js

Amit
IT

```

3. Find and correct the mistake in the following code:
   ```
   let product = ["Mobile"];

   let [name, price = 15000] = product;

   console.log(name);
   console.log(price);
   ```
   The expected output for `price` is `15000`. Rewrite the code correctly.
   
Output:

```js
let product = ["Mobile"];
let [name, price = 15000] = product;
console.log(name);
console.log(price);

=>

Mobile
15000

```

4. Create an array containing only a person's name and use destructuring to extract their name, age, and city. Set default values of `20` for age and `"Surat"` for city.

Output:

```js
let person = ["Prakash"];
let [name, age = 20, city = "Surat"] = person;
console.log(name);
console.log(age);
console.log(city);

=>

Prakash
20
Surat

```

5. Given the following array, use destructuring with default values for missing elements:
   ```
   let laptop = ["HP", 55000];

   // Extract brand, price, RAM and storage.
   // Default RAM = "8GB"
   // Default storage = "512GB"
   ```
   
Output:

```js
let laptop = ["HP", 55000];
let [brand, price, ram = "8GB", storage = "512GB"] = laptop;
console.log(brand);
console.log(price);
console.log(ram);
console.log(storage);
=>

HP
55000
8GB
512GB

```

6. Predict the output and explain why the default value is used only for the missing element:
   ```
   let data = ["JavaScript", undefined, null];

   let [language, version = "ES6", category = "Programming"] = data;

   console.log(language);
   console.log(version);
   console.log(category);
   ```
   
Output:

```js

JavaScript
ES6
null

Default values work only when the value is undefined or the array element is missing. They do not work when the value is null.
Is this conversation helpful so far?

```

7. Create an array containing a student's name and marks. Use destructuring to extract the name, marks, and grade. If the grade is missing, assign `"Not Assigned"` as the default value. Display all three values.

Output:

```js
let student = ["Rahul", 85];

let [name, marks, grade = "Not Assigned"] = student;

console.log(name);
console.log(marks);
console.log(grade);

=>

Rahul
85
Not Assigned

```


## **4. Swap Variables Using Destructuring**

1. What is variable swapping? How can we swap two variables using array destructuring without using a third variable?

Output:

```js
Variable swapping means exchanging the values of two variables.

We can swap two variables using array destructuring without using a third variable.

let a = 10;
let b = 20;
[a, b] = [b, a];
console.log(a);
console.log(b);

=>

20
10

```

2. Predict the output:
   ```
   let x = 50;
   let y = 100;

   [x, y] = [y, x];

   console.log(x);
   console.log(y);
   ```
   
Output:

```js

100
50

```

3. Find and correct the error in the following code to swap the values of `a` and `b`:
   ```
   let a = 15;
   let b = 25;

   [a, b] = [a, b];

   console.log(a, b);
   ```
   
Output:

```js
let a = 15;
let b = 25;
[a, b] = [b, a];
console.log(a, b);

=>

25 15

```

4. Create two variables `firstName` and `lastName`. Swap their values using destructuring and display the updated values.

Output:

```js
let firstName = "Prakash";
let lastName = "Prajapat";
[firstName, lastName] = [lastName, firstName];
console.log(firstName);
console.log(lastName);

=>

Prajapat
Prakash

```

5. Given three variables `a`, `b`, and `c`, rotate their values using destructuring.

   Initial values:
   ```
   let a = 10;
   let b = 20;
   let c = 30;
   ```
   Expected values:
   ```
   a = 30
   b = 10
   c = 20
   ```
   
Output:

```js
let a = 10;
let b = 20;
let c = 30;
[a, b, c] = [c, a, b];
console.log(a);
console.log(b);
console.log(c);

=>

30
10
20

```

6. Consider the following code:
   ```
   let x = 5;
   let y = 10;
   let z = 15;
   ```
   Swap the values of `x` and `z` without changing the value of `y`. Do not use a third variable.
   
Output:

```js
let x = 5;
let y = 10;
let z = 15;
[x, z] = [z, x];
console.log(x);
console.log(y);
console.log(z);

=>

15
10
5

```

7. Create a JavaScript program with three variables storing the scores of three players. Rotate their scores so that:
   - Player 1 gets Player 3's score.
   - Player 2 gets Player 1's score.
   - Player 3 gets Player 2's score.

   Use destructuring and display the updated scores.

Output:

```js

let player1 = 50;
let player2 = 70;
let player3 = 90;
[player1, player2, player3] = [player3, player1, player2];
console.log("Player 1:-", player1);
console.log("Player 2:-", player2);
console.log("Player 3:-", player3);

=>

Player 1:- 90
Player 2:- 50
Player 3:- 70

```


## **5. Rest Operator (**`...`**) in Array Destructuring**

1. What is the rest operator in array destructuring? Why do we use `...`?

Output:

```js
The rest operator (...) is used to collect all remaining elements of an array into a new array.

let numbers = [10, 20, 30, 40, 50];
let [first, second, ...remaining] = numbers;
console.log(first);
console.log(second);
console.log(remaining);

=>

10
20
[30, 40, 50]

```

2. Predict the output:
   ```
   let numbers = [5, 10, 15, 20, 25];

   let [first, second, ...remaining] = numbers;

   console.log(first);
   console.log(second);
   console.log(remaining);
   ```
   
Output:

```js

5
10
[15, 20, 25]

```

3. Find and correct the error in the following code:
   ```
   let subjects = ["Maths", "English", "Science", "Computer"];

   let [...remaining, first] = subjects;

   console.log(first);
   console.log(remaining);
   ```
   
Output:

```js
let subjects = ["Maths", "English", "Science", "Computer"];
let [first, ...remaining] = subjects;
console.log(first);
console.log(remaining);

=>

Maths
["English", "Science", "Computer"]

```

4. Given an array of six city names, use destructuring to extract the first two cities separately and store all remaining cities in another array.

Output:

```js
let cities = ["Surat", "Ahmedabad", "Jaipur", "Delhi", "Mumbai", "Pune"];
let [city1, city2, ...remaining] = cities;
console.log(city1);
console.log(city2);
console.log(remaining);

=>

Surat
Ahmedabad
["Jaipur", "Delhi", "Mumbai", "Pune"]

```

5. Given the following array:
   ```
   let marks = [85, 90, 78, 92, 88, 95];
   ```
   Use destructuring to extract the first mark and the remaining marks into a separate array.
   
Output:

```js
let marks = [85, 90, 78, 92, 88, 95];
let [firstMark, ...remainingMarks] = marks;
console.log(firstMark);
console.log(remainingMarks);

=>

85
[90, 78, 92, 88, 95]

```

6. Create an array containing eight student names. Use destructuring to extract the first, second, and third students separately. Store all the remaining students in an array and display it.

Output:

```js
let students = ["Rahul","Amit","Prakash","Rohit","Vijay","Mohit","Karan","Raj"];
let [first, second, third, ...remaining] = students;
console.log(first);
console.log(second);
console.log(third);
console.log(remaining);

=>

Rahul
Amit
Prakash
["Rohit", "Vijay", "Mohit", "Karan", "Raj"]

```

7. Consider the following array:
   ```
   let products = ["Laptop", "Mobile", "Tablet", "Keyboard", "Mouse", "Monitor"];
   ```
   Use destructuring to:
   - Extract the first product as `mainProduct`.
   - Extract the second product as `secondaryProduct`.
   - Store all remaining products in `otherProducts`.

   Display all three variables.

Output:

```js
let products = ["Laptop", "Mobile", "Tablet", "Keyboard", "Mouse", "Monitor"];
let [mainProduct, secondaryProduct, ...otherProducts] = products;
console.log(mainProduct);
console.log(secondaryProduct);
console.log(otherProducts);

=>

Laptop
Mobile
["Tablet", "Keyboard", "Mouse", "Monitor"]

```


## **6. Object Destructuring**

1. What is object destructuring in JavaScript? How is it different from array destructuring?

Output:

```js
Object destructuring is a JavaScript feature used to extract properties from an object and store them in separate variables.

// Array Destructuring
let arr = ["Rahul", 20];
let [name, age] = arr;

// Object Destructuring
let obj = { name: "Rahul", age: 20 };
let { name: studentName, age } = obj;

```

2. Predict the output:
   ```
   let car = {
       brand: "Toyota",
       model: "Fortuner",
       year: 2024
   };

   let { brand, model, year } = car;

   console.log(brand);
   console.log(model);
   console.log(year);
   ```
   
Output:

```js

Toyota
Fortuner
2024

```

3. Find and correct the error in the following code:
   ```
   let employee = {
       name: "Rohan",
       salary: 35000,
       department: "Sales"
   };

   let { employeeName, salary, department } = employee;

   console.log(employeeName, salary, department);
   ```
   
Output:

```js
let employee = {
    name: "Rohan",
    salary: 35000,
    department: "Sales"
};
let { name: employeeName, salary, department } = employee;
console.log(employeeName, salary, department);

=>

Rohan 35000 Sales

```

4. Create an object `mobile` containing `brand`, `model`, `price`, and `color`. Use object destructuring to extract all the properties into separate variables and display them.

Output:

```js
let mobile = {
    brand: "Samsung",
    model: "S24",
    price: 75000,
    color: "Black"
};
let { brand, model, price, color } = mobile;
console.log(brand);
console.log(model);
console.log(price);
console.log(color);

=>

Samsung
S24
75000
Black

```

5. Given the following object, extract only `name` and `city` using object destructuring:
   ```
   let person = {
       name: "Neha",
       age: 22,
       city: "Vadodara",
       profession: "Designer",
       country: "India"
   };
   ```
   
Output:

```js
let person = {
    name: "Neha",
    age: 22,
    city: "Vadodara",
    profession: "Designer",
    country: "India"
};
let { name, city } = person;
console.log(name);
console.log(city);

=>

Neha
Vadodara

```

6. Consider the following object:
   ```
   let course = {
       courseName: "Full Stack Development",
       duration: "6 Months",
       fees: 30000,
       mode: "Online"
   };
   ```
   Use object destructuring to extract `courseName`, `fees`, and `mode`. Do not follow the order in which the properties are written in the object.
   
Output:

```js
let course = {
    courseName: "Full Stack Development",
    duration: "6 Months",
    fees: 30000,
    mode: "Online"
};
let { mode, courseName, fees } = course;
console.log(courseName);
console.log(fees);
console.log(mode);

=>

Full Stack Development
30000
Online

```

7. Create an object `movie` containing `name`, `director`, `rating`, and `releaseYear`. Use object destructuring to extract the details and display them in a meaningful sentence.

Output:

```js
let movie = {
    name: "3 Idiots",
    director: "Rajkumar Hirani",
    rating: 8.4,
    releaseYear: 2009
};

let { name, director, rating, releaseYear } = movie;
console.log(name + " was directed by " + director + ". Its rating is " + rating + " and it was released in " + releaseYear + ".");

=>

3 Idiots was directed by Rajkumar Hirani. Its rating is 8.4 and it was released in 2009.

```


## **7. Rename Variables in Object Destructuring**

1. What is variable renaming in object destructuring? Why do we use it?

Output:

```js
Variable renaming means extracting an object property and storing its value in a variable with a different name.
We use it to avoid naming conflicts and give variables more meaningful names.

let user = {
    name: "Prakash"
};
let { name: userName } = user;
console.log(userName);

=>

Prakash

```

2. Predict the output:
   ```
   let user = {
       name: "Dhruv",
       age: 24
   };

   let { name: userName, age: userAge } = user;

   console.log(userName);
   console.log(userAge);
   ```
   
Output:

```js

Dhruv
24

```

3. Find and correct the error in the following code:
   ```
   let product = {
       name: "Keyboard",
       price: 1200
   };

   let { name: productName, price } = product;

   console.log(name);
   console.log(price);
   ```
   
Output:

```js
let product = {
    name: "Keyboard",
    price: 1200
};
let { name: productName, price } = product;
console.log(productName);
console.log(price);

=>

Keyboard
1200

```

4. Given the following object, extract `name` as `customerName` and `city` as `customerCity`:
   ```
   let customer = {
       name: "Priya",
       city: "Rajkot",
       age: 25
   };
   ```
   
Output:

```js
let customer = {
    name: "Priya",
    city: "Rajkot",
    age: 25
};
let { name: customerName, city: customerCity } = customer;
console.log(customerName);
console.log(customerCity);

=>

Priya
Rajkot

```

5. Create an object `teacher` with properties `name`, `subject`, and `experience`. Use destructuring to rename them as `teacherName`, `subjectName`, and `yearsOfExperience`. Display the renamed variables.

Output:

```js
let teacher = {
    name: "Amit",
    subject: "JavaScript",
    experience: 5
};

let {
    name: teacherName,
    subject: subjectName,
    experience: yearsOfExperience
} = teacher;

console.log(teacherName);
console.log(subjectName);
console.log(yearsOfExperience);

=>

Amit
JavaScript
5

```

6. Consider the following object:
   ```
   let laptop = {
       brand: "Lenovo",
       price: 65000,
       processor: "Intel i7",
       ram: "16GB"
   };
   ```
   Extract the properties using destructuring and rename them as `laptopBrand`, `laptopPrice`, `cpu`, and `memory`. Display the values.
   
Output:

```js
let laptop = {
    brand: "Lenovo",
    price: 65000,
    processor: "Intel i7",
    ram: "16GB"
};

let {
    brand: laptopBrand,
    price: laptopPrice,
    processor: cpu,
    ram: memory
} = laptop;

console.log(laptopBrand);
console.log(laptopPrice);
console.log(cpu);
console.log(memory);

=>

Lenovo
65000
Intel i7
16GB

```

7. Create two objects `student` and `teacher`. Both objects should contain a property named `name`. Use destructuring to extract their names into different variables (`studentName` and `teacherName`) and display both names.

Output:

```js
let student = {
    name: "Prakash",
    age: 18
};

let teacher = {
    name: "Rahul",
    subject: "Python"
};

let { name: studentName } = student;
let { name: teacherName } = teacher;
console.log(studentName);
console.log(teacherName);

=>

Prakash
Rahul

```


## **8. Default Values in Object Destructuring**

1. What are default values in object destructuring? When does JavaScript use a default value?

Output:

```js
Default values are values assigned to variables when the corresponding object property is missing or its value is undefined.

JavaScript uses the default value when the property is missing or undefined.

syntax:-

let { property = "Default Value" } = object;

```

2. Predict the output:
   ```
   let employee = {
       name: "Kunal"
   };

   let { name, salary = 25000 } = employee;

   console.log(name);
   console.log(salary);
   ```
   
Output:

```js

Kunal
25000

=>



```

3. Find and correct the mistake in the following code:
   ```
   let user = {
       username: "admin"
   };

   let { username, role = "User" } = user;

   console.log(username);
   console.log(role);
   ```
   The expected output for `role` is `"Admin"`.
   
Output:

```js
let user = {
    username: "admin"
};

let { username, role = "Admin" } = user;
console.log(username);
console.log(role);

=>

admin
Admin

```

4. Create an object `student` containing only `name` and `branch`. Use destructuring to extract `name`, `branch`, and `semester`. Set the default value of `semester` to `3`.

Output:

```js
let student = {
    name: "Prakash",
    branch: "CSE"
};

let { name, branch, semester = 3 } = student;
console.log(name);
console.log(branch);
console.log(semester);

=>

Prakash
CSE
3

```

5. Given the following object, use destructuring with default values:
   ```
   let order = {
       product: "Headphones",
       quantity: 2
   };

   // Extract product, quantity and deliveryStatus.
   // Default deliveryStatus = "Pending"
   ```
   
Output:

```js
let order = {
    product: "Headphones",
    quantity: 2
};

let {
    product,
    quantity,
    deliveryStatus = "Pending"
} = order;

console.log(product);
console.log(quantity);
console.log(deliveryStatus);

=>

Headphones
2
Pending

```

6. Predict the output and explain the difference between a missing property and a property containing `null`.
   ```
   let user = {
       name: "Aarav",
       city: null
   };

   let { name, city = "Ahmedabad", country = "India" } = user;

   console.log(name);
   console.log(city);
   console.log(country);
   ```
   
Output:

```js
let user = {
    name: "Aarav",
    city: null
};

let {
    name,
    city = "Ahmedabad",
    country = "India"
} = user;

console.log(name);
console.log(city);
console.log(country);

=>

Aarav
null
India

```

7. Create an object `event` containing `eventName` and `location`. Use destructuring to extract `eventName`, `location`, `date`, and `organizer`. Set default values of `"Not Announced"` for `date` and `"College Committee"` for `organizer`. Display all four details.

Output:

```js
let event = {
    eventName: "Annual Function",
    location: "Surat"
};

let {
    eventName,
    location,
    date = "Not Announced",
    organizer = "College Committee"
} = event;

console.log(eventName);
console.log(location);
console.log(date);
console.log(organizer);

=>

Annual Function
Surat
Not Announced
College Committee

```


## **9. Nested Object Destructuring**

1. What is nested object destructuring? Why do we use it when working with nested objects?

Output:

```js
Nested object destructuring is used to extract properties from objects that are inside another object.

We use it to access nested properties easily without writing the object name again and again.

let student = {
    name: "Rahul",
    address: {
        city: "Surat",
        state: "Gujarat"
    }
};

let { address: { city, state } } = student;

console.log(city);
console.log(state);

=>

Surat
Gujarat

```

2. Predict the output:
   ```
   let employee = {
       name: "Mehul",
       address: {
           city: "Surat",
           state: "Gujarat"
       }
   };

   let { address: { city, state } } = employee;

   console.log(city);
   console.log(state);
   ```
   
Output:

```js

Surat
Gujarat

```

3. Find and correct the error in the following code:
   ```
   let company = {
       name: "Tech Solutions",
       location: {
           city: "Pune",
           country: "India"
       }
   };

   let { location: city } = company;

   console.log(city);
   ```
   The expected output should be `Pune`.
   
Output:

```js
let company = {
    name: "Tech Solutions",
    location: {
        city: "Pune",
        country: "India"
    }
};

let { location: { city } } = company;
console.log(city);

=>

Pune

```

4. Given the following object, use nested destructuring to extract the employee's street and city:
   ```
   let employee = {
       name: "Ravi",
       address: {
           street: "MG Road",
           city: "Ahmedabad"
       }
   };
   ```
   
Output:

```js
let employee = {
    name: "Ravi",
    address: {
        street: "MG Road",
        city: "Ahmedabad"
    }
};

let { address: { street, city } } = employee;
console.log(street);
console.log(city);

=>

MG Road
Ahmedabad

```

5. Create an object `school` containing:
   - `schoolName`
   - `principal` object with `name` and `experience`
   - `location` object with `city` and `state`

   Use nested destructuring to extract and display the principal's name and school's city.
   
Output:

```js
let school = {
    schoolName: "ABC School",

    principal: {
        name: "Amit",
        experience: 15
    },

    location: {
        city: "Surat",
        state: "Gujarat"
    }
};

let {
    principal: { name },
    location: { city }
} = school;

console.log(name);
console.log(city);

=>

Amit
Surat

```

6. Consider the following object:
   ```
   let product = {
       name: "Smart TV",
       specifications: {
           screen: "55 inches",
           resolution: "4K",
           connectivity: {
               wifi: true,
               bluetooth: true
           }
       }
   };
   ```
   Use nested destructuring to extract `name`, `screen`, `resolution`, `wifi`, and `bluetooth` into separate variables. Display them.
   
Output:

```js
let product = {
    name: "Smart TV",

    specifications: {
        screen: "55 inches",
        resolution: "4K",

        connectivity: {
            wifi: true,
            bluetooth: true
        }
    }
};

let {
    name,
    specifications: {
        screen,
        resolution,
        connectivity: {
            wifi,
            bluetooth
        }
    }
} = product;

console.log(name);
console.log(screen);
console.log(resolution);
console.log(wifi);
console.log(bluetooth);

=>

Smart TV
55 inches
4K
true
true

```

7. Create an object `college` containing `collegeName`, `department`, and `contact`. The `department` object should contain `departmentName` and `hod`. The `contact` object should contain `email` and `phone`.

   Use nested destructuring to extract all the details into separate variables and display them.


Output:

```js
let college = {
    collegeName: "ABC College",

    department: {
        departmentName: "Computer Science",
        hod: "Mr. Sharma"
    },

    contact: {
        email: "abc@gmail.com",
        phone: "9876543210"
    }
};

let {
    collegeName,
    department: {
        departmentName,
        hod
    },
    contact: {
        email,
        phone
    }
} = college;

console.log(collegeName);
console.log(departmentName);
console.log(hod);
console.log(email);
console.log(phone);

=>

ABC College
Computer Science
Mr. Sharma
abc@gmail.com
9876543210

```


## **10. Destructuring in Function Parameters**

1. What is destructuring in function parameters? Why is it useful when passing objects to functions?

Output:

```js


=>



```

2. Predict the output:
   ```
   function display({ name, city }) {
       console.log(`${name} lives in ${city}`);
   }

   display({
       name: "Ishita",
       city: "Mumbai"
   });
   ```
   
Output:

```js

Ishita lives in Mumbai

```

3. Find and correct the error in the following code:
   ```
   function showProduct({ name, price }) {
       console.log(name);
       console.log(price);
   }

   showProduct("Laptop", 50000);
   ```
   The function should display `Laptop` and `50000`.
   
Output:

```js
function showProduct({ name, price }) {
    console.log(name);
    console.log(price);
}

showProduct({
    name: "Laptop",
    price: 50000
});

=>

Laptop
50000

```

4. Create a function `showEmployee()` that accepts an object containing `name`, `department`, and `salary` as parameters. Use destructuring directly in the function parameters and display all the details.

Output:

```js
function showEmployee({ name, department, salary }) {
    console.log(name);
    console.log(department);
    console.log(salary);
}

showEmployee({
    name: "Rahul",
    department: "IT",
    salary: 35000
});

=>

Rahul
IT
35000

```

5. Create a function `displayBook()` that accepts an object containing `title`, `author`, and `price`. Use parameter destructuring to display the book details.

Output:

```js
function displayBook({ title, author, price }) {
    console.log(title);
    console.log(author);
    console.log(price);
}

displayBook({
    title: "JavaScript Basics",
    author: "John",
    price: 500
});

=>

JavaScript Basics
John
500

```

6. Consider the following function:
   ```
   function calculateBill({ price, quantity, discount }) {
       // Write your code here
   }
   ```
   Complete the function using parameter destructuring. Calculate the final bill amount after subtracting the discount.

   Call the function with an object containing all three properties.
   
Output:

```js
function calculateBill({ price, quantity, discount }) {
    let total = price * quantity;

    let finalBill = total - discount;

    console.log("Total:", total);
    console.log("Discount:", discount);
    console.log("Final Bill:", finalBill);
}

calculateBill({
    price: 500,
    quantity: 3,
    discount: 200
});

=>

Total: 1500
Discount: 200
Final Bill: 1300

```

7. Create a function `displayStudent()` that accepts a student object containing `name`, `branch`, and a nested `address` object with `city` and `state`.

   Use nested destructuring directly in the function parameters to display the student's name, branch, city, and state.

**Note:** Students should write complete JavaScript code for programming questions and mention the output wherever required.

Output:

```js
function displayStudent({
    name,
    branch,
    address: { city, state }
}) {
    console.log("Name:", name);
    console.log("Branch:", branch);
    console.log("City:", city);
    console.log("State:", state);
}

displayStudent({
    name: "Prakash",
    branch: "CSE",
    address: {
        city: "Surat",
        state: "Gujarat"
    }
});

=>

Name: Prakash
Branch: CSE
City: Surat
State: Gujarat

```
