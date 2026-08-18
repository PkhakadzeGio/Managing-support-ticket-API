import type { NextFunction, Request,Response } from "express";
import { getAllTickets,getTicketById,createTicket,deleteTicket,editTicket,getStats} from "../repository/ticketsRepository.js";
import { externalInput,editExternalInput, querySchema} from "../types/ticket.types.js";
import { AppError } from "../middleware/errorHandler.js";

export const getAllTicketsController = (req:Request,res:Response,next:NextFunction) => {
  try {
    const result = querySchema.safeParse(req.query);

    if(!result.success){
      return res.status(400).json({
        message : "Invalid query parameters",
        error : result.error.flatten()
      });
    };

    const tickets = getAllTickets();
    const {status,priority} = result.data;

    let filteredTickets = tickets;

    if(status){
      filteredTickets = filteredTickets.filter(ticket => ticket.status === status);
    };

    if(priority){
      filteredTickets = filteredTickets.filter(ticket => ticket.priority === priority);
    };

    res.status(200).json(filteredTickets);
  } catch (error) {
    next(error);
  }
};

export const getStatsController = (req:Request,res:Response,next:NextFunction) => {
  try {
    const stats = getStats()
    
    res.status(200).json(stats)
  } catch (error) {
    next(error)
  }
};

export const getTicketByIdController = (req:Request,res:Response,next:NextFunction) => {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return next(new AppError("Enter a valid number", 400));
    }

    const ticket = getTicketById(id);


    if(!ticket){
      return next(new AppError(`Ticket with id:${id} not found`,404))
    }

    res.status(200).json(ticket);
  } catch (error) {
    next(error);
  }
};

export const createTicketController = (req:Request,res:Response,next:NextFunction) => {
  try {
    const result = externalInput.safeParse(req.body)
    if(!result.success){
      res.status(400).json({
        message:"Invalid ticket data",
        errors: result.error.flatten().fieldErrors});
      return
    }
    const newTicket = createTicket(result.data);
    res.status(201).json(newTicket);
  } catch (error) {
    next(error);
  }
};

export const deleteTicketController = (req:Request,res:Response,next:NextFunction) => {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return next(new AppError("Enter a valid number",400))
    }

    const deleteResult = deleteTicket(id);

    if(deleteResult){
      res.status(200).json({message:`Ticket with id:${id} was deleted successfully`});
    }else{
      return next(new AppError(`Ticket with id:${id} not found`,404))
    }
  } catch (error) {
    next(error);
  }
};


export const editTicketController = (req:Request,res:Response,next:NextFunction) => {
  try {
    const id = Number(req.params.id);
    const result = editExternalInput.safeParse(req.body);

    if (Number.isNaN(id)) {
      return next(new AppError("Enter a valid number",400));
    };

    if(!result.success){
      res.status(400).json({
        message: "Invalid ticket data",
        error: result.error.flatten().fieldErrors});
      return
    };

    const edited = editTicket(id,result.data);

    if (!edited) {
       return next(new AppError(`Ticket with id:${id} not found`,404))
    };

    res.status(200).json(edited);

  } catch (error) {
    next(error);
  }
};