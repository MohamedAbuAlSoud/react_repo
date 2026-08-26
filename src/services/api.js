const API_URL = "http://127.0.0.1:8000/courses";

export const getCourses = async (instructor = "", limit = "") => {
  let url = API_URL;
  const params = new URLSearchParams();
  if (instructor) params.append("instructor", instructor);
  if (limit) params.append("limit", limit);
  if (params.toString()) url += `?${params.toString()}`;

  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch courses from backend");
  return await res.json();
};

export const createCourse = async (courseData) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(courseData),
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.detail?.[0]?.msg || "Failed to create course");
  }
  return await res.json();
};

export const updateCourse = async (id, courseData) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(courseData),
  });
  if (!res.ok) throw new Error("Failed to update course");
  return await res.json();
};

export const deleteCourse = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete course");
  return await res.json();
};