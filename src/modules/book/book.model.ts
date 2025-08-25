import { Schema, model } from 'mongoose';
import { IBook } from './book.interface';


// book schema
const bookSchema = new Schema<IBook>({
  title: { type: String, required: true },
  author: { type: String, required: true },
  genre: {
    type: String,
    required: true,
    enum: ['FICTION', 'NON_FICTION', 'SCIENCE', 'HISTORY', 'BIOGRAPHY', 'FANTASY']
  },
  isbn: { type: String, required: true, unique: true },
  description: { type: String },
  copies: {
    type: Number,
    required: true,
    min: [0, 'Copies must be a positive number'],
    validate: Number.isInteger
  },
  available: { type: Boolean, default: true }
}, { timestamps: true });


// static methods
bookSchema.statics.isAvailable = async function (bookId: string, quantity: number) {
  const book = await this.findById(bookId);
  if (!book) throw new Error('Book not found');
  return book.copies >= quantity;
};

export const Book = model<IBook>('Book', bookSchema);