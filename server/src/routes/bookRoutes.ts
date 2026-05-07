import { Router } from 'express';
import { getAllBooks, getBookDetail, createBook, createChapter } from '../controllers/bookController';
import { protectRoute } from '../middleware/auth';

const router = Router();

// Get all books
router.get('/', getAllBooks);

// Get single book detail
router.get('/:slug', getBookDetail);



// Protected routes (require auth)
router.post('/', protectRoute, createBook);
router.post('/:bookSlug/chapters', protectRoute, createChapter);

export default router;