import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/auth";
import { validateAuth } from "../utils/validate";
import Toast from "../components/Toast";

export default function Login(){
  const [form,setForm] = useState({ email:"", password:"" });
  const [error,setError] = useState("");
  const [toast,setToast] = useState("");
  const nav = useNavigate();

  function onChange(e){ setForm({...form,[e.target.name]: e.target.value}); setError(""); }

  async function onSubmit(e){
    e.preventDefault();
    if(!form.email || !form.password){ setError("Email and password are required"); return; }
    try {
      const session = login(form.email.trim(), form.password);
      setToast("Login successful");
      setTimeout(()=> nav("/dashboard"), 700);
    } catch(err){
      setError(err.message || "Login failed");
    }
  }

  return (
    <div style={{maxWidth:480,margin:'40px auto'}}>
      <div className="card">
        <h2>Login</h2>
        <form onSubmit={onSubmit} noValidate>
          <div className="form-row">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" value={form.email} onChange={onChange} type="email" />
          </div>
          <div className="form-row">
            <label htmlFor="password">Password</label>
            <input id="password" name="password" value={form.password} onChange={onChange} type="password" />
          </div>

          { error && <div style={{color:'red',marginBottom:8}}>{error}</div> }

          <div style={{display:'flex',gap:8}}>
            <button className="btn btn-primary-action" type="submit">Login</button>
          </div>
        </form>
      </div>

      <Toast message={toast} />
    </div>
  );
}
