import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ensureSeed } from "../services/storage";

export default function Landing(){
  useEffect(()=> { ensureSeed(); }, []);

  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-content app-container card" style={{display:'flex',gap:24,alignItems:'center',justifyContent:'space-between',flexWrap:'wrap'}}>
        <div style={{flex:'1 1 480px'}}>
          <h1 id="hero-heading">TicketApp — track work simply</h1>
          <p>Manage tickets, track progress and collaborate. Start now.</p>
          <div className="buttons" style={{marginTop:16}}>
            <Link to="/auth/login" className="btn-primary">Login</Link>
            <Link to="/auth/signup" className="btn-outline" style={{marginLeft:8}}>Get Started</Link>
          </div>
        </div>

        <div style={{width:320}}>
          <div className="card" style={{color: "black"}}>
            <h3>Fast ticket lists</h3>
            <p>Cards, filters and status tags to keep work visible.</p>
          </div>
        </div>
      </div>

      <div className="circle-deco" aria-hidden="true" />
      <svg className="wave" viewBox="0 0 1440 320" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="g1" x1="0" x2="1"><stop offset="0" stopColor="#0b56d1"/><stop offset="1" stopColor="#12b76a"/></linearGradient>
        </defs>
        <path fill="url(#g1)" d="M0,224 C360,280 720,120 1440,176 L1440 320 0 320 Z"></path>
      </svg>
    </section>
  );
}
