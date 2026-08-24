from pydantic import BaseModel
from typing import Optional

# Course Creation or Modification Form
class CourseCreate(BaseModel):
    name: str
    instructor: str
    hours: int
    status: Optional[str] = "Active"


class CourseResponse(CourseCreate):
    id: int