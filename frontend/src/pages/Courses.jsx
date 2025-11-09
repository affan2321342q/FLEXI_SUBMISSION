import { useState, useEffect } from "react";
import api from "../services/api";
import CourseCard from "../components/CourseCard";

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("");
  const [level, setLevel] = useState("");

  useEffect(() => {
    fetchCourses();
  }, [searchTerm, category, level]);

  const fetchCourses = async () => {
    setLoading(true);
    try {
      const params = { search: searchTerm, category, level };
      console.log("[fetchCourses] requesting /courses with", params);
      const { data } = await api.get("/courses", { params });
      console.log("[fetchCourses] received", data.length, "courses");
      setCourses(data);
    } catch (error) {
      console.error("[fetchCourses] error:", error.response || error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="courses-page">
      <div className="container">
        <section className="courses-hero">
          <h1>Explore Our Courses</h1>
          <p>
            Discover thousands of courses from expert instructors. Learn at your
            own pace with interactive lessons, practical projects, and real-world
            applications.
          </p>
        </section>

        <div className="filters">
          <div className="input-with-icon">
            <input
              type="text"
              placeholder="Search courses..."
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="input-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                width="20"
                height="20"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>

          <select
            id="category-select"
            className="select-input"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            <option value="Web Development">Web Development</option>
            <option value="Data Science">Data Science</option>
            <option value="Mobile Development">Mobile Development</option>
          </select>

          <select
            id="level-select"
            className="select-input"
            value={level}
            onChange={(e) => setLevel(e.target.value)}
          >
            <option value="">All Levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>

        <section className="courses-section">
          {loading ? (
            <p>Loading courses...</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {courses.map((course) => (
                <CourseCard key={course._id} course={course} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Courses;
