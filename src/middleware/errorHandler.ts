import type { ErrorRequestHandler } from "express";

// export interface AppError extends Error {
//   status?: number;
// }

export class AppError extends Error {
  status: number;
  constructor(message:string,status:number){
    super(message);
    this.status = status
  }
};

export const errorHandler: ErrorRequestHandler = (err: AppError,req,res,next) => {
  console.log(err);

  res.status(err.status ?? 500).json({
    message: err.message || "Something went wrong"
  })
};
