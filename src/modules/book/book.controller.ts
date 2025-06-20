import { Request, Response, NextFunction } from 'express';
import { BookService } from './book.service';

const createBook = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await BookService.createBook(req.body);
        res.status(201).json({
            success: true,
            message: 'Book created successfully',
            data: result,
        });
    } catch (error) {
        next(error);
    }
};

const getAllBooks = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const books = await BookService.getAllBooks(req.query);
        res.status(200).json({
            success: true,
            message: 'Books retrieved successfully',
            data: books,
        });
    } catch (error) {
        next(error);
    }
};

const getBookById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const book = await BookService.getBookById(req.params.bookId);
        res.status(200).json({
            success: true,
            message: 'Book retrieved successfully',
            data: book,
        });
    } catch (error) {
        next(error);
    }
};

const updateBook = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const book = await BookService.updateBook(req.params.bookId, req.body);
        res.status(200).json({
            success: true,
            message: 'Book updated successfully',
            data: book,
        });
    } catch (error) {
        next(error);
    }
};

const deleteBook = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const book = await BookService.deleteBook(req.params.bookId);
        res.status(200).json({
            success: true,
            message: 'Book deleted successfully',
            data: book,
        });
    } catch (error) {
        next(error);
    }
};

export const BookController = { createBook, getAllBooks, getBookById, updateBook, deleteBook };
