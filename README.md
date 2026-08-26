# Full-Stack Course Management Application

A complete full-stack web application featuring a **React (Vite)** frontend communicating with a modular **FastAPI** backend REST API.

---

##  Project Architecture

```text
React Frontend (Vite) <---> HTTP Requests (JSON) <---> FastAPI Backend <---> In-Memory Data Store

Frontend: Built with React, reusable components, dynamic state management, client-side validation, error/loading handling, and responsive grid styling.

    Backend: Built with FastAPI, Pydantic data schemas, CRUD endpoints, query/path parameters, structured error handling (HTTPException), and CORS support.

 Project Structure
Plaintext

react-practice/
├── app/
│   ├── routers/
│   │   └── courses.py       # CRUD route handlers & business logic
│   ├── schemas/
│   │   └── course.py        # Pydantic data models & validation
│   ├── __init__.py
│   └── main.py              # FastAPI entry point & CORS configuration
├── src/
│   ├── components/
│   │   ├── AddCourseForm.jsx # Form component with validation
│   │   ├── CourseCard.jsx    # Reusable course card component
│   │   ├── CourseList.jsx    # Dynamic list renderer (.map)
│   │   └── Header.jsx        # Dashboard header & counter
│   ├── services/
│   │   └── api.js            # Centralized API service layer (fetch)
│   ├── App.css               # Responsive styles & Media queries
│   ├── App.jsx               # Root state management & layout
│   ├── index.css
│   └── main.jsx
├── requirements.txt          # Python dependencies
├── package.json              # Node.js dependencies
├── README.md
└── vite.config.js

How to Run the Project
1. Backend Setup (FastAPI)

    Open a terminal and activate the Python virtual environment:
    Bash

    source venv/bin/activate

    Install Python dependencies:
    Bash

    pip install -r requirements.txt

    Start the FastAPI development server:
    Bash

    uvicorn app.main:app --reload

        Base URL: http://127.0.0.1:8000

        Interactive API Docs (Swagger UI): http://127.0.0.1:8000/docs

        ReDoc Documentation: http://127.0.0.1:8000/redoc

        2. Frontend Setup (React + Vite)

    Open a separate terminal window and install Node packages:
    Bash

    npm install

    Start the Vite development server:
    Bash

    npm run dev


    Open your browser and navigate to:Plaintexthttp://localhost:5173

Method,Endpoint,Description,Request / Query Params,Status Codes
GET,/,Root API welcome message,None,200
GET,/courses,Retrieve all courses,?instructor=...&limit=...,200
GET,/courses/{course_id},Retrieve course by ID,Path parameter: course_id (int),"200, 404"
POST,/courses,Create a new course,"JSON Body: {name, instructor, hours, status}","201, 422"
PUT,/courses/{course_id},Update existing course,Path course_id + JSON Body,"200, 404, 422"
DELETE,/courses/{course_id},Delete a course,Path parameter: course_id (int),"200, 404"

Key Features Tested & Implemented

    Service Layer Pattern: Centralized network requests inside src/services/api.js.

    Two-Layer Validation:

        Client-side validation in AddCourseForm.jsx (ensures required fields and credit hour bounds).

        Server-side validation via Pydantic (CourseCreate model).

    Graceful Error Handling: Handled 404 Not Found and network interruptions with interactive retry banners.

    Cross-Origin Resource Sharing (CORS): Configured CORSMiddleware in FastAPI to allow requests from the React dev server.

