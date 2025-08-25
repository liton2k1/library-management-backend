import { Types } from 'mongoose';


// borrow interface
export interface IBorrow {
  book: Types.ObjectId;
  quantity: number;
  dueDate: Date;
}