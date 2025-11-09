import asyncHandler from 'express-async-handler';
import Progress from '../models/Progress.js';
import Course from '../models/Course.js';

// @desc    Get user progress for a course
// @route   GET /api/progress/:courseId
// @access  Private
const getCourseProgress = asyncHandler(async (req, res) => {
  const progress = await Progress.findOne({
    user: req.user._id,
    course: req.params.courseId,
  }).populate('course');

  if (progress) {
    res.json(progress);
  } else {
    res.status(404);
    throw new Error('Progress not found');
  }
});

// @desc    Mark lesson as complete
// @route   POST /api/progress/:courseId/lesson/:lessonId
// @access  Private
const markLessonComplete = asyncHandler(async (req, res) => {
  const progress = await Progress.findOne({
    user: req.user._id,
    course: req.params.courseId,
  });

  const course = await Course.findById(req.params.courseId);

  if (!course) {
    res.status(404);
    throw new Error('Course not found');
  }

  if (progress) {
    // Check if lesson already completed
    const alreadyCompleted = progress.completedLessons.find(
      (lesson) => lesson.lessonId.toString() === req.params.lessonId
    );

    if (!alreadyCompleted) {
      progress.completedLessons.push({
        lessonId: req.params.lessonId,
        completedAt: new Date(),
      });

      // Calculate progress percentage
      const totalLessons = course.lessons.length;
      const completedCount = progress.completedLessons.length;
      progress.progress = Math.round((completedCount / totalLessons) * 100);
    }

    progress.lastAccessedAt = new Date();
    await progress.save();

    res.json(progress);
  } else {
    res.status(404);
    throw new Error('Progress not found');
  }
});

// @desc    Get all enrolled courses with progress
// @route   GET /api/progress/my-courses
// @access  Private
const getMyCoursesProgress = asyncHandler(async (req, res) => {
  const progressList = await Progress.find({ user: req.user._id })
    .populate('course')
    .sort('-lastAccessedAt');

  res.json(progressList);
});

// @desc    Reset course progress
// @route   DELETE /api/progress/:courseId
// @access  Private
const resetCourseProgress = asyncHandler(async (req, res) => {
  const progress = await Progress.findOne({
    user: req.user._id,
    course: req.params.courseId,
  });

  if (progress) {
    progress.completedLessons = [];
    progress.progress = 0;
    progress.lastAccessedAt = new Date();
    await progress.save();

    res.json({ message: 'Progress reset successfully', progress });
  } else {
    res.status(404);
    throw new Error('Progress not found');
  }
});
export {
  getCourseProgress,
  markLessonComplete,
  getMyCoursesProgress,
  resetCourseProgress,
};