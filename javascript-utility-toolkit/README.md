# JavaScript Utility Toolkit

A simple JavaScript utility toolkit created to demonstrate fundamental and intermediate JavaScript concepts.

The project contains reusable utility functions in `utils.js` and a demonstration file `demo.js` that shows how each function works.

---

## Project Structure

```text
javascript-utility-toolkit/
│
├── src/
│   ├── utils.js
│   └── demo.js
│
└── README.md
```

---

## Features

This project demonstrates the following JavaScript concepts:

* Type conversion
* Boolean normalization
* Data type checking
* Arithmetic calculations
* Conditional statements
* `var`, `let`, and `const`
* Function declarations
* Function hoisting
* Temporal Dead Zone (TDZ)
* Callback functions
* Higher-order functions
* Closures
* Delayed execution
* Repeated execution
* CommonJS modules
* `module.exports`
* `require()`

---

## Functions

### 1. `convertToNumber(value)`

Converts a given value into a number using the `Number()` function.

If the value cannot be converted into a valid number, it returns `NaN`.

```javascript
convertToNumber("25");      // 25
convertToNumber("25.5");    // 25.5
convertToNumber(100);       // 100
convertToNumber("hello");   // NaN
convertToNumber("25px");    // NaN
```

---

### 2. `normalizeBoolean(value)`

Converts boolean values and the strings `"true"` and `"false"` into boolean values.

Invalid values return `false`.

```javascript
normalizeBoolean(true);       // true
normalizeBoolean(false);      // false
normalizeBoolean("true");     // true
normalizeBoolean("false");    // false
normalizeBoolean("hello");    // false
```

---

### 3. `describeValue(value)`

Returns a description containing the value and its data type.

```javascript
describeValue("Ramya");
// The value is Ramya and its type is string.

describeValue(25);
// The value is 25 and its type is number.

describeValue(true);
// The value is true and its type is boolean.

describeValue(null);
// The value is null and its type is null.
```

---

### 4. `calculateBill(amount, taxRate, discount)`

Calculates the final bill by applying tax and discount to the given amount.

It also demonstrates type conversion and handling of invalid input.

```javascript
calculateBill(1000, 18, 10);    // 1080
calculateBill("1000", "18", "10"); // 1080
calculateBill(500, 0, 0);       // 500
calculateBill(99.99, 18, 10);   // 107.99
calculateBill("hello", 18, 10); // NaN
calculateBill(-100, 18, 10);    // NaN
```

---

### 5. `isEligible(age, hasPermission)`

Checks whether a person satisfies the required age and permission conditions.

```javascript
isEligible(20, true);      // true
isEligible("20", "true");  // true
isEligible(17, true);      // false
isEligible(18, false);     // false
isEligible("hello", true); // false
```

---

### 6. `demonstrateVarScope()`

Demonstrates the function scope behavior of `var`.

```text
Inside block: inside
Outside block: inside
```

The variable declared using `var` is accessible outside the block because `var` is function-scoped.

---

### 7. `demonstrateLetScope()`

Demonstrates the block scope behavior of `let`.

```text
Inside block: inside
Outside block: outside
```

The variable declared using `let` inside a block is not accessible outside that block.

---

### 8. `demonstrateConstReassignment()`

Demonstrates that a variable declared using `const` cannot be reassigned.

The function catches the error and displays:

```text
Const reassignment error: Assignment to constant variable.
```

---

### 9. `greet(name)`

Demonstrates a normal function declaration and function hoisting.

```javascript
greet("Ramya");
// Hello Ramya
```

Function declarations are hoisted, so they can be called before their declaration.

---

### 10. `welcome(name)`

Demonstrates the use of `let` and the Temporal Dead Zone concept.

```javascript
welcome("Ramya");
// Welcome Ramya
```

The TDZ attempt is documented as a comment in `utils.js`.

---

### 11. `add(a, b)`

Adds two numbers.

```javascript
add(10, 5);
// 15
```

---

### 12. `subtract(a, b)`

Subtracts the second number from the first number.

```javascript
subtract(10, 5);
// 5
```

---

### 13. `multiply(a, b)`

Multiplies two numbers.

```javascript
multiply(10, 5);
// 50
```

---

### 14. `applyOperation(a, b, operation)`

A higher-order function that accepts another function as a callback.

```javascript
applyOperation(10, 5, add);
// 15

applyOperation(10, 5, subtract);
// 5

applyOperation(10, 5, multiply);
// 50
```

This demonstrates how functions can be passed as arguments to other functions.

---

### 15. `createMultiplier(factor)`

Creates and returns a new function using a closure.

```javascript
const multiplyBy5 = createMultiplier(5);

multiplyBy5(10);
// 50

multiplyBy5(3);
// 15
```

The returned function remembers the `factor` value even after `createMultiplier()` has finished executing.

---

### 16. `executeLater(message, callback)`

Executes a callback function after a short delay.

```javascript
executeLater("Hello Ramya", function(message) {
    console.log(message);
});
```

The message is displayed after approximately 500 milliseconds.

---

### 17. `repeat(times, callback)`

Executes a callback repeatedly for the specified number of times.

```javascript
repeat(3, function(count) {
    console.log("Count:", count);
});
```

Output:

```text
Count: 1
Count: 2
Count: 3
```

---

## JavaScript Concepts Demonstrated

### Type Conversion

The `Number()` function is used to convert values into numbers.

```javascript
Number("25");     // 25
Number("hello");  // NaN
```

---

### `var`, `let`, and `const`

The project demonstrates the difference between these variable declarations.

| Keyword | Scope          | Reassignment |
| ------- | -------------- | ------------ |
| `var`   | Function scope | Allowed      |
| `let`   | Block scope    | Allowed      |
| `const` | Block scope    | Not allowed  |

---

### Function Hoisting

Function declarations are hoisted by JavaScript.

This means a function declaration can be called before it appears in the code.

---

### Temporal Dead Zone

Variables declared using `let` and `const` cannot be accessed before their declaration.

The period between entering the scope and reaching the declaration is called the Temporal Dead Zone.

---

### Callback Functions

A callback is a function passed as an argument to another function.

Example:

```javascript
applyOperation(10, 5, add);
```

Here, `add` is passed as a callback.

---

### Higher-Order Functions

A higher-order function is a function that accepts another function as an argument or returns a function.

`applyOperation()` demonstrates accepting a function.

`createMultiplier()` demonstrates returning a function.

---

### Closures

A closure allows an inner function to remember variables from its outer function.

Example:

```javascript
const multiplyBy5 = createMultiplier(5);
```

The returned function remembers the value `5`.

---

### Asynchronous Execution

`executeLater()` demonstrates delayed execution using `setTimeout()`.

The callback executes after the specified delay.

---

### CommonJS Modules

The project uses CommonJS to share functions between files.

Functions are exported from `utils.js` using:

```javascript
module.exports = {
    convertToNumber,
    normalizeBoolean,
    describeValue,
    calculateBill,
    isEligible,
    demonstrateVarScope,
    demonstrateLetScope,
    demonstrateConstReassignment,
    greet,
    welcome,
    add,
    subtract,
    multiply,
    applyOperation,
    createMultiplier,
    executeLater,
    repeat
};
```

They
