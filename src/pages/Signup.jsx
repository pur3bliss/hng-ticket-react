import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { register } from "../services/auth";
import { validateAuth } from "../utils/validate";
import Toast from "../components/Toast";

export default function Signup(){
  const [form,setForm]=useState({ name:"", email:"", password:"" });
  const [errors,setErrors]=useState({});
  const [toast,setToast]=useState("");
  const nav = useNavigate();

  function onChange(e){ setForm({...form,[e.target.name]:e.target.value}); }

  async function onSubmit(e){
    e.preventDefault();
    const err = validateAuth(form);
    if(Object.keys(err).length){ setErrors(err); return; }
    try {
      register(form.name.trim(), form.email.trim(), form.password);
      setToast("Account created. Redirecting...");
      setTimeout(()=> nav("/dashboard"), 900);
    } catch(e){
      setErrors({ form: e.message || "Registration failed" });
    }
  }

  return (
    <div style={{maxWidth:480,margin:'40px auto'}}>
      <div className="card">
        <h2>Sign Up</h2>
        <form onSubmit={onSubmit} noValidate>
          <div className="form-row">
            <label htmlFor="name">Full name</label>
            <input id="name" name="name" value={form.name} onChange={onChange} />
            {errors.name && <div style={{color:'red'}}>{errors.name}</div>}
          </div>
          <div className="form-row">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" value={form.email} onChange={onChange} />
            {errors.email && <div style={{color:'red'}}>{errors.email}</div>}
          </div>
          <div className="form-row">
            <label htmlFor="password">Password</label>
            <input id="password" name="password" value={form.password} onChange={onChange} type="password" />
            {errors.password && <div style={{color:'red'}}>{errors.password}</div>}
          </div>
          {errors.form && <div style={{color:'red'}}>{errors.form}</div>}
          <button className="btn btn-primary-action" type="submit">Create account</button>
        </form>
      </div>
      <Toast message={toast} />
    </div>
  );
}
