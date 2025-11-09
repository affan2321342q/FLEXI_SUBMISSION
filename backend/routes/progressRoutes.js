import express from 'express';
import { 
  getCourseProgress,
  markLessonComplete,
  getMyCoursesProgress,
  resetCourseProgress,
} from '../controllers/progressController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/my-courses', protect, getMyCoursesProgress);
router.route('/:courseId')
  .get(protect, getCourseProgress)
  .delete(protect, resetCourseProgress);
router.post('/:courseId/lesson/:lessonId', protect, markLessonComplete);

export default router;