import asyncHandler from 'express-async-handler';
import Course from '../models/Course.js';
import User from '../models/User.js';
import Progress from '../models/Progress.js';

// @desc    Get all courses
// @route   GET /api/courses
// @access  Public
const getCourses = asyncHandler(async (req, res) => {
  const { category, level, search } = req.query;
  const query = {};

  if (category) {
    query.category = category;
  }

  if (level) {
    query.level = level;
  }

  if (search) {
    query.title = { $regex: search, $options: "i" };
  }

  const courses = await Course.find(query).populate("instructor", "name email");
  res.json(courses);
});

// @desc    Get single course
// @route   GET /api/courses/:id
// @access  Public
const getCourseById = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id).populate('instructor', 'name email');

  if (course) {
    res.json(course);
  } else {
    res.status(404);
    throw new Error('Course not found');
  }
});

// @desc    Create a course
// @route   POST /api/courses
// @access  Private/Instructor
const createCourse = asyncHandler(async (req, res) => {
  const { title, description, category, level, price, lessons } = req.body;

  const course = new Course({
    title,
    description,
    instructor: req.user._id,
    category,
    level,
    price,
    lessons: lessons || [],
  });

  const createdCourse = await course.save();
  res.status(201).json(createdCourse);
});

// @desc    Update a course
// @route   PUT /api/courses/:id
// @access  Private/Instructor
const updateCourse = asyncHandler(async (req, res) => {
  const { title, description, category, level, price, lessons, thumbnail } = req.body;

  const course = await Course.findById(req.params.id);

  if (course) {
    // Check if user is the instructor or admin
    if (course.instructor.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      res.status(401);
      throw new Error('Not authorized to update this course');
    }

    course.title = title || course.title;
    course.description = description || course.description;
    course.category = category || course.category;
    course.level = level || course.level;
    course.price = price !== undefined ? price : course.price;
    course.thumbnail = thumbnail || course.thumbnail;
    
    if (lessons) {
      course.lessons = lessons;
    }

    const updatedCourse = await course.save();
    res.json(updatedCourse);
  } else {
    res.status(404);
    throw new Error('Course not found');
  }
});

// @desc    Delete a course
// @route   DELETE /api/courses/:id
// @access  Private/Instructor
const deleteCourse = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id);

  if (course) {
    // Check if user is the instructor or admin
    if (course.instructor.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      res.status(401);
      throw new Error('Not authorized to delete this course');
    }

    await course.deleteOne();
    res.json({ message: 'Course removed' });
  } else {
    res.status(404);
    throw new Error('Course not found');
  }
});

// @desc    Enroll in a course
// @route   POST /api/courses/:id/enroll
// @access  Private
const enrollCourse = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id);
  const user = await User.findById(req.user._id);

  if (course && user) {
    // Check if already enrolled
    const alreadyEnrolled = user.enrolledCourses.find(
      (courseId) => courseId.toString() === course._id.toString()
    );

    if (alreadyEnrolled) {
      res.status(400);
      throw new Error('Already enrolled in this course');
    }

    // Add course to user's enrolled courses
    user.enrolledCourses.push(course._id);
    await user.save();

    // Add user to course's enrolled students
    course.enrolledStudents.push(user._id);
    await course.save();

    // Create progress document
    await Progress.create({
      user: user._id,
      course: course._id,
      completedLessons: [],
      progress: 0,
    });

    res.status(201).json({ message: 'Enrolled successfully' });
  } else {
    res.status(404);
    throw new Error('Course or User not found');
  }
});

export {
  getCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
  enrollCourse,
};