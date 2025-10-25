import React, { useEffect, useState } from "react";
import { allowedStatuses } from "../utils/validate";

export default function TicketForm({ ticket, onSubmit }){
  const [title,setTitle] = useState(ticket?.title || "");
  const [description,setDescription] = useState(ticket?.description || "");
  const [status,setStatus] = useState(ticket?.status || "open");
  const [errors,setErrors] = useState({});

  useEffect(()=> {
    setTitle(ticket?.title || "");
    setDescription(ticket?.description || "");
    setStatus(ticket?.status || "open");
    setErrors({});
  },[ticket]);

  function submit(e){
    e.preventDefault();
    const data = { title: title.trim(), description: description.trim(), status };
    // client side minimal validation
    const errs = {};
    if(!data.title) errs.title = "Title required";
    if(!data.status || !allowedStatuses.includes(data.status)) errs.status = "Invalid status";
    setErrors(errs);
    if(Object.keys(errs).length) return;
    if(onSubmit) onSubmit(data);
    // reset only on create (not editing)
    if(!ticket){ setTitle(""); setDescription(""); setStatus("open"); }
  }

  return (
    <form onSubmit={submit}>
      <div className="form-row">
        <label>Title</label>
        <input value={title} onChange={e=>setTitle(e.target.value)} />
        {errors.title && <div style={{color:'red'}}>{errors.title}</div>}
      </div>
      <div className="form-row">
        <label>Description</label>
        <textarea value={description} onChange={e=>setDescription(e.target.value)} />
      </div>
      <div className="form-row">
        <label>Status</label>
        <select value={status} onChange={e=>setStatus(e.target.value)}>
          {allowedStatuses.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        {errors.status && <div style={{color:'red'}}>{errors.status}</div>}
      </div>
      <div style={{display:'flex',gap:8}}>
        <button className="btn btn-primary-action" type="submit">{ ticket ? "Update" : "Create" }</button>
      </div>
    </form>
  );
}
