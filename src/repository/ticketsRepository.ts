import path from 'path'
import { fileURLToPath } from "url"
import {type Ticket,type ExternalInput,type EditExternalInput,type Stats} from '../types/ticket.types.js'
import Database from 'better-sqlite3';



const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.join(__dirname,'../../data/database.db');
const db = new Database(dbPath);



export const getAllTickets =  (): Ticket[] => {
  const all = db.prepare(`SELECT * FROM tickets`).all() as Ticket[];
  return all;
};

export const getStats = (): Stats => {
  const row = db.prepare(`
    SELECT
      COUNT(*) AS total,
      COUNT(CASE WHEN status = 'active' THEN 1 END) AS active,
      COUNT(CASE WHEN status = 'closed' THEN 1 END) AS closed
    FROM tickets
  `).get() as Stats | undefined;
  
  const result = {
    total : row?.total ?? 0,
    active : row?.active ?? 0,
    closed : row?.closed ?? 0
  }

  return result as Stats
};

export const getTicketById = (id:number): Ticket | undefined => {
    const ticket = db.prepare(`SELECT * FROM tickets WHERE id = ?`).get(id)  as Ticket | undefined;;
    return ticket;
};

export const deleteTicket = (id:number): boolean => {
  const ticket = db.prepare(`DELETE FROM tickets WHERE id = ?`).run(id)
  if(ticket.changes === 1){
    return true;
  }else{
    return false;
  }
};

export const createTicket = (bodyObject:ExternalInput):Ticket =>{
  const {title,priority} = bodyObject;
  const insertTicket = db.prepare(`INSERT INTO tickets
                                    (title,status,priority)
                                    VALUES (?,'active',?)`);

  const result = insertTicket.run(title,priority);
  const newTicket = db.prepare(`SELECT * FROM tickets WHERE id = ?`).get(result.lastInsertRowid)  as Ticket;

  return newTicket
};

export const editTicket = (id:number,bodyObject:EditExternalInput): Ticket|undefined => {

  const ticket = db.prepare(`SELECT * FROM tickets WHERE id = ?`).get(id)

  if(!ticket){
    return undefined;
  };

  const mergeTicket = {...ticket,...bodyObject}
  const updateTicket = db.prepare(`UPDATE tickets
                                    SET title = ?,status = ? ,priority = ?
                                    WHERE id = ?`);

  updateTicket.run(
    mergeTicket.title,
    mergeTicket.status,
    mergeTicket.priority,
    id
  );

  const newUpdatedTicket = db.prepare(`SELECT * FROM tickets WHERE id = ?`).get(id)  as Ticket;

  return newUpdatedTicket
};
