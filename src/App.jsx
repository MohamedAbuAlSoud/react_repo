import { useState, useEffect } from "react";
import Header from "./components/Header";
import CourseList from "./components/CourseList";
import AddCourseForm from "./components/AddCourseForm";
import "./App.css";

const initialCourses = [
  { id: 1, name: "Artificial Intelligence", instructor: "Instructor 1", status: "Active" },
  { id: 2, name: "Machine Learning", instructor: "Instructor 2", status: "Active" },
  { id: 3, name: "Web Development", instructor: "Instructor 3", status: "Completed" },
  { id: 4, name: "Data Structures", instructor: "Instructor 4", status: "Active" },
];

function App() {
  const [courses, setCourses] = useState(() => {
    const saved = localStorage.getItem("my_courses");
    return saved ? JSON.parse(saved) : initialCourses;
  });

  const [showCourses, setShowCourses] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  useEffect(() => {
    localStorage.setItem("my_courses", JSON.stringify(courses));
  }, [courses]);

  const handleToggleStatus = (id) => {
    setCourses(
      courses.map((course) =>
        course.id === id
          ? { ...course, status: course.status === "Active" ? "Completed" : "Active" }
          : course
      )
    );
  };

  const handleDeleteCourse = (id) => {
    setCourses(courses.filter((course) => course.id !== id));
  };

  const handleAddCourse = (newCourse) => {
    setCourses([newCourse, ...courses]);
  };

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "All" || course.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="app-container">
      <Header totalCourses={courses.length} />

      <AddCourseForm onAddCourse={handleAddCourse} />

      <div className="controls">
        <input
          type="text"
          placeholder="Search courses..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="filter-select"
        >
          <option value="All">All Statuses</option>
          <option value="Active">Active Only</option>
          <option value="Completed">Completed Only</option>
        </select>

        <button onClick={() => setShowCourses(!showCourses)}>
          {showCourses ? "Hide Courses" : "Show Courses"}
        </button>
      </div>

      {showCourses && (
        <CourseList
          courses={filteredCourses}
          onToggleStatus={handleToggleStatus}
          onDelete={handleDeleteCourse}
        />
      )}
    </div>
  );
}

export default App;
