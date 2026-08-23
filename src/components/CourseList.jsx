import CourseCard from "./CourseCard";

function CourseList({ courses, onToggleStatus, onDelete }) {
  return (
    <div className="course-list">
      {courses.map((course) => (
        <CourseCard
          key={course.id}
          name={course.name}
          instructor={course.instructor}
          status={course.status}
          onToggleStatus={() => onToggleStatus(course.id)}
          onDelete={() => onDelete(course.id)}
        />
      ))}
    </div>
  );
}

export default CourseList;