# 🎫 FreshApi - Angular & ASP.NET Core Freshdesk Integration

A fully functional full-stack web application built using **Angular 16** that integrates with the **Freshdesk REST API** to create and manage support tickets dynamically.

This project demonstrates third-party API integration, Angular routing, secure API communication.

---

## 📌 Project Overview

The **FreshApi-Angular** application allows users to:

- 🔐 Login as Admin  
- 🎫 Create support tickets  
- 📩 Submit customer queries directly to Freshdesk  
- 🔒 Secure API authentication using Freshdesk API Key  
- 🌐 Handle structured HTTP communication  

This project demonstrates real-world REST API integration using Angular HttpClient.

---

## 🚀 Features

- 🔐 Admin Login Authentication  
- 🎫 Create Freshdesk Support Tickets  
- 🌐 Freshdesk API Integration  
- 📡 HTTP Client Implementation  
- 🔒 Secure API Key Handling 
- 📱 Responsive UI Design  
- ⚡ Fast and Dynamic Ticket Submission  

---

## 🛠️ Technologies Used

### 🎨 Frontend
- Angular 16  
- TypeScript  
- HTML5  
- CSS3  
- Angular Router  
- Angular HttpClient Module  


### Create a account in FreshWorks
### 🌐 External API
- Freshdesk API  

---

## 🌐 API Used — Freshdesk REST API

This project integrates with the official Freshdesk API.

### 🔗 Base URL

```
https://yourdomain.freshdesk.com/api/v2/
```

### 📌 Endpoint Used

#### Create Ticket
```
POST /tickets
```

Authentication is handled using **Basic Authentication** with API Key encoded in Base64 format.

---



## 📂 Project Structure

```
FRESHAPI/
│
├── node_modules/
│
├── src/
│   ├── app/
│   │
│   │   ├── admin/
│   │   │   ├── admin.component.ts
│   │   │   ├── admin.component.html
│   │   │   ├── admin.component.css
│   │   │   └── admin.component.spec.ts
│   │   │
│   │   ├── adminpage/
│   │   │   ├── adminpage.component.ts
│   │   │   ├── adminpage.component.html
│   │   │   ├── adminpage.component.css
│   │   │   └── adminpage.component.spec.ts
│   │   │
│   │   ├── landing/
│   │   │   ├── landing.component.ts
│   │   │   ├── landing.component.html
│   │   │   ├── landing.component.css
│   │   │   └── landing.component.spec.ts
│   │   │
│   │   ├── ticket/
│   │   │   ├── ticket.component.ts
│   │   │   ├── ticket.component.html
│   │   │   ├── ticket.component.css
│   │   │   └── ticket.component.spec.ts
│   │   │
│   │   ├── ticket.service.ts
│   │   ├── ticket.service.spec.ts
│   │   │
│   │   ├── app-routing.module.ts
│   │   ├── app.component.ts
│   │   ├── app.component.html
│   │   ├── app.component.css
│   │   ├── app.component.spec.ts
│   │   └── app.module.ts
│   │
│   ├── assets/
│   ├── index.html
│   └── styles.css
│
├── angular.json
├── package.json
├── package-lock.json
└── README.md

---

## 📦 Installation

### 🔹 Step 1: Clone Repository

```bash
git clone https://github.com/Suryavisanth-30/FreshApi-Angular.git

```

---

### 🔹 Step 2: Navigate into Project Folder

```bash
cd FreshApi
```

---


### 🔹 Step 3: Install Dependencies

```bash
npm install
```

---

## ▶️ Running the Application

Start Angular development server:

```bash
ng serve --open
```

Application will run at:

```
http://localhost:4200/
```

---



## 🎯 Learning Objectives Demonstrated

- API Integration
- Secure API Key Management
- HTTP Communication
- Real-World Third-Party API Integration

---

## 📄 License

This project is open-source and built for educational and learning purposes.

---

## 👨‍💻 Developed By

**Suryavisanth Srinivasan**  
GitHub: https://github.com/Suryavisanth-30
