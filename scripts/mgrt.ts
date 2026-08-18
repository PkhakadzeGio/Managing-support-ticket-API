import Database from "better-sqlite3";
import { fileURLToPath } from "node:url";
import * as fs from "fs";
import * as path from "path";

type TicketStatus = "active"|"closed";
type TicketPriority = "low"|"medium"|"high";

interface TicketJSON {
  id:number,
  title:string,
  status:TicketStatus,
  priority:TicketPriority
}

function migrateTickets(){
  try {
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);
    const dbPath = path.join(__dirname,'database.db');
    const db = new Database(dbPath)

    db.prepare(`
      CREATE TABLE IF NOT EXISTS tickets (
      id INTEGER PRIMARY KEY,
      title TEXT NOT NULL,
      status TEXT NOT NULL CHECK (status IN ('active','closed')),
      priority TEXT NOT NULL CHECK (priority IN ('low','medium','high'))
      )
      `).run();

    const jsonPath = path.join(__dirname,'tickets.json');
    const rawData = fs.readFileSync(jsonPath,'utf-8');
    const ticketsData: TicketJSON[] = JSON.parse(rawData);

    const insertTicket = db.prepare(`
      INSERT OR REPLACE INTO tickets
      (id,title,status,priority)
      VALUES(?,?,?,?)
      `)

    for(const ticket of ticketsData){
      insertTicket.run(
        ticket.id,
        ticket.title,
        ticket.status,
        ticket.priority
      )
    };

    db.close()

  } catch (error) {
    console.log(error)
  }
};


migrateTickets()