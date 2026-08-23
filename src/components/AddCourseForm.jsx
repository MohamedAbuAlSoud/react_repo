import { useState } from "react";

function AddCourseForm({ onAddCourse }) {
  const [name, setName] = useState("");
  const [instructor, setInstructor] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !instructor.trim()) return;

    onAddCourse({
      id: Date.now(),
      name,
      instructor,
      status: "Active",
    });

    setName("");
    setInstructor("");
  };

  return (
    <form className="add-course-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Course Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Instructor Name"
        value={instructor}
        onChange={(e) => setInstructor(e.target.value)}
        required
      />
      <button type="submit">Add Course</button>
    </form>
  );
}

export default AddCourseForm;