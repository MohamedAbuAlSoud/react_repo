import { useState } from "react";

function AddCourseForm({ onAddCourse }) {
  const [name, setName] = useState("");
  const [instructor, setInstructor] = useState("");
  const [hours, setHours] = useState(3);
  const [validationError, setValidationError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setValidationError("");

    // Frontend Validation
    if (!name.trim()) {
      setValidationError("Course name is required.");
      return;
    }
    if (!instructor.trim()) {
      setValidationError("Instructor name is required.");
      return;
    }
    if (Number(hours) < 1 || Number(hours) > 6) {
      setValidationError("Credit hours must be between 1 and 6.");
      return;
    }

    onAddCourse({
      name: name.trim(),
      instructor: instructor.trim(),
      hours: Number(hours),
      status: "Active",
    });

    setName("");
    setInstructor("");
    setHours(3);
  };

  return (
    <form className="add-course-form" onSubmit={handleSubmit}>
      {validationError && <p className="validation-error">{validationError}</p>}
      <div className="form-inputs">
        <input
          type="text"
          placeholder="Course Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Instructor Name"
          value={instructor}
          onChange={(e) => setInstructor(e.target.value)}
        />
        <input
          type="number"
          placeholder="Hours (1-6)"
          value={hours}
          min="1"
          max="6"
          onChange={(e) => setHours(e.target.value)}
        />
        <button type="submit">Add Course</button>
      </div>
    </form>
  );
}

export default AddCourseForm;