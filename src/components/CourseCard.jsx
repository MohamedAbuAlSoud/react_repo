function CourseCard({ name, instructor, status, onToggleStatus, onDelete }) {
  return (
    <div className="course-card">
      <h2>{name}</h2>
      <p><strong>Instructor:</strong> {instructor}</p>
      <p>
        <strong>Status:</strong>{" "}
        <span className={`status ${status.toLowerCase()}`}>{status}</span>
      </p>
      <div className="card-actions">
        <button onClick={onToggleStatus}>
          Mark as {status === "Active" ? "Completed" : "Active"}
        </button>
        <button className="btn-delete" onClick={onDelete}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default CourseCard;