- DOM => Document Object Model
- Complete HTML webpage is an node - html, ead, body, div , h1 etc..
- DOM => Complete nodes structure of html webpage

# Topics

- DOM Tree structure - node, element, text, comment
- Select element - getElementByID, getElementsByClassName, querySelector, querySelectorAll
- text / content access - innerText, innerContent, innerHtml and Diff between innerText vs innerHTML
- Attribute Manipulation - getAttribute, setAttribute, removeAttribute
- Dynamic DOM Manipulation - createElement, appendChild, removeChild, prepend
- Style Updates via - .style and classList (add, remove, toggle)
- Live HTMLCollection vs static NodeList

- Use console.dir() to make html element in console appears as DOM object and not like HTML element.

# HTML Collection vs NodeList

## **Difference between HTMLCollection and NodeList**

| Feature               | HTMLCollection                                                    | NodeList                                                                                                             |
| --------------------- | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| **Contains**          | Only HTML Element nodes.                                          | Can contain different types of nodes, such as Element, Text, Comment, Document, DocumentType, DocumentFragment, etc. |
| **Node types**        | Only Element nodes (`nodeType = 1`).                              | Can contain different node types, each having a different `nodeType` value.                                          |
| **Nature**            | Always Live.                                                      | Can be Live or Static, depending on the DOM method used.                                                             |
| **Live collection**   | Automatically updates when the DOM changes.                       | Live NodeLists automatically update when the DOM changes.                                                            |
| **Static collection** | Not applicable.                                                   | Static NodeLists do not automatically update when the DOM changes.                                                   |
| `forEach()`           | Not directly supported.                                           | Supported, including on static and live NodeLists.                                                                   |
| `map()`               | Not directly supported.                                           | Not directly supported.                                                                                              |
| `filter()`            | Not directly supported.                                           | Not directly supported.                                                                                              |
| `reduce()`            | Not directly supported.                                           | Not directly supported.                                                                                              |
| **Convert to Array**  | Use `Array.from()` to convert into an actual array.               | Use `Array.from()` to convert into an actual array.                                                                  |
| **Example methods**   | `getElementsByClassName()`, `getElementsByTagName()`, `.children` | `querySelectorAll()`, `.childNodes`                                                                                  |

## **Different DOM selection methods**

| DOM property / method      | Returns                                                | Type                |
| -------------------------- | ------------------------------------------------------ | ------------------- |
| `getElementsByClassName()` | Elements matching a class name                         | Live HTMLCollection |
| `getElementsByTagName()`   | Elements matching a tag name                           | Live HTMLCollection |
| `querySelectorAll()`       | Elements matching a CSS selector                       | Static NodeList     |
| `.children`                | Only child HTML element nodes                          | Live HTMLCollection |
| `.childNodes`              | All child nodes, including elements, text and comments | Live NodeList       |

## **Node types and their&#x20;**`nodeType`**&#x20;values**

| Node type             | Example                             | `nodeType` |
| --------------------- | ----------------------------------- | ---------- |
| Element Node          | `<div>`, `<p>`, `<h1>`              | 1          |
| Text Node             | `Hello World`                       | 3          |
| Comment Node          | `<!-- comment -->`                  | 8          |
| Document Node         | `document`                          | 9          |
| DocumentType Node     | `<!DOCTYPE html>`                   | 10         |
| DocumentFragment Node | `document.createDocumentFragment()` | 11         |

## **Converting HTMLCollection / NodeList into an Array**

Neither HTMLCollection nor NodeList is an actual JavaScript Array. Use `Array.from()` to convert them.

**Important points to remember**

1. HTMLCollection → Always Live.
2. NodeList → Can be Live or Static.
3. `querySelectorAll()` → Static NodeList.
4. `.childNodes` → Live NodeList.
5. `.children` → Live HTMLCollection.
6. `forEach()` works with NodeList, whether live or static.
7. `map()`, `filter()` and `reduce()` require an actual Array (or another compatible implementation); use `Array.from()`.

---

---

# Events and Events Handlling

- Event Binding - addEventListener, removeEventListener
- Common Events - click, inputs, change, submit, mouseover, keyup, keydown
- Event object - target, type, preventDefault
- Event bubbling and event capturing
- Event Delegation
- event.target vs event.currentTarget
- Capturing phase vs Bubbling phase

# Form and Form Validarion

- reading values from input, textarea, select
- prevent default submission
- inline vs JS based validation
- Dhowing error messages conditionally'
- pattern attribute vs custom regex

```html
<input pattern="[a-z]{3,8}" required id="password" type="password" placeholder="password" />
```

```js
// for regex testing
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
let ans = emailRegex(emailValue); // is regex fulfill then it gives false, otherwise true
```

- diff between value and textContent
- Email password validator
- interactive feedback form with error highlights

# Intervals and Timeout

- setTimeout, clearTimeout
- setInterval, clearInterval
- delaying UI actions
- auto refresh
- setTimeout, setInterval recursion
- countdown timer

# LocalStorage, sessionStorage, and Cookies

- localStorage API - browser database, setItem, getItem, removeItem, clear. LocalStorage only stores strings.
- sessionStorage API - storage stored only tll browser is open or tab is open. Tab closed => data lost
- Storing and Retriving string vs JSON
- cookies => less data storage. But very usefull. Backend have its direct access. Cookies need manual encoding / expiration handling.
- basic cookie structure (manual key=value;path=/format). These are used for cross-tab authentication. .
- localStorage => Browser ke andr data store krne ke liye, joke browser band hone pe bhi saved rhega.
-
- sessionStorage => Temporary Data store krta hai. Means Tab / browser band ho jaane pe data delete ho jaata hai.
-
- cookies => Browser ki cookie nam ki property me ye data store krta hai. Ye cookies banai gayi, less but frequently acceseed data store krne ke liye banai gayi hai. eg.
- Best browser cookie editor and viewer =>
  ![alt text](image.png)

