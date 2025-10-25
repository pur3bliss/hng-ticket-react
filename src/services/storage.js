// simple localStorage helpers (namespaced)
const USERS_KEY = "ticketapp_users";
const TICKETS_KEY = "ticketapp_tickets";

export function loadUsers(){
  try { return JSON.parse(localStorage.getItem(USERS_KEY) || "[]"); } catch(e){ return [] }
}
export function saveUsers(users){ localStorage.setItem(USERS_KEY, JSON.stringify(users)); }

export function loadTickets(){
  try { return JSON.parse(localStorage.getItem(TICKETS_KEY) || "[]"); } catch(e){ return [] }
}
export function saveTickets(tickets){ localStorage.setItem(TICKETS_KEY, JSON.stringify(tickets)); }

// seed demo data if empty
export function ensureSeed(){
  if(loadUsers().length === 0){
    saveUsers([{ id:1, name:"Test User", email:"test@ticket.app", password:"password" }]);
  }
  if(loadTickets().length === 0){
    saveTickets([
      { id:1, title:"Fix login", description:"Login fails on Safari", status:"open", ownerId:1 },
      { id:2, title:"Add filter", description:"Filter tickets by status", status:"in_progress", ownerId:1 },
      { id:3, title:"Cleanup UI", description:"Footer adjustments", status:"closed", ownerId:1 }
    ]);
  }
}
