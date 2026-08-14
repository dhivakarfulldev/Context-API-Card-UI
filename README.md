# 🃏 Card UI - React Context API

A simple **Card UI project built using React.js** to demonstrate how the **Context API** can be used to avoid **Prop Drilling**.

The main motto of this repository is:

> **"Avoid Prop Drilling by using React Context API."**

This project contains two main components:

- 🃏 **Card Component**
- 🔘 **Button Component**

Instead of passing props from the `Card` component to the `Button` component, this project uses **React Context API** to share data directly with the component that needs it.

---

## 📌 Repository

This repository demonstrates a simple and practical use case of the **React Context API**.

Imagine that the `Button` component needs some data from the parent component.

Normally, we might pass the data like this:

```text
App
 ↓
Card
 ↓
Button
```
## without Context API
``` text
App
 │
 │ Props
 ↓
Card
 │
 │ Props
 ↓
Button
```

## with Context API

``` text

        Context Provider
               │
               ↓
              App
               │
               ↓
             Card
               │
               ↓
            Button
               │
               ↓
        Gets Context Data

 ```

## ✨ Features

   - ⚛️ Built with React.js
   - 🧠 Uses React Context API
   - 🚫 Avoids Prop Drilling
   - 🃏 Reusable Card Component- 
   - 🔘 Reusable Button Component
   - 🔢 Counter functionality
   ➕ Count increases by 1 on every button click
   - 🔄 Shares state using Context API
   - 📦 Simple and beginner-friendly project
   - 🎯 Focused on understanding React Context API      


## 🛠️ Technologies Used
     - React.js
     - JavaScript
     - React Context API
     - HTML5
     - CSS3
     - Vite
     - Git
     - GitHub    


## 🤝 Connect With Me

- 💼 **LinkedIn:** [Dhivakar R](https://www.linkedin.com/in/dhivakar--r/)

       