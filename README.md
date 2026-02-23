# 🗳️ Voting System – Microservices Architecture

## 📌 Project Overview

This project is a **Voting System** built using a **Microservices Architecture** with Spring Boot, Spring Cloud, and React.

The system allows voters to cast votes, ensures that each voter can vote only once, and displays voting results.

This project demonstrates:
- Microservices design
- Service discovery
- API Gateway routing
- Inter-service communication
- Frontend–Backend integration

---

## 🏗️ System Architecture

The system is composed of the following services:

- **Eureka Server** – Service Discovery
- **API Gateway** – Central entry point for all requests
- **Voter Service** – Manages voter validation
- **Vote Service** – Handles voting logic
- **Result Service** – Calculates and returns results
- **Frontend (React)** – User Interface

### Communication Flow

Frontend → API Gateway → Microservices  
Microservices → Eureka Server (Registration & Discovery)  
Vote Service → Voter Service (Feign Client)

---

## 🛠️ Technologies Used

### Backend
- Java 17
- Spring Boot
- Spring Cloud (Eureka, OpenFeign, Gateway)
- Spring Data JPA
- H2 Database
- Maven

### Frontend
- React
- Axios
- HTML / CSS

### Tools
- Postman
- Git
- IntelliJ IDEA / VS Code

---

## 🚀 How to Run the Project

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/your-username/voting-system.git
cd voting-system
```
### 2️⃣ Start Backend Services (In Order)
mvn spring-boot:run

Start them in this order:
1-Eureka Server
2-Voter Service
3-Vote Service
4-Result Service
5-API Gateway

### 3️⃣ Start Frontend
npm install
npm start





