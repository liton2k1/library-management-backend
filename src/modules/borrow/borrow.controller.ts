import { Request, Response, NextFunction } from 'express';
import { BorrowService } from './borrow.service';


// borrow a book
 const borrowBook = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await BorrowService.borrowBook(req.body);
    res.status(201).json({ success: true, message: 'Borrowed successfully', data: result });
  } catch (error) {
    next(error);
  }
};


// get borrow summary
 const getBorrowSummary = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const summary = await BorrowService.getBorrowSummary();
    res.status(200).json({ success: true, data: summary });
  } catch (error) {
    next(error);
  }
};

export const BorrowController = { borrowBook, getBorrowSummary };
