import { useNavigate } from "react-router-dom";

const CourseCard = ({ course }) => {
  const navigate = useNavigate();

  const levelColor =
    course.level === "Beginner"
      ? "badge-green"
      : course.level === "Intermediate"
      ? "badge-blue"
      : "badge-purple";

  return (
    <div
      onClick={() => navigate(`/courses/${course._id}`)}
      className="card"
      style={{ cursor: "pointer" }}
    >
      <img
        src={course.image}
        alt={course.title}
        className="card-img"
      />
      <div className="card-body">
        <div className="flex items-center justify-between mb-2">
          <span className="badge badge-blue">
            {course.category || "General"}
          </span>
          <span className="font-semibold text-indigo">
            {course.price === 0 ? "Free" : `$${course.price}`}
          </span>
        </div>

        <h3 className="card-title line-clamp-2">{course.title}</h3>

        <p className="card-text line-clamp-3">
          {course.description
            ? course.description.length > 120
              ? `${course.description.substring(0, 120)}…`
              : course.description
            : "Click to explore course details and start learning today!"}
        </p>

        <div className="card-footer mt-2">
          <span className="text-sm flex items-center gap-2">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
              />
            </svg>
            {course.lessons?.length || 0} lessons
          </span>
          <span className={`badge ${levelColor}`}>{course.level}</span>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
