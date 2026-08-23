function Header({ totalCourses }) {
  return (
    <header className="header">
      <h1>Course Dashboard</h1>
      <p>Total Available Courses: {totalCourses}</p>
    </header>
  );
}

export default Header;