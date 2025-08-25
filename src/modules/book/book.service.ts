import { Book } from './book.model';


// create a book
const createBook = async (payload: any) => {
    return await Book.create(payload);
};


// get all books
const getAllBooks = async (query: any) => {
    const filter = query.filter;
    const sortBy = query.sortBy || 'createdAt';
    const sortOrder = query.sort === 'asc' ? 1 : -1;
    const limit = parseInt(query.limit) || 10;

    const condition = filter ? { genre: String(filter).toUpperCase() } : {};

    const books = await Book.find(condition)
        .sort({ [sortBy]: sortOrder })
        .limit(limit);

    return books;
};


// get a book by id
const getBookById = async (id: string) => {
    return await Book.findById(id);
};


// update a book
const updateBook = async (id: string, data: any) => {
    return await Book.findByIdAndUpdate(id, data, { new: true });
};


// delete a book
const deleteBook = async (id: string) => {
    return await Book.findByIdAndDelete(id);
};

export const BookService = { createBook, getAllBooks, getBookById, updateBook, deleteBook };
