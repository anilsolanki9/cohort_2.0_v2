# 🔥 JavaScript – Everything About Everything

# Phase 1: Fundamentals to Arrays & Objects

> ## How to Read This Syllabus
>
> - ➕ = Topic added to improve the original syllabus.
> - 🔄 = Topic moved or reorganized.
> - `(Intro only → Section Name)` = Introduce the concept sufficiently to understand current examples. Detailed learning happens in the mentioned section.
> - **Teach:** Concepts and topics to be covered.
> - **Common Confusion:** Mistakes, misconceptions and tricky behaviours.
> - **Mindset:** How to approach problems and think in JavaScript.
> - **Practice:** Practical exercises to reinforce learning.
> - **Usage:** Where the concepts are used in real-world development.
>
> The objective is to understand JavaScript fundamentals properly, develop problem-solving ability and establish a strong foundation for advanced JavaScript, DOM, asynchronous JavaScript, and frontend development.

---

# PART A — JAVASCRIPT FUNDAMENTALS

## 0. Prerequisites & Introduction to JavaScript

### ✅ Teach

**1. JavaScript Introduction**

- What is JavaScript?
- Why was JavaScript created?
- History and evolution of JavaScript.
- JavaScript vs ECMAScript.
- What is ECMAScript?
- ES5 vs ES6 (ES2015).
- Overview of modern JavaScript (ES6+).
- Where JavaScript can be used:
  - Frontend development.
  - Backend development.
  - Mobile applications.
  - Desktop applications.
  - Browser-based applications.

**2. JavaScript Execution Environment**

- How JavaScript runs.
- What is a JavaScript Engine?
- V8 Engine (introduction).
- JavaScript Engine vs JavaScript Runtime.
- Browser runtime vs Node.js runtime.
- Role of the JavaScript engine.
- Introduction to the Call Stack (preview → Functions).

**3. Adding JavaScript to HTML**

- Inline JavaScript.
- Internal JavaScript.
- External JavaScript.
- Linking external JavaScript files.
- Script placement:
  - Inside `<head>`.
  - Before closing `</body>`.
- `defer` vs `async`.
- What happens when JavaScript executes before the HTML elements are available?
- Introduction to `DOMContentLoaded` (awareness only).

**4. First JavaScript Program**

- Writing the first JavaScript statement.
- Using browser DevTools.
- Console tab.
- Running JavaScript directly in the console.
- `console.log()`.
- `console.warn()`.
- `console.error()`.
- `console.table()`.
- `console.clear()`.
- Single-line and multi-line comments.

**5. Basic JavaScript Syntax**

- Statements and expressions (introduction).
- Case sensitivity.
- Whitespace and indentation.
- Semicolons.
- Automatic Semicolon Insertion (ASI).
- Basic naming conventions.
- `"use strict"`:
  - What is strict mode?
  - Why was it introduced?
  - How does it prevent certain mistakes?
  - ES modules are strict automatically (awareness).

**6. Basic User Interaction**

- `alert()`.
- `prompt()`.
- `confirm()`.
- Understanding the return values:
  - `prompt()` returns a string or `null`.
  - `confirm()` returns a boolean.
- Basic interaction between the user and JavaScript.

**7. Introduction to Errors and Debugging**

- What is an error?
- Why do errors occur?
- Syntax errors.
- Runtime errors.
- Logical errors.
- `SyntaxError`.
- `ReferenceError`.
- `TypeError`.
- Reading error messages.
- Understanding line numbers and error locations.
- Basic debugging using `console.log()`.

### ⚠️ Common Confusion

- JavaScript vs Java.
- JavaScript Engine vs Runtime.
- Browser vs Node.js.
- Internal vs external JavaScript.
- `defer` vs `async`.
- Script execution before DOM availability.
- `prompt()` returns a string, not a number.
- `prompt()` returns `null` when cancelled.
- Syntax errors vs runtime errors vs logical errors.
- Semicolons and Automatic Semicolon Insertion.

### 🧠 Mindset

- Errors are information, not failure.
- Learn to read errors instead of immediately searching for solutions.
- Understand what the code is doing rather than memorizing syntax.

### 🧪 Practice

1. Write your first JavaScript program.
2. Print information using different console methods.
3. Connect JavaScript using inline, internal and external methods.
4. Display a welcome message using `alert()`.
5. Ask for the user's name using `prompt()` and display a greeting.
6. Ask for confirmation using `confirm()`.
7. Trigger a `SyntaxError`, `ReferenceError` and `TypeError`.
8. Practice identifying and fixing errors using DevTools.

### 🎯 Usage

- Environment setup.
- Understanding how JavaScript executes.
- Basic debugging.
- Preparing for all subsequent JavaScript topics.

---

## 1. Variables & Declarations

### ✅ Teach

**1. Introduction to Variables**

- What is a variable?
- Why do we need variables?
- Variables as named bindings to values.
- Declaration vs initialization vs assignment.
- Variable lifecycle:
  - Declaration.
  - Initialization.
  - Assignment.
  - Reassignment.

**2. Variable Naming**

- Naming rules.
- Valid and invalid variable names.
- Reserved keywords.
- Case sensitivity.
- Naming conventions:
  - `camelCase`.
  - `PascalCase` (awareness).
  - `UPPER_SNAKE_CASE`.
- Meaningful variable names.

**3. Types of Variable Declarations**

- `var`.
- `let`.
- `const`.
- Declaring multiple variables.
- Declaration and initialization.
- Declaration without initialization.
- Reassignment.
- Redeclaration.

**4. Scope**

- What is scope?
- Global scope.
- Function scope.
- Block scope.
- Lexical scope (introduction → Functions).
- Scope chain (introduction → Functions).
- Variable accessibility in different scopes.

**5. Hoisting**

- What is hoisting?
- How JavaScript handles declarations.
- Hoisting with `var`.
- Hoisting with `let`.
- Hoisting with `const`.
- Temporal Dead Zone (TDZ).
- Accessing variables before declaration.
- Difference between declaration and initialization.
- Binding creation (introduction).

**6. Shadowing**

- What is variable shadowing?
- Shadowing with `var`.
- Shadowing with `let` and `const`.
- Legal vs illegal shadowing.
- Inner scope vs outer scope.
- Shadowing vs reassignment.

**7. Additional Variable Concepts**

- Implicit globals.
- Why undeclared assignments are problematic.
- How strict mode prevents accidental global creation.
- Global `var` vs global `let` and `const` in classic browser scripts:
  - `var` creates a property on `window`.
  - `let` and `const` create global lexical bindings.
- `const` and object/array mutation (Intro only → Arrays & Objects).

### ⚠️ Common Confusion

- `var` vs `let` vs `const`.
- Declaration vs initialization.
- Reassignment vs redeclaration.
- Function scope vs block scope.
- Why `var` escapes a block.
- Why `let` and `const` do not.
- Why accessing `let` before declaration produces a ReferenceError.
- Why `const` does not mean deeply immutable.
- Why changing an object's properties declared with `const` is allowed.
- Shadowing vs modifying an outer variable.
- Global variables vs global lexical bindings.

### 🧠 Mindset

- Default to `const`.
- Use `let` when reassignment is necessary.
- Avoid `var` in modern JavaScript.
- Give variables meaningful names.
- Declare variables in the smallest appropriate scope.

### 🧪 Practice

1. Declare variables using `var`, `let` and `const`.
2. Identify valid and invalid variable names.
3. Predict outputs involving variable hoisting.
4. Predict errors when accessing variables inside the TDZ.
5. Demonstrate function scope vs block scope.
6. Demonstrate variable shadowing.
7. Identify legal and illegal shadowing.
8. Predict what happens when a `const` variable is reassigned.
9. Demonstrate the difference between changing a `const` object property and reassigning the object.
10. Identify accidental global variables.

### 🎯 Usage

- Storing application data.
- Managing state.
- Form handling.
- API responses.
- Conditions and calculations.
- Managing variables inside functions and loops.

---

## 2. Data Types & Type System

### ✅ Teach

**1. Introduction to Data Types**

- What is a data type?
- Why do data types matter?
- JavaScript's dynamic typing.
- Static vs dynamic typing (basic comparison).
- Primitive vs non-primitive values.

**2. Primitive Data Types**

JavaScript has seven primitive types:

1. String.
2. Number.
3. Boolean.
4. Undefined.
5. Null.
6. Symbol.
7. BigInt.

**String**

- What is a string?
- Single quotes, double quotes and backticks.
- Template literals.
- String interpolation.
- String indexing.
- String `.length`.
- String immutability.
- Escape characters.
- Multi-line strings.

**Number**

- Integer and floating-point numbers.
- Positive and negative numbers.
- `Infinity` and `-Infinity`.
- `NaN`.
- `Number.MAX_SAFE_INTEGER`.
- `Number.MIN_SAFE_INTEGER`.
- Floating-point precision.
- `0.1 + 0.2` problem.
- `toFixed()`.
- `Number.isNaN()`.
- Global `isNaN()` vs `Number.isNaN()`.

**Boolean**

- `true`.
- `false`.
- Boolean values in conditions.

**Undefined**

- What is `undefined`?
- Uninitialized variables.
- Missing function return values (preview → Functions).
- Missing object properties (preview → Objects).

**Null**

- What is `null`?
- Explicit absence of a value.
- `null` vs `undefined`.

**BigInt**

- What is BigInt?
- Creating BigInt values using `n`.
- BigInt vs Number.
- Why BigInt and Number cannot be mixed in ordinary arithmetic.

**Symbol**

- What is Symbol?
- Creating unique symbols.
- Why symbols are unique.
- Symbol as an object property key (awareness → Objects).

**3. Reference Types**

- What are reference types?
- Objects.
- Arrays.
- Functions.
- Arrays and functions are also objects.
- Primitive values vs object values.
- Assignment and copying behaviour.

(Intro only → Arrays & Objects)

**4. Copying Behaviour**

- Copy by value.
- Object reference behaviour.
- Reference assignment.
- Why `{}` === `{}` returns `false`.
- Why two variables can point to the same object.
- Shallow copy vs deep copy (Intro only → Arrays & Objects).

**5. Type Checking**

- `typeof` operator.
- `typeof` with primitive types.
- `typeof null` returns `"object"`.
- `typeof []` returns `"object"`.
- `typeof function` returns `"function"`.
- `Array.isArray()`.
- `Object.is()`.
- `instanceof` (introduction → Operators).

**6. Type Conversion**

Explicit conversion:

- `Number()`.
- `String()`.
- `Boolean()`.
- `parseInt()`.
- `parseFloat()`.
- Unary plus (`+`).
- Converting user input into numbers.
- Handling invalid conversions.

**7. Type Coercion**

Implicit conversion:

- What is type coercion?
- String conversion.
- Number conversion.
- Boolean conversion.
- Arithmetic coercion.
- Addition vs subtraction.
- Comparison coercion.
- Equality coercion.
- `==` vs `===`.
- Why strict equality is generally preferred.

**8. Truthy and Falsy Values**

Falsy values:

- `false`.
- `0`.
- `-0`.
- `0n`.
- `""`.
- `null`.
- `undefined`.
- `NaN`.

Truthy values:

- Non-empty strings.
- Non-zero numbers.
- Objects.
- Arrays.
- Functions.
- Empty arrays and empty objects.

**9. Understanding Type Conversion Rules**

- Primitive conversion (introduction).
- String conversion rules.
- Number conversion rules.
- Boolean conversion rules.
- How operators trigger coercion.
- Step-by-step method for predicting the result of an expression.

**10. Primitive Wrapper Behaviour (Awareness)**

- Why `"abc".length` works.
- Temporary boxing of primitive values.
- Primitive values vs wrapper objects.

### ⚠️ Common Confusion

- `null` vs `undefined`.
- `NaN` is a Number.
- `typeof null === "object"`.
- `typeof [] === "object"`.
- Empty array and empty object are truthy.
- `"5" + 1` vs `"5" - 1`.
- `0.1 + 0.2 !== 0.3`.
- `Number("")` returns `0`.
- `Number(null)` returns `0`.
- `Number(undefined)` returns `NaN`.
- `Number("abc")` returns `NaN`.
- `isNaN()` vs `Number.isNaN()`.
- `==` vs `===`.
- Copy by value vs reference.
- Why two separately created objects are not equal.

### 🧠 Mindset

- Always identify the type of a value before performing operations.
- Understand how JavaScript converts values.
- Prefer explicit conversion when handling user input.
- Prefer strict equality unless loose equality is specifically needed.

### 🧪 Practice

1. Identify the data types of different values.
2. Predict the output of `typeof` operations.
3. Convert strings into numbers.
4. Convert numbers into strings.
5. Predict truthy and falsy values.
6. Predict the output of `true + false`.
7. Predict the output of `null + 1`.
8. Predict the output of `"5" + 1`.
9. Predict the output of `"5" - 1`.
10. Predict `==` vs `===` comparisons.
11. Check whether a value is `NaN`.
12. Safely convert a value received through `prompt()`.
13. Check whether a given value is an array.
14. Predict equality between primitive values and objects.
15. Analyze mixed-type expressions step by step.

### 🎯 Usage

- Form validation.
- API response validation.
- Data conversion.
- Conditional logic.
- Handling user input.
- Understanding JavaScript behaviour.

---

## 3. Operators & Expressions

### ✅ Teach

**1. Introduction to Operators**

- What are operators?
- What are operands?
- What are operations?
- Unary operators.
- Binary operators.
- Ternary operators.
- Expression vs statement.
- What value does an expression produce?

**2. Arithmetic Operators**

- Addition (`+`).
- Subtraction (`-`).
- Multiplication (`*`).
- Division (`/`).
- Modulus (`%`).
- Exponentiation (`**`).
- Negative numbers with modulus.
- String concatenation using `+`.

**3. Comparison Operators**

- Equal (`==`).
- Strict equal (`===`).
- Not equal (`!=`).
- Strict not equal (`!==`).
- Greater than (`>`).
- Less than (`<`).
- Greater than or equal (`>=`).
- Less than or equal (`<=`).
- String comparison.
- Mixed-type comparison.
- Comparing `NaN`.
- Why `NaN !== NaN`.

**4. Logical Operators**

- Logical AND (`&&`).
- Logical OR (`||`).
- Logical NOT (`!`).
- Short-circuit evaluation.
- `&&` and `||` return operands, not necessarily booleans.
- Combining multiple conditions.
- Double NOT (`!!`) for boolean conversion.

**5. Nullish Coalescing**

- Nullish coalescing operator (`??`).
- Difference between `??` and `||`.
- Handling `null` and `undefined`.
- Default values with `??`.

**6. Optional Chaining**

- Optional chaining (`?.`).
- Basic property access.
- Preventing errors when accessing potentially missing properties.
- Optional chaining with method calls (Intro only → Objects).

**7. Assignment Operators**

- Simple assignment (`=`).
- Addition assignment (`+=`).
- Subtraction assignment (`-=`).
- Multiplication assignment (`*=`).
- Division assignment (`/=`).
- Modulus assignment (`%=`).
- Exponentiation assignment (`**=`).
- Logical assignment:
  - `||=`.
  - `&&=`.
  - `??=`.

**8. Unary Operators**

- Unary plus (`+`).
- Unary minus (`-`).
- Increment (`++`).
- Decrement (`--`).
- `typeof`.
- `void` (awareness).
- `delete` (Intro only → Objects).
- `!`.

**9. Ternary Operator**

- Conditional operator (`?:`).
- Syntax and execution.
- Single-condition ternary.
- Nested ternary.
- Ternary vs `if/else`.
- When to avoid nested ternaries.

**10. Type-Related Operators**

- `typeof`.
- `instanceof`.
- `in` (Intro only → Objects).

**11. Operator Precedence & Associativity**

- What is operator precedence?
- What is associativity?
- Evaluation order.
- Parentheses to control evaluation.
- Common precedence mistakes.
- Left-to-right vs right-to-left associativity.

**12. Additional Operators (Awareness)**

- Bitwise operators:
  - `&`.
  - `|`.
  - `^`.
  - `~`.
  - `<<`.
  - `>>`.
  - `>>>`.
- `in`.
- `delete`.

### ⚠️ Common Confusion

- `=` vs `==` vs `===`.
- `==` vs `===`.
- `+` with strings vs numbers.
- Pre-increment vs post-increment.
- `&&` and `||` returning operands.
- `||` vs `??` when values are `0`, `""` or `false`.
- `!value` vs `!!value`.
- Operator precedence.
- Associativity.
- `NaN` comparisons.
- Optional chaining vs normal property access.

### 🧠 Mindset

- Every expression produces a value.
- Ask: What is the value of this expression?
- Identify operand types before evaluating an operation.
- Use parentheses when the intended evaluation order is not obvious.

### 🧪 Practice

1. Predict arithmetic operation outputs.
2. Predict increment and decrement outputs.
3. Evaluate logical expressions.
4. Predict `&&` and `||` short-circuit results.
5. Compare `||` and `??`.
6. Use ternary operators for conditional messages.
7. Rewrite simple conditions using ternary operators.
8. Predict outputs involving mixed data types.
9. Solve operator precedence questions.
10. Create a simple discount calculation.
11. Create a condition that checks multiple eligibility requirements.
12. Use logical assignment operators to assign default values.

### 🎯 Usage

- Calculations.
- Conditional expressions.
- Default values.
- Form validation.
- Application logic.
- Data comparison.

---

## 4. Control Flow & Conditional Statements

### ✅ Teach

**1. Introduction to Control Flow**

- What is control flow?
- Why do programs need decisions?
- Sequential execution.
- Conditional execution.
- Branching.

**2. If Statements**

- `if`.
- `if...else`.
- `if...else if...else`.
- Multiple conditions.
- Nested `if`.
- Truthy and falsy values in conditions.
- Conditions using logical operators.

**3. Guard Clauses**

- What are guard clauses?
- Early exit from a condition.
- Avoiding unnecessary nested conditions.
- Early return pattern (Intro only → Functions).

**4. Switch Statements**

- `switch`.
- `case`.
- `break`.
- `default`.
- Grouped cases.
- Fallthrough.
- Strict equality behaviour in switch.
- Block scope inside case statements.
- Braces around `let` and `const` declarations in cases.

**5. Choosing Conditional Structures**

- `if/else` vs `switch`.
- `if/else` vs ternary.
- When to use nested conditions.
- When to avoid nested conditions.
- `switch(true)` pattern (awareness only).

### ⚠️ Common Confusion

- `=` instead of `===`.
- Missing `break` in switch.
- Fallthrough behaviour.
- Incorrect condition order.
- First matching `else if` branch wins.
- Truthy and falsy conditions.
- Deeply nested conditions.
- Ternary operators becoming difficult to read.

### 🧠 Mindset

- Every branch should answer a specific question.
- Check conditions in the correct order.
- Keep conditions readable.
- Prefer simple and understandable logic over complicated nested conditions.

### 🧪 Practice

1. Check whether a number is positive, negative or zero.
2. Check whether a number is even or odd.
3. Create a student grade calculator.
4. Create a login validation system.
5. Create a voting eligibility checker.
6. Create a simple calculator using `switch`.
7. Display the day of the week using `switch`.
8. Create a traffic light decision system.
9. Implement Rock-Paper-Scissors logic.
10. Implement FizzBuzz for a single number.
11. Check whether a year is a leap year.
12. Create a discount eligibility checker.
13. Create a simple role-based access checker.

### 🎯 Usage

- Form validation.
- Authentication.
- Authorization.
- Pricing logic.
- User permissions.
- Application decision-making.

---

## 5. Loops & Iteration Fundamentals

### ✅ Teach

**1. Introduction to Loops**

- What are loops?
- Why do we need loops?
- Repeating statements.
- Loop initialization.
- Loop condition.
- Loop update.
- Entry-controlled vs exit-controlled loops.

**2. Types of Loops**

**For Loop**

- Syntax.
- Initialization.
- Condition.
- Increment/decrement.
- Execution flow.
- Multiple variables in a loop.

**While Loop**

- Syntax.
- Condition-based repetition.
- When to use `while`.

**Do-While Loop**

- Syntax.
- Executes at least once.
- Difference between `while` and `do...while`.

**3. Loop Control Statements**

- `break`.
- `continue`.
- Difference between `break` and `continue`.
- Infinite loops.
- `while(true)` with `break`.

**4. Nested Loops**

- What are nested loops?
- Inner and outer loops.
- Execution flow.
- Nested loops for pattern printing.
- Basic understanding of nested loop complexity (introduction).

**5. Common Loop Patterns**

- Counter pattern.
- Accumulator pattern.
- Flag pattern.
- Searching pattern.
- Counting pattern.
- Minimum/maximum tracking.

**6. Looping Through Collections (Intro only → Arrays & Objects)**

Minimum introduction to arrays:

- Array literal: `[1, 2, 3]`.
- Accessing elements: `arr[0]`.
- Array length: `arr.length`.

Minimum introduction to objects:

- Object literal: `{ a: 1 }`.
- Property access: `obj.a`.

**7. Additional Iteration Techniques**

- `for...of`:
  - Basic syntax.
  - Iterating over strings.
  - Iterating over arrays (Intro only → Arrays).
- `for...in`:
  - Basic syntax.
  - Iterating over object properties (Intro only → Objects).
  - Enumerable properties.
- `forEach()` (Intro only → Arrays).
- `Object.keys()`, `Object.values()` and `Object.entries()` (Intro only → Objects).

**8. Loop Debugging & Analysis**

- Dry-run.
- Trace tables.
- Tracking variable values.
- Understanding loop execution step by step.
- Finding incorrect loop conditions.
- Off-by-one errors.
- Loop termination conditions.

**9. Advanced Loop Awareness**

- Labeled `break`.
- Labeled `continue`.
- `var` vs `let` inside loops with `setTimeout()` (Preview → Closures).

### ⚠️ Common Confusion

- `for` vs `while` vs `do...while`.
- `for...in` vs `for...of`.
- `break` vs `continue`.
- `<` vs `<=`.
- Infinite loops.
- Off-by-one errors.
- Incorrect initialization.
- Incorrect update conditions.
- Why `forEach()` cannot use `break` or `continue`.
- Why `for...in` can access inherited enumerable properties.
- `var` vs `let` in asynchronous loop callbacks.

### 🧠 Mindset

Before writing a loop, identify:

1. Where does it start?
2. When should it stop?
3. What changes in each iteration?
4. What should happen in each iteration?

Learn to dry-run a loop before executing it.

### 🧪 Practice

1. Print numbers from 1 to 10 using `for`.
2. Print numbers from 10 to 1 using `while`.
3. Print even numbers from 1 to 20.
4. Print odd numbers from 1 to 15 using `while`.
5. Print the multiplication table of 5.
6. Calculate the sum of numbers from 1 to 100.
7. Print numbers divisible by 3 from 1 to 50.
8. Ask the user for a number and print whether it is even or odd. Keep asking until the user cancels or enters an empty value.
9. Count numbers between 1 and 100 divisible by both 3 and 5.
10. Stop a loop when the first number divisible by 7 is found.
11. Skip numbers divisible by 3 between 1 and 20.
12. Print only the first five odd numbers between 1 and 100 using a counter.
13. Print a right-angled triangle of stars with five rows using nested loops.
14. Print the first 10 Fibonacci numbers.
15. Count vowels in a given string.
16. Find the largest number in a given array (Intro only → Arrays).
17. Calculate the factorial of a number.
18. Check whether a number is prime.
19. Check whether a string is a palindrome.
20. Reverse a number and calculate the sum of its digits.

### 🎯 Usage

- Processing collections.
- Repeating operations.
- Searching and filtering.
- Calculations.
- Rendering multiple items.
- Data processing.
- Problem-solving and DSA.

---

## 6. Strings & String Operations

### ✅ Teach

**1. String Fundamentals**

- What is a string?
- Creating strings.
- Single quotes vs double quotes vs template literals.
- String indexing.
- Zero-based indexing.
- String `.length`.
- Accessing individual characters.
- Accessing characters outside the valid range.
- Strings are immutable.
- Escape sequences.
- Multi-line strings.
- Unicode and basic awareness of UTF-16 indexing.

**2. String Operations**

- Concatenation using `+`.
- Concatenation using template literals.
- String interpolation.
- Repeating strings using `repeat()`.
- Accessing characters using bracket notation.
- `charAt()`.
- `at()`.

**3. Searching in Strings**

- `includes()`.
- `indexOf()`.
- `lastIndexOf()`.
- `startsWith()`.
- `endsWith()`.

**4. Extracting Strings**

- `slice()`.
- `substring()`.
- Difference between `slice()` and `substring()`.
- Negative indexes in `slice()`.
- Extracting specific characters.

**5. Modifying String Results**

- `toUpperCase()`.
- `toLowerCase()`.
- `trim()`.
- `trimStart()`.
- `trimEnd()`.
- `replace()`.
- `replaceAll()`.
- Why string methods return new strings rather than modifying the original.

**6. Splitting and Joining**

- `split()`.
- Converting a string into an array.
- Splitting using spaces, commas and other delimiters.
- Joining array elements back into a string (Intro only → Arrays).

**7. String Conversion and Formatting**

- `String()`.
- Template literals.
- Embedding expressions.
- Basic number-to-string formatting.
- Combining strings with user input.

**8. Basic String Problem-Solving**

- Character counting.
- Vowel counting.
- Word counting.
- Reversing strings.
- Palindrome checking.
- Finding repeated characters (introduction).
- Basic string validation.

### ⚠️ Common Confusion

- Strings are immutable.
- String indexing starts from zero.
- `.length` vs last valid index.
- `slice()` vs `substring()`.
- `indexOf()` returns `-1` when not found.
- `includes()` returns a boolean.
- `replace()` vs `replaceAll()`.
- `trim()` does not modify the original string.
- String concatenation vs numerical addition.
- Case-sensitive string comparisons.

### 🧠 Mindset

- Strings represent textual data.
- Understand the input before processing it.
- Remember that string methods generally return new strings.
- Break string problems into smaller operations.

### 🧪 Practice

1. Create a string and print its length.
2. Extract the first and last characters.
3. Convert a string to uppercase and lowercase.
4. Remove extra spaces using `trim()`.
5. Check whether a string contains a particular word.
6. Check whether a string starts or ends with a given value.
7. Replace a particular word.
8. Split a sentence into individual words.
9. Reverse a string using a loop.
10. Reverse a string using string and array methods.
11. Count the vowels in a string.
12. Count the number of words in a sentence.
13. Check whether a string is a palindrome.
14. Count how many times a particular character appears.
15. Capitalize the first character of a given string.
16. Convert a sentence into title case.

### 🎯 Usage

- Form inputs.
- Search functionality.
- Text formatting.
- Username and email validation.
- Displaying dynamic content.
- Processing API data.
- Data transformation.

---

## 7. Functions

### ✅ Teach

**1. Introduction to Functions**

- What are functions?
- Why do we need functions?
- Reusability.
- Code organization.
- Function definition vs function invocation.
- Function call.
- Function execution.

**2. Function Structure**

- Function name.
- Parameters.
- Function body.
- Return statement.
- Function invocation.
- Parameters vs arguments.
- Function return values.
- Functions without return values.
- Default return value (`undefined`).

**3. Types of Function Syntax**

**Function Declaration**

- Syntax.
- Named functions.
- Function declaration hoisting.

**Function Expression**

- Syntax.
- Named function expressions.
- Anonymous function expressions.
- Function expressions and hoisting.

**Arrow Functions**

- Arrow function syntax.
- Single-parameter syntax.
- Multiple parameters.
- Implicit return.
- Explicit return.
- Returning an object literal using `() => ({})`.
- Arrow functions vs regular functions.

**4. Parameters and Arguments**

- Parameters vs arguments.
- Missing arguments.
- Extra arguments.
- Default parameters.
- Rest parameters.
- Rest parameter must be the last parameter.
- The `arguments` object (regular functions only).
- Why arrow functions do not have their own `arguments`.

**5. Return Statements**

- What does `return` do?
- Returning values.
- Returning strings, numbers and booleans.
- Returning arrays and objects (Intro only → Arrays & Objects).
- Returning multiple values using an array or object.
- Early return.
- Returning vs printing.
- Code execution after `return`.

**6. Rest and Spread**

- Rest syntax in function parameters.
- Spread syntax in function calls.
- Difference between rest and spread.
- Passing an array as individual arguments.
- Using rest parameters to accept unlimited arguments.
- Spread with arrays and objects (Intro only → Arrays & Objects).

**7. Function Hoisting**

- Function declaration hoisting.
- Function expression hoisting.
- Arrow function hoisting.
- Function declarations vs function expressions.
- TDZ when function expressions are assigned using `let` and `const`.

**8. Function Scope and Lexical Environment**

- Local scope.
- Global scope.
- Function scope.
- Lexical scope.
- Scope chain.
- Variable accessibility.
- Nested functions.
- Variable shadowing inside functions.

**9. Function Execution**

- What happens when a function is called?
- Execution context (introduction).
- Global execution context.
- Function execution context.
- Call Stack.
- Function invocation and stack frames.
- Stack overflow.
- Execution order of nested function calls.

**10. First-Class Functions**

- Functions as values.
- Assigning functions to variables.
- Passing functions as arguments.
- Returning functions from other functions.
- Storing functions inside arrays and objects (Intro only → Arrays & Objects).

**11. Callback Functions**

- What is a callback?
- Passing a function as an argument.
- Executing a callback inside another function.
- Synchronous callbacks.
- Basic callback examples.
- Callback use cases.

**12. Higher-Order Functions (HOF)**

- What is a higher-order function?
- Functions accepting other functions.
- Functions returning other functions.
- Relationship between callbacks and HOFs.
- Built-in HOFs:
  - `map()` (Intro only → Arrays).
  - `filter()` (Intro only → Arrays).
  - `reduce()` (Intro only → Arrays).
- Custom higher-order functions.

**13. Pure and Impure Functions**

- What is a pure function?
- What is an impure function?
- Same input, same output.
- Side effects.
- Global variable modification.
- External state modification.
- Why `console.log()` is a side effect.
- Function output vs console output.

**14. Closures and Lexical Scoping**

- What is a closure?
- How closures are created.
- Lexical environment.
- Accessing outer function variables.
- Preserving variables after outer function execution.
- Private variables.
- Data privacy using closures.
- Closures in loops.
- `var` vs `let` with `setTimeout()`.
- Practical closure applications:
  - Counter.
  - Data privacy.
  - `once()` function.
  - Simple memoization.

**15. IIFE**

- What is an Immediately Invoked Function Expression?
- IIFE syntax.
- Named vs anonymous IIFE.
- Why IIFEs are used.
- Creating private scope.
- IIFE vs normal function.
- Basic module pattern (introduction).

**16. Understanding `this` (Intro only → Objects)**

- What is `this`?
- Global context.
- Regular function context (basic).
- `this` inside object methods.
- Method call vs standalone function call.
- Arrow functions and lexical `this`.
- Regular function vs arrow function.
- `call()`, `apply()` and `bind()` (introduction).
- Detailed `this` behaviour and method binding → Objects / Advanced JavaScript.

**17. Advanced Function Concepts (Awareness Only)**

- Recursion:
  - Base case.
  - Recursive case.
  - Call stack.
  - Stack overflow.
- Currying.
- Function composition.
- Constructor functions and `new` (introduction → Objects).

### ⚠️ Common Confusion

- Function declaration vs function expression.
- Regular function vs arrow function.
- Function call `fn()` vs function reference `fn`.
- Parameters vs arguments.
- Rest vs spread.
- `return` vs `console.log()`.
- Missing return statements.
- Implicit return vs explicit return.
- Function hoisting vs variable hoisting.
- Callback vs HOF.
- Closure vs scope.
- Closure vs HOF.
- Pure vs impure functions.
- Arrow function vs regular function `this`.
- Recursion without a base case.
- Why arrow functions do not have their own `this` or `arguments`.

### 🧠 Mindset

- One function should ideally perform one clear task.
- Think of functions as input → processing → output.
- Avoid unnecessary global variables.
- Prefer reusable functions.
- Understand what a function returns, not just what it prints.
- Use callbacks when behaviour needs to be passed into another function.

### 🧪 Practice

1. Create a function to add two numbers.
2. Create a function to calculate the area of a rectangle.
3. Convert a regular function into an arrow function.
4. Create a function with default parameters.
5. Create a function that accepts unlimited numbers using rest parameters.
6. Write a function that returns the sum of all arguments.
7. Create a function that returns multiple values using an object.
8. Predict outputs involving function hoisting.
9. Create a callback function.
10. Create a custom higher-order function.
11. Create a reusable discount calculator using HOF.
12. Create a pure function to transform a value.
13. Convert an impure function into a pure function.
14. Create a counter using closures.
15. Create a function that returns another function.
16. Create a `multiplier(n)` function using closures.
17. Create a `once(fn)` function that executes only once.
18. Create a simple memoized function using closures.
19. Create an IIFE to isolate variables.
20. Create a recursive factorial function.
21. Create a recursive sum from 1 to n.
22. Demonstrate `this` inside regular and arrow functions in an object.
23. Fix a loop closure problem using `let`.

### 🎯 Usage

- Reusable application logic.
- Event handlers.
- Data transformation.
- Callbacks.
- Array operations.
- Closures and private state.
- Functional programming.
- Code organization.

### Functions Questions

#### A. Hoisting and Function Types

**Q1.** What is the difference between a function declaration and a function expression in terms of hoisting?

**Q2.** Predict the output:

```js
greet();

function greet() {
  console.log("Hello!");
}
```

**Q3.** Predict the output and explain why it differs from Q2:

```js
sayBye();

const sayBye = function () {
  console.log("Bye!");
};
```

**Q4.** Convert this function into an arrow function:

```js
function multiply(a, b) {
  return a * b;
}
```

#### B. Parameters and Arguments

**Q5.** Identify the parameters and arguments:

```js
function welcome(name) {
  console.log(name);
}

welcome("Anil");
```

**Q6.** How many parameters does this function have, and how many arguments are passed?

```js
function demo(a, b, c) {
  console.log(a, b, c);
}

demo(1, 2);
```

**Q7.** Predict the output:

```js
function sayHi(name = "Guest") {
  console.log(`Hi, ${name}`);
}

sayHi();
```

**Q8.** What does `...` mean in these parameters?

```js
function abcd(...val) {
  console.log(val);
}

abcd(1, 2, 3, 4, 5);

function xyz(a, b, ...val) {
  console.log(a, b, val);
}

xyz(1, 2, 3, 4, 5, 6, 7);
```

**Q9.** Use rest parameters to accept any number of scores and return their total.

**Q10.** Where does `...` act as spread instead of rest? Write a function call that spreads an array into individual arguments.

#### C. Return Values

**Q11.** Fix the following function using an early return:

```js
function checkAge(age) {
  if (age < 18) {
    console.log("Too Young");
  } else {
    console.log("Allowed");
  }
}
```

**Q12.** Predict the output:

```js
function f() {
  return;
}

console.log(f());
```

**Q13.** Write a recursive function `sumTo(n)`. What happens if you remove the base case?

**Q14.** What is the difference between `return` and `console.log()`?

#### D. First-Class and Higher-Order Functions

**Q15.** What does it mean that functions are first-class citizens?

**Q16.** Can you assign a function to a variable? How is it called?

**Q17.** Pass a function into another function and execute it inside.

**Q18.** What is a higher-order function?

**Q19.** Identify the higher-order function:

```js
[1, 2, 3].map(function (val) {
  return val * 2;
});
```

#### E. Pure and Impure Functions

**Q20.** Check whether the function is pure or impure. Why does the `console.log()` print `undefined`?

```js
let total = 0;

function addToTotal(num) {
  total += num;
}

console.log(addToTotal(15));
```

**Q21.** Convert the above function into a pure function.

#### F. Closures

**Q22.** What is a closure?

**Q23.** Predict the output:

```js
function outer() {
  let count = 0;

  return function () {
    count++;
    return count;
  };
}

let counter = outer();

console.log(counter());
console.log(counter());
console.log(counter());
```

**Q24.** Predict the output and fix it so it prints `0`, `1`, `2`:

```js
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
```

#### G. IIFE

**Q25.** Convert the following function into an IIFE:

```js
function init() {
  console.log("Hello");
}
```

**Q26.** What is the use of an IIFE? Create a private variable and expose getter and setter functions.

#### H. `this`

**Q27.** Predict the output of `this.name` inside a regular method vs an arrow function defined in the same object.

---

# PART B — ARRAYS & OBJECTS

## 8. Arrays

### 1. Array Fundamentals

**Teach:**

- What is an array?
- Why do we need arrays?
- Normal variables vs arrays.
- Creating arrays.
- Array literals.
- Empty arrays.
- Arrays with different data types.
- Zero-based indexing.
- Accessing array elements.
- Modifying array elements.
- Array `.length`.
- Accessing elements outside the valid range.
- Arrays are mutable.
- Arrays are reference values.
- Arrays can contain other arrays and objects.
- `Array.isArray()`.
- Sparse arrays (introduction).
- Difference between an array index and array length.

### 2. Adding, Removing and Modifying Elements

**Teach:**

- Adding elements using index assignment.
- Replacing existing elements.
- Removing elements using `delete` (awareness).
- Array mutation.
- Adding and removing using array methods.

**Methods:**

- `push()`.
- `pop()`.
- `shift()`.
- `unshift()`.
- `splice()`.

### 3. Array Methods

**A. Adding and Removing**

- `push()`.
- `pop()`.
- `shift()`.
- `unshift()`.
- `splice()`.

**B. Extracting and Combining**

- `slice()`.
- `concat()`.
- `join()`.

**C. Searching**

- `indexOf()`.
- `lastIndexOf()`.
- `includes()`.
- `find()`.
- `findIndex()`.

**D. Iteration and Transformation**

- `forEach()`.
- `map()`.
- `filter()`.
- `reduce()`.

**E. Condition Checking**

- `some()`.
- `every()`.

**F. Rearranging and Flattening**

- `reverse()`.
- `sort()`.
- `flat()`.
- `flatMap()` (introduction).

**G. Additional Useful Methods**

- `at()`.
- `Array.from()` (introduction).
- `Array.of()` (awareness).
- `toSorted()` (introduction).
- `toReversed()` (introduction).
- `toSpliced()` (awareness).

### 4. Array Iteration

**Teach:**

- Traditional `for` loop.
- `while` loop.
- `for...of`.
- `forEach()`.
- Iterating using array indexes.
- Accessing both index and value.
- Callback parameters:
  - Current element.
  - Current index.
  - Original array.
- Difference between traditional loops and array iteration methods.
- When to use each approach.

### 5. Array Destructuring

**Teach:**

- What is destructuring?
- Extracting array elements.
- Assigning elements to variables.
- Skipping elements.
- Default values.
- Nested array destructuring.
- Rest elements in destructuring.
- Swapping variables.
- Destructuring function return values.

**Example:**

```js
let arr = [1, 2, 3, 4, 5];

let [a, b, , c] = arr;
```

### 6. Spread Operator

**Teach:**

- What is the spread operator?
- Spread vs rest.
- Spreading arrays.
- Copying arrays.
- Reference assignment vs shallow copy.
- Merging arrays.
- Adding elements while copying.
- Passing array elements as function arguments.
- Shallow copying nested arrays.
- Understanding nested reference sharing.

**Example:**

```js
let arr = [1, 2, 3, 4, 5, 6];

let refArr = arr;
let newArr = [...arr];
```

### 7. Copying Arrays

**Teach:**

- Reference assignment.
- Shallow copy.
- Spread operator.
- `slice()` for copying.
- `Array.from()`.
- Why copying an array does not automatically copy nested objects.
- Deep copy vs shallow copy.
- `structuredClone()` (introduction).

### 8. Array Sorting

**Teach:**

- `sort()`.
- Default sorting behaviour.
- Lexicographical sorting.
- Sorting numbers using compareFn.
- Ascending order.
- Descending order.
- Sorting strings.
- Sorting objects using a property (introduction).
- Mutation caused by `sort()`.
- Non-mutating sorting using `toSorted()` (introduction).

### 9. Common Confusions

- `splice()` vs `slice()`.
- `map()` vs `forEach()`.
- `filter()` vs `find()`.
- `find()` vs `findIndex()`.
- `some()` vs `every()`.
- `push()` vs `unshift()`.
- `pop()` vs `shift()`.
- `map()` vs `filter()`.
- `reduce()` and its accumulator.
- Why `reduce()` should generally receive an initial value.
- Reference assignment vs shallow copy.
- Shallow copy vs deep copy.
- Mutating vs non-mutating methods.
- `sort()` behaviour without compareFn.
- Lexicographical vs numerical sorting.
- `forEach()` cannot break or continue.
- Array index vs array length.
- `delete` vs `splice()` when removing elements.
- Empty array truthiness.

### 10. Array Questions

1. Create an array with three fruits and print the second fruit.
2. Add `"Mango"` at the end and `"Pineapple"` at the beginning of `fruits = ["Apple", "Banana"]`.
3. Replace `"Banana"` with `"Kiwi"`.
4. Explain the difference between `push()` and `unshift()`.
5. Remove the last item using an array method.
6. Insert `"Red"` and `"Blue"` at index 1 in `colors = ["Green", "Yellow"]` using `splice()`.
7. Extract the middle three elements from `items = [1, 2, 3, 4, 5, 6]`.
8. Sort this array alphabetically and then reverse it: `names = ["Zara", "Arjun", "Mira", "Bhavya"]`.
9. Use `map()` to square each number in `arr = [1, 2, 3, 4]`.
10. Use `filter()` to keep numbers greater than 10 in `arr = [5, 12, 8, 20, 3]`.
11. Use `reduce()` to calculate the sum of `arr = [10, 20, 30]`.
12. Use `find()` to get the first number less than 10 in `arr = [12, 15, 3, 8, 20]`.
13. Use `some()` to check whether any student scored below 35 in `arr = [45, 60, 28, 90]`.
14. Use `every()` to check whether all numbers are even in `arr = [2, 4, 6, 8, 10]`.
15. Destructure `fullName = ["Harsh", "Sharma"]` into `firstName` and `lastName`.
16. Merge two arrays using spread: `a = [1, 2]`, `b = [3, 4]`.
17. Add `"India"` to the beginning of `countries = ["USA", "UK"]` using spread.
18. Clone `arr = [1, 2, 3]` without creating a reference assignment.
19. Check whether a given variable is an array using `Array.isArray()`.
20. Sort an array of numbers in ascending and descending order using compareFn.
21. Find the maximum and minimum values in an array.
22. Remove duplicate values from an array.
23. Count how many times a particular element appears.
24. Find the total of all even numbers using `filter()` and `reduce()`.
25. Convert an array of names into uppercase using `map()`.
26. Create a new array containing only unique values.
27. Find the second-largest number in an array.
28. Flatten a nested array using `flat()`.
29. Explain the difference between `sort()` and `toSorted()`.

### 11. Array Practice Projects

**Beginner**

- User Filtering Logic.
- Salary Reducer.
- Student Marks Analysis.
- Product Filtering and Sorting.

**Intermediate**

- Shopping Cart.
- Expense Tracker.
- Student Result Management.
- Unique User List.
- Product Search and Filter System.

### 🎯 Usage

- Managing lists.
- API response processing.
- Rendering UI items.
- Shopping carts.
- Filtering and searching.
- Data transformation.
- State management.

---

## 9. Objects

### 1. Object Fundamentals

**Teach:**

- What is an object?
- Why do we use objects?
- Real-world representation using objects.
- Object vs array.
- Object literals.
- Empty objects.
- Properties and key-value pairs.
- Keys and values.
- Property names.
- String and Symbol property keys.
- Number and boolean keys are converted to strings.
- Accessing object properties:
  - Dot notation (`object.key`).
  - Bracket notation (`object["key"]`).
  - Dynamic property access (`object[var]`).
- Static keys vs dynamic keys.
- Adding properties.
- Updating properties.
- Deleting properties using `delete`.
- Checking property existence using `in`.
- Checking own properties using `Object.hasOwn()`.
- Objects are mutable.
- Objects are reference values.
- Property access for missing properties.
- Object property order (basic awareness).

### 2. Nested Objects

**Teach:**

- What is object nesting?
- Creating objects inside objects.
- Nested object structures.
- Accessing nested properties.
- Deep property access.
- Accessing missing properties.
- Understanding `undefined` during nested access.
- Optional chaining to handle missing properties.
- Nested arrays inside objects.
- Objects inside arrays (introduction).

### 3. Object Destructuring

**Teach:**

- What is object destructuring?
- Extracting properties.
- Renaming variables.
- Default values.
- Nested object destructuring.
- Rest properties.
- Destructuring function parameters.
- Destructuring returned objects.
- Destructuring vs direct property access.

**Example:**

```js
const user = {
  name: "Anil",
  address: {
    locations: {
      lat: 123.44,
      lng: 56.33,
    },
  },
};

let {
  address: {
    locations: { lat, lng },
  },
} = user;
```

### 4. Object Iteration

**Teach:**

- `for...in`.
- `Object.keys()`.
- `Object.values()`.
- `Object.entries()`.
- Using `forEach()` with object methods.
- Using `for...of` with `Object.entries()`.
- Iterating through keys.
- Iterating through values.
- Iterating through key-value pairs.
- Own vs inherited enumerable properties.
- Why `for...in` can access inherited enumerable properties.
- Why `Object.keys()`, `Object.values()` and `Object.entries()` return own enumerable string-keyed properties.

### 5. Copying Objects

**Teach:**

- Reference assignment.
- Reference sharing.
- Shallow copy.
- Spread operator.
- `Object.assign()`.
- Nested reference sharing.
- Deep copy vs shallow copy.
- `structuredClone()`.
- Deep cloning with `JSON.parse(JSON.stringify())`.
- Limitations of JSON-based cloning.
- Limitations of `structuredClone()`:
  - Functions cannot be cloned.
  - Certain special values and objects have limitations.
  - DOM nodes cannot be cloned this way.

**Example:**

```js
const user = {
  name: "Anil",
  address: {
    city: "Jodhpur",
  },
};

const refUser = user;
const shallowUser = { ...user };
```

### 6. Optional Chaining

**Teach:**

- What is optional chaining?
- Why is it needed?
- Accessing nested properties using `?.`.
- Optional chaining with arrays.
- Optional chaining with methods.
- Optional function calls.
- Difference between normal access and optional chaining.
- Combining optional chaining with nullish coalescing.

**Example:**

```js
const user = {
  address: {
    city: "Jodhpur",
  },
};

console.log(user?.address?.city);
console.log(user?.profile?.email);
```

### 7. Computed Properties and Object Shorthand

**Teach:**

**Computed Properties**

- What are computed properties?
- Dynamic property names.
- Using variables as property keys.
- Expressions inside computed property names.

**Property Shorthand**

- What is property shorthand?
- Using existing variables as object properties.
- Difference between normal property assignment and shorthand.

**Method Shorthand**

- Defining methods inside objects.
- Method shorthand syntax.
- Calling object methods.
- `this` inside object methods.
- Regular method vs arrow function as an object property.

**Example:**

```js
let role = "admin";
let name = "Anil";

const user = {
  name,
  age: 21,
  [role]: true,

  greet() {
    console.log(`Hello, ${this.name}`);
  },
};
```

### 8. Objects and `this`

**Teach:**

- What is `this`?
- `this` inside regular object methods.
- Method invocation and `this` binding.
- `this` vs the object name.
- Arrow functions and lexical `this`.
- Why arrow functions are generally unsuitable as object methods when method-specific `this` is required.
- Extracting a method and losing its original receiver.
- `call()`, `apply()` and `bind()` (basic introduction).
- Global `this` (awareness).
- Strict mode and regular function `this` (introduction).

### 9. Object Methods and Property Behaviour

**Teach:**

**Basic Object Methods**

- `Object.keys()`.
- `Object.values()`.
- `Object.entries()`.
- `Object.assign()`.
- `Object.hasOwn()`.
- `Object.fromEntries()`.

**Object Integrity Methods**

- `Object.freeze()`.
- `Object.seal()`.
- `Object.isFrozen()`.
- `Object.isSealed()` (awareness).

**Property Behaviour**

- Adding properties.
- Removing properties.
- Updating properties.
- Checking property existence.
- Own properties vs inherited properties.
- Shallow nature of `Object.freeze()`.
- Difference between freezing and sealing.
- Introduction to getters and setters.
- Getter and setter syntax.
- Getter and setter use cases.

**Additional Object Concepts (Awareness)**

- Constructor functions.
- `new` operator.
- Object creation using constructors.
- Prototype introduction.
- `Object.create()` (awareness).
- Detailed prototypes and inheritance → Advanced JavaScript.

### 10. Common Confusions

- Dot notation vs bracket notation.
- Static keys vs dynamic keys.
- Object vs array.
- Number/boolean keys vs string keys.
- Reference assignment vs shallow copy.
- Shallow copy vs deep clone.
- Nested reference sharing.
- `Object.keys()` vs `Object.values()` vs `Object.entries()`.
- `in` vs `Object.hasOwn()`.
- Own properties vs inherited properties.
- Normal access vs optional chaining.
- `Object.freeze()` vs `Object.seal()`.
- Why `Object.freeze()` is shallow.
- `Object.assign()` vs spread.
- Regular function vs arrow function as an object method.
- `this` inside object methods.
- Getter vs normal property.
- Object methods vs object properties.
- Why object destructuring uses property names.

### 11. Object Questions

1. Create a student object with `name`, `age` and `isEnrolled`.
2. Can an object key be a number or boolean? Explain.
3. Access the value of `"first-name"` from an object.
4. For `let key = "age"`, access `user[key]` dynamically.
5. Print the latitude from `locations = { city, coordinated: { lat, lng } }`.
6. What happens if `coordinated` is missing? Prevent the error using optional chaining.
7. Destructure `city` and `latitude` from the given object.
8. Destructure `"first-name"` into a variable called `firstName`.
9. Use `for...in` to log all keys of `course = { title, duration }`.
10. Use `Object.entries()` and `forEach()` to print key-value pairs as `key: value`.
11. Copy an object using the spread operator.
12. Deep clone a nested object using `structuredClone()`.
13. Use optional chaining to prevent errors while accessing nested properties.
14. Use a variable to dynamically assign an object property.
15. Add, update and delete properties from an object.
16. Check whether an object contains a particular property using `in` and `Object.hasOwn()`.
17. Extract all values using `Object.values()`.
18. Convert an array of key-value pairs into an object using `Object.fromEntries()`.
19. Merge two objects using the spread operator.
20. Destructure an object and assign default values.
21. Create a nested object representing a user profile.
22. Create a method inside an object that accesses its own properties using `this`.
23. Demonstrate the difference between regular functions and arrow functions as object methods.
24. Demonstrate reference assignment vs shallow copying.
25. Demonstrate why modifying a nested object in a shallow copy also affects the original object.
26. Use `Object.freeze()` and demonstrate its behaviour.
27. Explain the difference between `Object.freeze()` and `Object.seal()`.
28. Create an object with a getter and setter.

### 12. Object Practice Projects

**Beginner**

- Student Management System.
- Address Book.
- User Profile Manager.
- Product Inventory Management.

**Intermediate**

- Nested User Profile Manager.
- Shopping Cart using Objects and Arrays.
- Employee Management System.
- Product Inventory with Dynamic Property Updates.
- Address Book with Optional Chaining.
- Object Flattener (Stretch Goal).

### 🎯 Usage

- Representing real-world entities.
- User profiles.
- API responses.
- Application configuration.
- Product data.
- Database records.
- Managing structured information.
- Building frontend and backend applications.

---

# PHASE 1 COMPLETION CHECKLIST

By the end of this phase, a learner should be able to:

## 1. JavaScript Fundamentals

- [ ] Explain how JavaScript executes.
- [ ] Set up JavaScript in HTML.
- [ ] Use DevTools and console methods.
- [ ] Understand basic errors and debugging.

## 2. Variables and Data Types

- [ ] Understand `var`, `let` and `const`.
- [ ] Explain scope, hoisting, TDZ and shadowing.
- [ ] Identify all seven primitive data types.
- [ ] Understand reference values.
- [ ] Perform explicit and implicit type conversion.
- [ ] Predict truthy and falsy values.

## 3. Operators and Control Flow

- [ ] Understand arithmetic, comparison and logical operators.
- [ ] Understand operator precedence and associativity.
- [ ] Use `if`, `else` and `switch`.
- [ ] Write conditions using logical operators.
- [ ] Use ternary operators appropriately.

## 4. Loops and Strings

- [ ] Use `for`, `while` and `do...while`.
- [ ] Understand nested loops.
- [ ] Solve basic number and pattern problems.
- [ ] Understand string indexing and immutability.
- [ ] Use common string methods.
- [ ] Solve basic string manipulation problems.

## 5. Functions

- [ ] Write declarations, expressions and arrow functions.
- [ ] Understand parameters, arguments and return values.
- [ ] Use rest and spread.
- [ ] Understand function hoisting.
- [ ] Explain execution context and call stack.
- [ ] Understand callbacks and higher-order functions.
- [ ] Explain pure and impure functions.
- [ ] Understand closures and IIFEs.
- [ ] Understand basic `this` behaviour.

## 6. Arrays

- [ ] Create, access and modify arrays.
- [ ] Use common array methods.
- [ ] Understand `map`, `filter` and `reduce`.
- [ ] Perform array destructuring.
- [ ] Use spread to copy and merge arrays.
- [ ] Understand shallow copying.
- [ ] Sort, search and transform arrays.
- [ ] Solve array-based problems.

## 7. Objects

- [ ] Create and modify objects.
- [ ] Access static and dynamic properties.
- [ ] Understand nested objects.
- [ ] Use object destructuring.
- [ ] Iterate through object properties.
- [ ] Copy and clone objects.
- [ ] Understand optional chaining.
- [ ] Use computed properties and shorthand.
- [ ] Understand `this` inside object methods.
- [ ] Use common Object methods.
- [ ] Understand reference behaviour and nested objects.

---

# NEXT PHASE — TOPICS TO BE TAUGHT AFTER OBJECTS

These topics are intentionally not covered in depth in Phase 1.

They are included here to establish the learning roadmap.

## 1. Advanced JavaScript

- Execution Context (in depth).
- Call Stack (in depth).
- Event Loop.
- Microtasks and Macrotasks.
- Prototypes.
- Prototype Chain.
- Inheritance.
- Constructor Functions.
- Classes.
- `this` (in depth).
- `call()`, `apply()` and `bind()` (in depth).
- Advanced Closures.
- Currying.
- Function Composition.
- Generators.
- Iterators.
- Symbols.
- WeakMap and WeakSet.
- Map and Set.
- Garbage Collection.
- Memory Management.

## 2. DOM Manipulation

- What is DOM?
- Selecting HTML elements.
- Modifying elements.
- Creating and deleting elements.
- DOM Traversal.
- Attributes and properties.
- Class manipulation.
- Event Handling.
- Event Bubbling and Capturing.
- Event Delegation.
- Forms and validation.

## 3. Asynchronous JavaScript

- Synchronous vs asynchronous execution.
- Callbacks.
- Callback Hell.
- Promises.
- Promise Chaining.
- Promise Methods.
- Async/Await.
- Fetch API.
- Error Handling.
- Event Loop (in depth).
- API integration.

## 4. Browser APIs and Web Development

- Local Storage.
- Session Storage.
- Cookies.
- Browser APIs.
- Timers.
- Geolocation API.
- Clipboard API.
- Modules.
- Import and Export.
- JSON.
- HTTP Fundamentals.
