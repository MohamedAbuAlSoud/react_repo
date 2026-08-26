import CourseCard from "./CourseCard";

function CourseList({ courses, onToggleStatus, onDelete }) {
  return (
    <div className="course-list">
      {courses.map((course) => (
        <CourseCard
          key={course.id}
          course={course}
          onToggleStatus={onToggleStatus}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default CourseList;