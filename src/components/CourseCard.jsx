function CourseCard({ course, onToggleStatus, onDelete }) {
  return (
    <div className="course-card">
      <h2>{course.name}</h2>
      <p><strong>Instructor:</strong> {course.instructor}</p>
      <p><strong>Credit Hours:</strong> {course.hours}</p>
      <p>
        <strong>Status:</strong>{" "}
        <span className={`status ${course.status.toLowerCase()}`}>{course.status}</span>
      </p>
      <div className="card-actions">
        <button onClick={() => onToggleStatus(course)}>
          Mark as {course.status === "Active" ? "Completed" : "Active"}
        </button>
        <button className="btn-delete" onClick={() => onDelete(course.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default CourseCard;