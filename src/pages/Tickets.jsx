import React, { useEffect, useState } from "react";
import { loadTickets, saveTickets } from "../services/storage";
import TicketForm from "./TicketForm";
import { getSession } from "../services/auth";
import Toast from "../components/Toast";
import { validateTicket } from "../utils/validate";

export default function Tickets(){
  const [tickets, setTickets] = useState([]);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const [editing, setEditing] = useState(null);

  function load(){
    try {
      setTickets(loadTickets());
    } catch {
      setError("Failed to load tickets. Please retry.");
    }
  }

  useEffect(()=> load(), []);

  function handleDelete(id){
    if(!confirm("Delete ticket?")) return;
    const remaining = tickets.filter(t=> t.id !== id);
    saveTickets(remaining);
    setToast("Deleted ticket");
    load();
  }

  function handleCreate(data){
    // validate
    const errors = validateTicket(data);
    if(Object.keys(errors).length) return setToast(Object.values(errors)[0]);
    const nextId = tickets.length ? Math.max(...tickets.map(t=>t.id))+1 : 1;
    const session = getSession();
    const ownerId = session?.user?.id || 1;
    const newTicket = { id: nextId, ...data, ownerId };
    saveTickets([ newTicket, ...tickets ]);
    setToast("Ticket created");
    load();
  }

  function handleUpdate(id, data){
    const errors = validateTicket(data);
    if(Object.keys(errors).length) return setToast(Object.values(errors)[0]);
    const updated = tickets.map(t => t.id === id ? { ...t, ...data } : t);
    saveTickets(updated);
    setToast("Ticket updated");
    setEditing(null);
    load();
  }

  return (
    <div>
      <h2>Tickets</h2>
      <div style={{display:'flex',gap:16,flexWrap:'wrap',marginTop:12}}>
        <div style={{minWidth:320}}>
          <h3 className="card">Create ticket</h3>
          <TicketForm onSubmit={handleCreate} />
        </div>
        <div style={{flex:1}}>
          { error && <div style={{color:'red'}}>{error}</div> }
          <div style={{display:'grid',gap:12}}>
            {tickets.map(t => (
              <div className="card" key={t.id}>
                <h3>{t.title}</h3>
                <p>{t.description}</p>
                <div style={{display:'flex',gap:8,alignItems:'center',marginTop:8}}>
                  <span className={`status-tag status-${t.status}`}>{t.status}</span>
                  <button className="btn btn-ghost" onClick={()=> setEditing(t)}>Edit</button>
                  <button className="btn" onClick={()=> handleDelete(t.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      { editing && (
        <div style={{marginTop:16}}>
          <h3>Edit ticket</h3>
          <TicketForm ticket={editing} onSubmit={(data)=> handleUpdate(editing.id, data)} />
        </div>
      )}

      <Toast message={toast} />
    </div>
  );
}
