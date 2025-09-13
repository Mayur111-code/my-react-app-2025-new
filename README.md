# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


***********************************************************************************************************************************************





# 📚 LMS App (React)

A simple **Learning Management System (LMS)** built using **React.js**.  
This project allows users to **signup/login**, manage **students** and **courses**, and view stats in a dashboard.

---

## 🚀 Features

- 🔐 **User Authentication**
  - Signup with name, email & password
  - Login using email & password
  - Session stored in **localStorage**

- 👩‍🎓 **Student Management**
  - Add new students with details
  - View student list
  - Data persists in localStorage

- 📘 **Course Management**
  - Add new courses with name, duration & fees
  - View course list
  - Delete course option
  - Course count updates on dashboard

- 📊 **Dashboard**
  - Shows total students & courses count
  - Displays student/course data table

- ⚙️ **Settings Page**
  - Clear all student data
  - Clear all course data
  - Reset app to default

---

## 🛠️ Tech Stack

- **Frontend:** React (Vite)
- **Routing:** React Router DOM
- **State Management:** useState, useEffect
- **Storage:** localStorage
- **HTTP Client (optional):** Axios
- **Styling:** Bootstrap 5 + Custom CSS

---

## How to start server: 


# 1] json server :-       json-server --watch db.json
# 2] Application start :- npm run dev


