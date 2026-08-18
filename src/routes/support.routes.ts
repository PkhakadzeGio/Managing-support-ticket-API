import express from "express";
import { getAllTicketsController,
        getTicketByIdController,
        createTicketController,
        deleteTicketController,
        editTicketController,
        getStatsController} from "../controller/ticketsController.js";

const router = express.Router();

router.get('/',getAllTicketsController);

router.get('/stats',getStatsController);

router.get('/:id',getTicketByIdController);

router.post('/',createTicketController);

router.delete('/:id',deleteTicketController);

router.patch('/:id',editTicketController);


export default router;