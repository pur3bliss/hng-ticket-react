import { loadUsers, saveUsers } from "./storage";

const SESSION_KEY = "ticketapp_session"; // required exactly

export function getSession(){
  try { return JSON.parse(localStorage.getItem(SESSION_KEY) || "null"); } catch(e){ return null }
}

export function login(email, password){
  const users = loadUsers();
  const user = users.find(u => u.email === email && u.password === password);
  if(!user) throw new Error("Invalid credentials");
  const token = Math.random().toString(36).slice(2); // mock token
  const session = { token, user: { id:user.id, name:user.name, email:user.email } };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

export function register(name, email, password){
  const users = loadUsers();
  if(users.some(u=>u.email===email)) throw new Error("Email already in use");
  const id = users.length ? Math.max(...users.map(u=>u.id))+1 : 1;
  const user = { id, name, email, password };
  users.push(user);
  saveUsers(users);
  const token = Math.random().toString(36).slice(2);
  const session = { token, user:{ id:user.id, name:user.name, email:user.email } };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

export function logout(){
  localStorage.removeItem(SESSION_KEY);
}
