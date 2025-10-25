import React, { useEffect, useState } from "react";
import { loadTickets } from "../services/storage";
import { useNavigate } from "react-router-dom";

export default function Dashboard(){
  const [counts, setCounts] = useState({ total:0, open:0, in_progress:0, closed:0 });
  const [error, setError] = useState("");
  const nav = useNavigate();

  useEffect(()=> {
    try {
      const tickets = loadTickets();
      const c = { total: tickets.length, open:0, in_progress:0, closed:0 };
      tickets.forEach(t => {
        if(c[t.status] !== undefined) c[t.status] += 1;
      });
      setCounts(c);
    } catch(e){
      setError("Failed to load tickets. Please retry.");
    }
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>
      { error && <div style={{color:'red'}}>{error}</div> }
      <div className="grid grid-3" style={{marginTop:12}}>
        <div className="card"><h3>Total</h3><p style={{fontSize:20}}>{counts.total}</p></div>
        <div className="card"><h3>Open</h3><p className="status-tag status-open">{counts.open}</p></div>
        <div className="card"><h3>In progress</h3><p className="status-tag status-in_progress">{counts.in_progress}</p></div>
        <div className="card"><h3>Closed</h3><p className="status-tag status-closed">{counts.closed}</p></div>
      </div>

      <div style={{marginTop:20}}>
        <button className="btn btn-primary-action" onClick={()=> nav("/tickets")}>Go to Tickets</button>
      </div>
    </div>
  );
}
