from fastapi import APIRouter, HTTPException, status
from typing import List, Optional
from app.schemas.course import CourseCreate, CourseResponse

router = APIRouter(prefix="/courses", tags=["Courses"])

# In-memory data storage array (In-Memory Dataset)
courses_db = [
    {"id": 1, "name": "Artificial Intelligence", "instructor": "Dr. Ahmad", "hours": 3, "status": "Active"},
    {"id": 2, "name": "Machine Learning", "instructor": "Dr. Ali", "hours": 3, "status": "Active"},
    {"id": 3, "name": "Web Development", "instructor": "Dr. Sara", "hours": 3, "status": "Completed"},
]

# 1. Retrieve All Courses with Search & Filter Query Parameters (Part 4 & 7)
@router.get("", response_model=List[CourseResponse])
def get_courses(
    instructor: Optional[str] = None,
    limit: Optional[int] = None
):
    results = courses_db
    if instructor:
        results = [c for c in results if instructor.lower() in c["instructor"].lower()]
    if limit:
        results = results[:limit]
    return results

# 2. Retrieve a Specific Course with Path Parameter 
@router.get("/{course_id}", response_model=CourseResponse)
def get_course(course_id: int):
    for course in courses_db:
        if course["id"] == course_id:
            return course
    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail=f"Course with ID {course_id} not found"
    )

# 3. Create a New Course 
@router.post("", response_model=CourseResponse, status_code=status.HTTP_201_CREATED)
def create_course(course: CourseCreate):
    new_id = max([c["id"] for c in courses_db], default=0) + 1
    new_course = {
        "id": new_id,
        "name": course.name,
        "instructor": course.instructor,
        "hours": course.hours,
        "status": course.status
    }
    courses_db.append(new_course)
    return new_course

# 4. Update an Existing Course 
@router.put("/{course_id}", response_model=CourseResponse)
def update_course(course_id: int, updated_data: CourseCreate):
    for index, course in enumerate(courses_db):
        if course["id"] == course_id:
            courses_db[index].update({
                "name": updated_data.name,
                "instructor": updated_data.instructor,
                "hours": updated_data.hours,
                "status": updated_data.status
            })
            return courses_db[index]
    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail=f"Course with ID {course_id} not found"
    )

# 5. Delete a Course 
@router.delete("/{course_id}", status_code=status.HTTP_200_OK)
def delete_course(course_id: int):
    for index, course in enumerate(courses_db):
        if course["id"] == course_id:
            deleted_course = courses_db.pop(index)
            return {"message": "Course deleted successfully", "deleted_course": deleted_course}
    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail=f"Course with ID {course_id} not found"
    )