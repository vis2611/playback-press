import { Request, Response } from 'express';

// Get all published books
export const getAllBooks = async (req: Request, res: Response) => {
  try {
    const { Book } = await import('../models/Book');

    const books = await Book.find({ isPublished: true })
      .sort({ createdAt: -1 })
      .lean();

    res.json(books);
  } catch (error) {
    console.error('Fetch books error:', error);
    res.status(500).json({ error: 'Failed to fetch books' });
  }
};

// Get single book with chapters
export const getBookDetail = async (req: Request, res: Response) => {
  try {
    const { slug } = req.params;
    const { Book } = await import('../models/Book');
    const { Chapter } = await import('../models/Chapter');
    const { Playback } = await import('../models/Playback');

    // Find book
    const book = await Book.findOne({ slug, isPublished: true }).lean();
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    // Find chapters
    const chapters = await Chapter.find({ bookSlug: slug })
      .sort({ chapterNumber: 1 })
      .lean();

    // Count playbacks per chapter
    const chaptersWithPlaybacks = await Promise.all(
      chapters.map(async (chapter: any) => {
        const playbackCount = await Playback.countDocuments({
          chapterSlug: chapter.slug,
          isPublished: true
        });

        return {
          ...chapter,
          playbackCount,
        };
      })
    );

    // Increment view count
    await Book.updateOne({ slug }, { $inc: { viewCount: 1 } });

    res.json({
      book,
      chapters: chaptersWithPlaybacks,
    });
  } catch (error) {
    console.error('Book detail error:', error);
    res.status(500).json({ error: 'Failed to fetch book details' });
  }
};

// Create new book
export const createBook = async (req: Request, res: Response) => {
  try {
    const authorClerkId = req.auth?.userId;
    if (!authorClerkId) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    const { slug, title, description, language, level, authorName, tags, estimatedReadTimeMin } = req.body;

    // Generate slug from title if not provided
    const bookSlug = slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

    const { Book } = await import('../models/Book');

    const book = await Book.create({
      slug: bookSlug,
      title,
      description,
      language,
      level,
      authorName,
      authorClerkId,
      tags,
      estimatedReadTimeMin,
      isPublished: true,
    });

    res.status(201).json(book);
  } catch (error: any) {
    console.error('Create book error:', error);
    res.status(400).json({ error: error.message || 'Failed to create book' });
  }
};

// Create new chapter
export const createChapter = async (req: Request, res: Response) => {
  try {
    const { bookSlug } = req.params;
    const { slug, title, description, chapterNumber, estimatedDurationMin } = req.body;

    // Verify book exists
    const { Book } = await import('../models/Book');
    const book = await Book.findOne({ slug: bookSlug });
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    const { Chapter } = await import('../models/Chapter');

    const chapter = await Chapter.create({
      bookId: book._id,
      bookSlug,
      slug,
      title,
      description,
      chapterNumber,
      estimatedDurationMin,
    });

    res.status(201).json(chapter);
  } catch (error: any) {
    console.error('Create chapter error:', error);
    res.status(400).json({ error: error.message || 'Failed to create chapter' });
  }
};