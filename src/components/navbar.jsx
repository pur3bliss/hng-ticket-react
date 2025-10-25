import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { getSession, logout } from "../services/auth";

export default function Navbar(){
  const session = getSession();
  const navigate = useNavigate();

  function onLogout(){
    logout();
    navigate("/auth/login");
  }

  return (
    <header className="header-nav" role="navigation" aria-label="Main Navigation">
      <div className="header-inner">
        <div className="brand"><Link to="/" style={{color:'white',textDecoration:'none'}}>TicketApp</Link></div>
        <nav style={{marginLeft:'auto'}}>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/tickets">Tickets</Link>
          { session ? (
            <>
              <span style={{marginLeft:12, marginRight:12}}>Hi, {session.user.name}</span>
              <button className="btn btn-ghost" onClick={onLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/auth/login">Login</Link>
              <Link to="/auth/signup">Sign up</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
