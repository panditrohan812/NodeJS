# Student Data Table CRUD Application

A professional Student Management CRUD application built using **Node.js, Express.js, MongoDB, Mongoose, HTML, CSS, and JavaScript**.

This project allows users to manage student records with Create, Read, Update, and Delete functionality through a responsive web interface and RESTful APIs.

## 🚀 Features

- Create new student records
- View all students
- View individual student details
- Update student information
- Delete student records
- Search students
- Sort table data
- Pagination support
- MongoDB database integration
- RESTful API architecture
- Responsive user interface

## 🛠️ Technologies Used

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- CORS

**Frontend**
- HTML5
- CSS3
- JavaScript
- Bootstrap 5

**API Testing**
- Postman

**Database Management**
- MongoDB Compass

## 📁 Project Structure

```text
Data Table/
│
├── src/
│   ├── config/
│   │   └── db.js
│   │
│   ├── models/
│   │   └── Student.js
│   │
│   ├── routes/
│   │   └── studentRoutes.js
│   │
│   ├── public/
│   │   ├── index.html
│   │   ├── style.css
│   │   └── script.js
│   │
│   └── server.js
│
├── .env
├── .gitignore
├── package.json
└── README.md
```

## 📸 Screenshots

![Home Page](src/assets/./Data%20Table.png)

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to Project Folder

```bash
cd "Data Table"
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root directory.

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/mydatabase
```

### 5. Start MongoDB

Make sure your local MongoDB server is running.

### 6. Run the Application

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

### 7. Open in Browser

```text
http://localhost:3000
```

## 🔗 REST API Endpoints

Base URL:

```text
http://localhost:3000/api/students
```

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/students` | Create a new student |
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get student by ID |
| PUT | `/api/students/:id` | Update student |
| DELETE | `/api/students/:id` | Delete student |

## 📮 API Testing with Postman

### Create Student

**POST**
```text
http://localhost:3000/api/students
```

Body → raw → JSON:

```json
{
  "name": "Amit Patel",
  "email": "amit@gmail.com",
  "course": "Node.js"
}
```

### Get All Students

**GET**
```text
http://localhost:3000/api/students
```

### Get Student by ID

**GET**
```text
http://localhost:3000/api/students/STUDENT_ID
```

### Update Student

**PUT**
```text
http://localhost:3000/api/students/STUDENT_ID
```

Body → raw → JSON:

```json
{
  "name": "Amit Patel",
  "email": "amit@gmail.com",
  "course": "React.js"
}
```

### Delete Student

**DELETE**
```text
http://localhost:3000/api/students/STUDENT_ID
```

## 🗄️ Database Information

- Database: `mydatabase`
- Collection: `students`
- Database: MongoDB
- ODM: Mongoose

### Student Schema

| Field | Type | Validation |
|---|---|---|
| name | String | Required |
| email | String | Required, Unique |
| course | String | Required |
| createdAt | Date | Automatically generated |
| updatedAt | Date | Automatically generated |

## 📌 Available NPM Scripts

| Command | Description |
|---|---|
| `npm install` | Install project dependencies |
| `npm run dev` | Start development server |
| `npm start` | Start production server |

## 🎯 Project Purpose

The purpose of this project is to understand and implement full CRUD operations using Node.js, Express.js, and MongoDB, along with frontend integration and REST API testing using Postman.

## 👨‍💻 Author

**Your Name**

Rohan Pandit

