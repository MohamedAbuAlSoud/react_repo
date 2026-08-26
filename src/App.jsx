import { useState, useEffect } from "react";
import Header from "./components/Header";
import CourseList from "./components/CourseList";
import AddCourseForm from "./components/AddCourseForm";
import { getCourses, createCourse, updateCourse, deleteCourse } from "./services/api";
import "./App.css";

function App() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showCourses, setShowCourses] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  // Fetch Courses from FastAPI Backend
  const loadCourses = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getCourses();
      setCourses(data);
    } catch (err) {
      setError(err.message || "Unable to reach backend server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  // 1. Create Course (POST)
  const handleAddCourse = async (newCourseData) => {
    try {
      setError(null);
      const savedCourse = await createCourse(newCourseData);
      setCourses((prev) => [savedCourse, ...prev]);
    } catch (err) {
      setError(err.message);
    }
  };

  // 2. Toggle Status (PUT)
  const handleToggleStatus = async (course) => {
    const updatedData = {
      ...course,
      status: course.status === "Active" ? "Completed" : "Active",
    };
    try {
      setError(null);
      const res = await updateCourse(course.id, updatedData);
      setCourses((prev) =>
        prev.map((c) => (c.id === course.id ? res : c))
      );
    } catch (err) {
      setError("Failed to update status.");
    }
  };

  // 3. Delete Course (DELETE)
  const handleDeleteCourse = async (id) => {
    try {
      setError(null);
      await deleteCourse(id);
      setCourses((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      setError("Failed to delete course.");
    }
  };

  // Filtered list
  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "All" || course.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="app-container">
      <Header totalCourses={courses.length} />

      <AddCourseForm onAddCourse={handleAddCourse} />

      {error && (
        <div className="error-banner">
          <p>⚠️ {error}</p>
          <button onClick={loadCourses}>Retry</button>
        </div>
      )}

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

      {loading ? (
        <div className="loading-state">Loading courses from backend...</div>
      ) : showCourses ? (
        filteredCourses.length > 0 ? (
          <CourseList
            courses={filteredCourses}
            onToggleStatus={handleToggleStatus}
            onDelete={handleDeleteCourse}
          />
        ) : (
          <p className="no-courses">No courses found matching your criteria.</p>
        )
      ) : null}
    </div>
  );
}

export default App;
