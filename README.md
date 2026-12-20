# Job Application Tracker (Spring Boot + Angular)

A runnable full-stack **Job Application Tracker** built with **Java 17**, **Spring Boot**, **Spring Data JPA**, **H2 / MySQL**, and **Angular**.

## Features
- Add job applications (`companyName`, `roleTitle`, `appliedDate`, `status`, `notes`)
- Search by company or role and filter by status (`APPLIED`, `INTERVIEW`, `OFFER`, `REJECTED`)
- Update application status inline and delete applications
- Pre-configured with **H2 in-memory SQL** so you can run it immediately with zero database setup (plus MySQL config commented in `application.properties`)

## How to Run on Your Machine

### 1. Start the Spring Boot Backend (Port 8080)
Open a terminal in `backend/`:
```bash
./mvnw spring-boot:run
```
*(On Windows PowerShell/CMD, use `.\mvnw.cmd spring-boot:run` or `mvn spring-boot:run`.)*


### 2. Start the Angular Frontend (Port 4200)
Open a second terminal in `frontend/`:
```bash
npm install
npx ng serve
```
Then open `http://localhost:4200` in your browser.
