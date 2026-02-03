# 🛒 Smart Product Review Dashboard

A full-stack **serverless web application** built using **React** and **AWS**, designed to demonstrate modern frontend engineering skills along with real cloud deployment.

This project allows users to browse products, view and submit reviews, and see ratings stored and fetched in real time from AWS services.

---

## 🧩 Features

### Frontend (React)
- Dark-themed, clean dashboard UI
- Product listing with **category filtering**
- **Price sorting** (low → high, high → low)
- Product detail pages with reviews
- Visual **star rating system (⭐⭐⭐⭐⭐)**
- Reusable components and clean folder structure

### Backend (AWS Serverless)
- REST APIs using **AWS API Gateway**
- Serverless logic with **AWS Lambda (Node.js 18, AWS SDK v3)**
- Review storage using **Amazon DynamoDB**
- Fully CORS-enabled APIs
- Deployed frontend using **S3 + CloudFront CDN**

---

## 🏗️ Architecture Overview
React Frontend
|
| HTTPS
v
CloudFront (CDN)
|
v
S3 (Static Website Hosting)
|
v
API Gateway (REST API)
|
v
AWS Lambda
|
v
DynamoDB


---

## 🛠️ Tech Stack

### Frontend
- React (Vite)
- JavaScript
- Custom CSS (Dark UI)
- React Router

### Backend & Cloud
- AWS Lambda
- AWS API Gateway
- Amazon DynamoDB
- AWS S3
- AWS CloudFront
- AWS SDK v3

---

## 📁 Project Structure


src/
├─ components/
│ ├─ ProductCard.jsx
│ ├─ StarRating.jsx
├─ pages/
│ ├─ Home.jsx
│ ├─ ProductDetails.jsx
├─ services/
│ └─ reviewService.js
├─ App.jsx
├─ main.jsx
└─ index.css
