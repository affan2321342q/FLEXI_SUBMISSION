import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import VideoPlayer from '../components/VideoPlayer';

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [course, setCourse] = useState(null);
  const [progress, setProgress] = useState(null);
  const [currentLesson, setCurrentLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);

  useEffect(() => {
    fetchCourse();
    if (user) fetchProgress();
  }, [id, user]);

  const fetchCourse = async () => {
    try {
      const { data } = await api.get(`/courses/${id}`);
      console.log('Fetched course:', data);
      setCourse(data);
      if (data.lessons?.length > 0) setCurrentLesson(data.lessons[0]);
    } catch (error) {
      console.error('Error fetching course:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchProgress = async () => {
    try {
      const { data } = await api.get(`/progress/${id}`);
      setProgress(data);
    } catch {
      console.log('No progress found');
    }
  };

  const handleEnroll = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setEnrolling(true);
    try {
      await api.post(`/courses/${id}/enroll`);
      alert('Successfully enrolled!');
      fetchProgress();
    } catch (error) {
      alert(error.response?.data?.message || 'Enrollment failed');
    }
    setEnrolling(false);
  };

  const handleLessonComplete = async () => {
    if (!user || !currentLesson) return;
    try {
      const { data } = await api.post(
        `/progress/${id}/lesson/${currentLesson._id}`
      );
      setProgress(data);
      alert('Lesson marked as complete!');
    } catch (error) {
      console.error('Error marking lesson complete:', error);
    }
  };

  const isLessonCompleted = (lessonId) => {
    return progress?.completedLessons?.some((l) => l.lessonId === lessonId);
  };

  if (loading) {
    return (
      <div className="container mx-auto text-center py-12">Loading...</div>
    );
  }

  if (!course) {
    return (
      <div className="container mx-auto text-center py-12">
        Course not found
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4">
      {/* Course Header */}
      <div className="course-hero">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <span className="badge">{course.category}</span>
            <span className={`badge ${
              course.level === 'Beginner' ? 'badge-green' :
              course.level === 'Intermediate' ? 'badge-yellow' :
              'badge-red'
            }`}>{course.level}</span>
          </div>
          <h1>{course.title}</h1>
          <p>{course.description}</p>
          <div className="flex items-center gap-6 mt-6 text-sm">
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              {course.lessons?.length || 0} lessons
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Self-paced
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Enrollment Section */}
          {!progress && (
            <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Ready to start learning?</h3>
                  <p className="text-gray-600">Join thousands of students already mastering this skill</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-blue-600 mb-2">
                    {course.price === 0 ? 'Free' : `$${course.price}`}
                  </div>
                  <button
                    onClick={handleEnroll}
                    disabled={enrolling}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200 disabled:opacity-50"
                  >
                    {enrolling ? 'Enrolling...' : 'Enroll Now'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Progress Section */}
          {progress && (
            <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-800">Your Progress</h3>
                <span className="text-2xl font-bold text-blue-600">{progress.progress}%</span>
              </div>
              <div className="progress-bar mb-4">
                <div className="progress-bar-inner" style={{ width: `${progress.progress}%` }} />
              </div>
              <p className="text-gray-600">Keep going! You're making great progress.</p>
            </div>
          )}

          {/* Video Player Section */}
          {currentLesson && progress && (
            <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">{currentLesson.title}</h2>
              <div className="mb-4">
                <VideoPlayer videoUrl={currentLesson.videoUrl} onEnded={handleLessonComplete} />
              </div>
              {currentLesson.description && (
                <p className="text-gray-600 mb-4">{currentLesson.description}</p>
              )}
              <button
                onClick={handleLessonComplete}
                disabled={isLessonCompleted(currentLesson._id)}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200 disabled:opacity-50"
              >
                {isLessonCompleted(currentLesson._id) ? 'Completed' : 'Mark as Complete'}
              </button>
            </div>
          )}

          {/* Course Overview */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Course Lessons</h2>
            <ul className="space-y-3">
              {course.lessons.map((lesson) => (
                <li
                  key={lesson._id}
                  onClick={() => setCurrentLesson(lesson)}
                  className={`lesson-card p-4 rounded-lg cursor-pointer transition-colors duration-200 ${
                    currentLesson?._id === lesson._id
                      ? 'bg-blue-100 text-blue-800 shadow-md'
                      : 'bg-gray-100 hover:bg-gray-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">{lesson.title}</span>
                    {isLessonCompleted(lesson._id) && (
                      <span className="text-green-600 font-bold">✓</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sidebar - Course Content */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-lg p-6 sticky-sidebar">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Course Content</h3>
            
            {!progress && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                <p className="text-blue-800 text-sm">
                  <strong>Enroll in this course</strong> to access all lessons and track your progress.
                </p>
              </div>
            )}
            
            <div className="space-y-2">
              {course.lessons?.map((lesson, index) => (
                <div
                  key={lesson._id}
                  className={`p-3 rounded-lg border transition-all duration-200 cursor-pointer ${
                    progress
                      ? isLessonCompleted(lesson._id)
                        ? 'bg-green-50 border-green-200 text-green-800'
                        : currentLesson?._id === lesson._id
                        ? 'bg-blue-50 border-blue-200 text-blue-800'
                        : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                      : 'bg-gray-50 border-gray-200 opacity-75'
                  }`}
                  onClick={() => progress && setCurrentLesson(lesson)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                        isLessonCompleted(lesson._id)
                          ? 'bg-green-500 text-white'
                          : 'bg-gray-200 text-gray-600'
                      }`}>
                        {isLessonCompleted(lesson._id) ? '✓' : index + 1}
                      </div>
                      <div>
                        <h4 className="font-medium text-sm">{lesson.title}</h4>
                        <p className="text-xs text-gray-500">{lesson.duration || 15} min</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
